"""Public listing routes — search & detail."""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.database import get_db
from app.models.listing import Listing, ListingStatus
from app.schemas.listing import ListingResponse

router = APIRouter(prefix="/api/listings", tags=["Listings"])


@router.get("", response_model=list[ListingResponse])
def search_listings(
    q: str | None = None,
    destination: str | None = None,
    type: str | None = None,
    min_price: float | None = None,
    max_price: float | None = None,
    min_duration: int | None = None,
    max_duration: int | None = None,
    sort: str = "relevance",
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Listing).filter(Listing.status == ListingStatus.ACTIVE)

    if q:
        query = query.filter(
            or_(
                Listing.title.ilike(f"%{q}%"),
                Listing.description.ilike(f"%{q}%"),
                Listing.destination_city.ilike(f"%{q}%"),
                Listing.destination_country.ilike(f"%{q}%"),
            )
        )

    if destination:
        query = query.filter(
            or_(
                Listing.destination_country.ilike(f"%{destination}%"),
                Listing.destination_city.ilike(f"%{destination}%"),
            )
        )

    if type:
        query = query.filter(Listing.type == type)

    if min_price is not None:
        query = query.filter(Listing.price_amount >= min_price)
    if max_price is not None:
        query = query.filter(Listing.price_amount <= max_price)
    if min_duration is not None:
        query = query.filter(Listing.duration_days >= min_duration)
    if max_duration is not None:
        query = query.filter(Listing.duration_days <= max_duration)

    # Sorting
    if sort == "price_asc":
        query = query.order_by(Listing.price_amount.asc())
    elif sort == "price_desc":
        query = query.order_by(Listing.price_amount.desc())
    elif sort == "rating":
        query = query.order_by(Listing.rating.desc())
    elif sort == "newest":
        query = query.order_by(Listing.created_at.desc())
    else:
        query = query.order_by(Listing.rating.desc(), Listing.created_at.desc())

    offset = (page - 1) * per_page
    listings = query.offset(offset).limit(per_page).all()
    return listings


@router.get("/{slug}", response_model=ListingResponse)
def get_listing(slug: str, db: Session = Depends(get_db)):
    listing = db.query(Listing).filter(Listing.slug == slug).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    return listing
