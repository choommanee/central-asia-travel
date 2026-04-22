"""Admin booking inquiries endpoints."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.booking import Booking
from app.models.listing import Listing
from app.schemas.booking import BookingUpdate, BookingResponse

router = APIRouter(prefix="/api/admin/bookings", tags=["Admin - Bookings"])


@router.get("", response_model=list[BookingResponse])
def list_all_bookings(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    bookings = db.query(Booking).order_by(Booking.created_at.desc()).all()
    results = []
    for b in bookings:
        listing = db.query(Listing).filter(Listing.id == b.listing_id).first()
        user = db.query(User).filter(User.id == b.user_id).first()
        results.append(BookingResponse(
            **{c.name: getattr(b, c.name) for c in b.__table__.columns},
            listing_title=listing.title if listing else None,
            user_name=user.name if user else None,
        ))
    return results


@router.put("/{booking_id}", response_model=BookingResponse)
def update_booking(booking_id: int, data: BookingUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(booking, k, v)
    db.commit()
    db.refresh(booking)
    listing = db.query(Listing).filter(Listing.id == booking.listing_id).first()
    user = db.query(User).filter(User.id == booking.user_id).first()
    return BookingResponse(
        **{c.name: getattr(booking, c.name) for c in booking.__table__.columns},
        listing_title=listing.title if listing else None,
        user_name=user.name if user else None,
    )
