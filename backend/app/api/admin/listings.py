"""Admin listing management endpoints."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from slugify import slugify
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.listing import Listing
from app.schemas.listing import ListingCreate, ListingUpdate, ListingResponse

router = APIRouter(prefix="/api/admin/listings", tags=["Admin - Listings"])


@router.get("", response_model=list[ListingResponse])
def list_all_listings(
    status: str | None = None,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    query = db.query(Listing)
    if status:
        query = query.filter(Listing.status == status)
    return query.order_by(Listing.updated_at.desc()).all()


@router.post("", response_model=ListingResponse, status_code=201)
def create_listing(data: ListingCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    slug = slugify(data.title)
    # Ensure unique slug
    existing = db.query(Listing).filter(Listing.slug == slug).first()
    if existing:
        slug = f"{slug}-{existing.id + 1}"

    listing = Listing(**data.model_dump(), slug=slug)
    db.add(listing)
    db.commit()
    db.refresh(listing)
    return listing


@router.put("/{listing_id}", response_model=ListingResponse)
def update_listing(listing_id: int, data: ListingUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(listing, k, v)
    db.commit()
    db.refresh(listing)
    return listing


@router.delete("/{listing_id}")
def delete_listing(listing_id: int, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    db.delete(listing)
    db.commit()
    return {"detail": "Listing deleted"}
