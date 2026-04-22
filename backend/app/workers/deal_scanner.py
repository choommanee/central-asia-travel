"""Deal scanner — Celery task for discovering new deals."""

from app.workers import celery_app
from app.database import SessionLocal
from app.models.deal import Deal, DealStatus, DealType
from app.models.supplier import Supplier
from app.services.ai_service import ai_service
import random


@celery_app.task
def scan_deals():
    """Scan OTA APIs and discover new deals. Mock implementation."""
    db = SessionLocal()
    try:
        suppliers = db.query(Supplier).all()
        if not suppliers:
            return {"status": "no_suppliers"}

        deals_created = 0
        destinations = ["Samarkand", "Bukhara", "Bishkek", "Almaty", "Khiva"]
        deal_types = [DealType.TOUR, DealType.HOTEL]

        for supplier in random.sample(suppliers, min(3, len(suppliers))):
            deal_type = random.choice(deal_types)
            dest = random.choice(destinations)
            original_price = round(random.uniform(50, 200), 2)

            deal = Deal(
                supplier_id=supplier.id,
                status=DealStatus.DISCOVERED,
                deal_type=deal_type,
                source_url=f"https://booking.com/search?dest={dest.lower()}",
                original_price=original_price,
                ai_summary=f"AI discovered {deal_type.value} deal in {dest} from {supplier.name} at ${original_price}/person",
            )
            db.add(deal)
            deals_created += 1

        db.commit()
        return {"status": "success", "deals_created": deals_created}
    finally:
        db.close()


@celery_app.task
def process_deal(deal_id: int):
    """Process a discovered deal — draft outreach email."""
    db = SessionLocal()
    try:
        deal = db.query(Deal).filter(Deal.id == deal_id).first()
        if not deal:
            return {"error": "deal_not_found"}

        supplier = db.query(Supplier).filter(Supplier.id == deal.supplier_id).first()
        if not supplier:
            return {"error": "supplier_not_found"}

        email_data = ai_service.draft_outreach_email(
            supplier_name=supplier.name,
            supplier_email=supplier.email or "",
            deal_type=deal.deal_type.value,
            destination=supplier.city,
        )

        from app.models.email_thread import EmailThread, EmailDirection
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

        return {"status": "email_drafted", "deal_id": deal_id}
    finally:
        db.close()
