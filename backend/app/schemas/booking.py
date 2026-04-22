"""Booking schemas."""

from pydantic import BaseModel
from datetime import datetime, date


class BookingCreate(BaseModel):
    listing_id: int
    guest_count: int = 1
    check_in: date | None = None
    check_out: date | None = None
    special_requests: str | None = None


class BookingUpdate(BaseModel):
    status: str | None = None
    guest_count: int | None = None
    check_in: date | None = None
    check_out: date | None = None
    special_requests: str | None = None


class BookingResponse(BaseModel):
    id: int
    listing_id: int
    user_id: int
    status: str
    guest_count: int
    check_in: date | None
    check_out: date | None
    special_requests: str | None
    total_price: float | None
    currency: str
    created_at: datetime
    listing_title: str | None = None
    listing_slug: str | None = None
    user_name: str | None = None

    model_config = {"from_attributes": True}
