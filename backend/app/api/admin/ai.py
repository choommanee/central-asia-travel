"""Admin AI action endpoints — trigger AI tasks manually."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.deal import Deal, DealStatus
from app.models.supplier import Supplier
from app.models.listing import Listing
from app.models.email_thread import EmailThread, EmailDirection
from app.services.ai_service import ai_service
from slugify import slugify
import random

router = APIRouter(prefix="/api/admin/ai", tags=["Admin - AI"])


@router.post("/scan-deals")
def trigger_deal_scan(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Manually trigger AI deal scan (mock)."""
    suppliers = db.query(Supplier).all()
    if not suppliers:
        raise HTTPException(status_code=400, detail="No suppliers in database")

    deals_created = 0
    destinations = ["Samarkand", "Bukhara", "Bishkek", "Almaty", "Khiva", "Tashkent", "Osh"]

    for supplier in random.sample(suppliers, min(3, len(suppliers))):
        deal_type = random.choice(["tour", "hotel"])
        dest = random.choice(destinations)
        original_price = round(random.uniform(50, 250), 2)

        deal = Deal(
            supplier_id=supplier.id,
            status=DealStatus.DISCOVERED,
            deal_type=deal_type,
            source_url=f"https://booking.com/search?dest={dest.lower()}",
            original_price=original_price,
            ai_summary=f"AI discovered {deal_type} deal in {dest} from {supplier.name} at ${original_price}/person. Price is {random.randint(10,35)}% below similar tours.",
        )
        db.add(deal)
        deals_created += 1

    db.commit()
    return {"status": "success", "new_deals": deals_created, "message": f"AI scanned and discovered {deals_created} new deals"}


@router.post("/process-deal/{deal_id}")
def process_deal(deal_id: int, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Process a discovered deal — AI drafts outreach email."""
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")

    supplier = db.query(Supplier).filter(Supplier.id == deal.supplier_id).first()
    if not supplier:
        raise HTTPException(status_code=404, detail="Supplier not found")

    email_data = ai_service.draft_outreach_email(
        supplier_name=supplier.name,
        supplier_email=supplier.email or "",
        deal_type=deal.deal_type.value if hasattr(deal.deal_type, 'value') else deal.deal_type,
        destination=supplier.city,
    )

    thread = EmailThread(
        deal_id=deal.id,
        supplier_id=supplier.id,
        direction=EmailDirection.OUTBOUND,
        subject=email_data["subject"],
        body=email_data["body"],
        ai_drafted=True,
    )
    db.add(thread)
    deal.status = DealStatus.EMAIL_DRAFTED
    db.commit()

    return {"status": "email_drafted", "deal_id": deal_id, "subject": email_data["subject"]}


@router.post("/generate-listing/{deal_id}")
def generate_listing(deal_id: int, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """AI generates listing from confirmed deal."""
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")

    supplier = db.query(Supplier).filter(Supplier.id == deal.supplier_id).first()
    deal_type = deal.deal_type.value if hasattr(deal.deal_type, 'value') else deal.deal_type

    listing_data = ai_service.generate_listing(
        deal_type=deal_type,
        destination=supplier.city if supplier else "Central Asia",
        supplier_name=supplier.name if supplier else "Unknown",
        price=deal.negotiated_price or deal.original_price or 0.0,
    )

    # Create the listing
    base_slug = slugify(listing_data["title"])
    slug = base_slug
    counter = 1
    while db.query(Listing).filter(Listing.slug == slug).first():
        slug = f"{base_slug}-{counter}"
        counter += 1

    listing = Listing(
        type=deal_type,
        title=listing_data["title"],
        description=listing_data["description"],
        slug=slug,
        destination_city=supplier.city if supplier else "Unknown",
        destination_country=supplier.country if supplier else "Unknown",
        images=["/assets/hero.png"],
        price_amount=deal.negotiated_price or deal.original_price or 0,
        price_currency="USD",
        price_per="person" if deal_type == "tour" else "night",
        duration_days=listing_data.get("duration_days"),
        highlights=listing_data.get("highlights", []),
        inclusions=listing_data.get("inclusions", []),
        exclusions=listing_data.get("exclusions", []),
        source="direct_deal",
        supplier_id=supplier.id if supplier else None,
        status="draft",
        ai_generated=True,
    )
    db.add(listing)

    # Link deal to listing and update status
    deal.listing_id = listing.id
    deal.status = DealStatus.PUBLISHED
    db.commit()
    db.refresh(listing)

    return {
        "status": "listing_generated",
        "deal_id": deal_id,
        "listing_id": listing.id,
        "listing_slug": listing.slug,
        "title": listing.title,
    }
