"""Booking routes — customer inquiries."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.booking import Booking
from app.models.listing import Listing
from app.schemas.booking import BookingCreate, BookingResponse

router = APIRouter(prefix="/api/bookings", tags=["Bookings"])


def _booking_response(booking: Booking, listing: Listing | None, user: User) -> BookingResponse:
    return BookingResponse(
        **{c.name: getattr(booking, c.name) for c in booking.__table__.columns},
        listing_title=listing.title if listing else None,
        listing_slug=listing.slug if listing else None,
        user_name=user.name,
    )


@router.post("", response_model=BookingResponse, status_code=201)
def create_booking(
    data: BookingCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    listing = db.query(Listing).filter(Listing.id == data.listing_id).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")

    total = listing.price_amount * data.guest_count
    booking = Booking(
        listing_id=data.listing_id,
        user_id=current_user.id,
        guest_count=data.guest_count,
        check_in=data.check_in,
        check_out=data.check_out,
        special_requests=data.special_requests,
        total_price=total,
        currency=listing.price_currency,
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return _booking_response(booking, listing, current_user)


@router.get("/me", response_model=list[BookingResponse])
def my_bookings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    bookings = db.query(Booking).filter(Booking.user_id == current_user.id).order_by(Booking.created_at.desc()).all()
    results = []
    for b in bookings:
        listing = db.query(Listing).filter(Listing.id == b.listing_id).first()
        results.append(_booking_response(b, listing, current_user))
    return results


@router.get("/{booking_id}", response_model=BookingResponse)
def get_booking(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.query(Booking).filter(
        Booking.id == booking_id, Booking.user_id == current_user.id
    ).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    listing = db.query(Listing).filter(Listing.id == booking.listing_id).first()
    return _booking_response(booking, listing, current_user)


@router.put("/{booking_id}/cancel", response_model=BookingResponse)
def cancel_booking(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.query(Booking).filter(
        Booking.id == booking_id, Booking.user_id == current_user.id
    ).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    if booking.status not in ("inquiry", "pending"):
        raise HTTPException(status_code=400, detail="Only inquiry bookings can be cancelled")
    booking.status = "cancelled"
    db.commit()
    db.refresh(booking)
    listing = db.query(Listing).filter(Listing.id == booking.listing_id).first()
    return _booking_response(booking, listing, current_user)
