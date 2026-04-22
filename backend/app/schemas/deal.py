"""Deal schemas."""

from pydantic import BaseModel
from datetime import datetime


class DealCreate(BaseModel):
    supplier_id: int
    deal_type: str
    source_url: str | None = None
    original_price: float | None = None


class DealUpdate(BaseModel):
    status: str | None = None
    ai_summary: str | None = None
    negotiated_price: float | None = None
    listing_id: int | None = None


class DealResponse(BaseModel):
    id: int
    supplier_id: int
    listing_id: int | None
    status: str
    source_url: str | None
    deal_type: str
    ai_summary: str | None
    original_price: float | None
    negotiated_price: float | None
    created_at: datetime
    updated_at: datetime
    supplier_name: str | None = None

    model_config = {"from_attributes": True}
