"""Listing schemas."""

from pydantic import BaseModel
from datetime import datetime


class ListingCreate(BaseModel):
    type: str
    title: str
    description: str
    destination_city: str
    destination_country: str
    images: list[str] = []
    price_amount: float
    price_currency: str = "USD"
    price_per: str = "person"
    duration_days: int | None = None
    highlights: list[str] = []
    inclusions: list[str] = []
    exclusions: list[str] = []
    source: str = "manual"
    source_ref: str | None = None
    supplier_id: int | None = None
    ai_generated: bool = False
    rating: float = 0.0
    review_count: int = 0


class ListingUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    price_amount: float | None = None
    status: str | None = None
    highlights: list[str] | None = None
    inclusions: list[str] | None = None
    exclusions: list[str] | None = None
    images: list[str] | None = None
    duration_days: int | None = None
    rating: float | None = None
    review_count: int | None = None


class ListingResponse(BaseModel):
    id: int
    type: str
    title: str
    description: str
    slug: str
    destination_city: str
    destination_country: str
    images: list[str]
    price_amount: float
    price_currency: str
    price_per: str
    duration_days: int | None
    highlights: list[str]
    inclusions: list[str]
    exclusions: list[str]
    source: str
    supplier_id: int | None
    status: str
    ai_generated: bool
    rating: float
    review_count: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ListingSearch(BaseModel):
    q: str | None = None
    destination: str | None = None
    type: str | None = None
    min_price: float | None = None
    max_price: float | None = None
    min_duration: int | None = None
    max_duration: int | None = None
    sort: str = "relevance"
    page: int = 1
    per_page: int = 20
