"""Supplier schemas."""

from pydantic import BaseModel
from datetime import datetime


class SupplierCreate(BaseModel):
    name: str
    type: str
    email: str | None = None
    phone: str | None = None
    website: str | None = None
    country: str
    city: str
    contact_person: str | None = None
    notes: str | None = None
    auto_approve: bool = False


class SupplierUpdate(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None
    website: str | None = None
    contact_person: str | None = None
    notes: str | None = None
    auto_approve: bool | None = None


class SupplierResponse(BaseModel):
    id: int
    name: str
    type: str
    email: str | None
    phone: str | None
    website: str | None
    country: str
    city: str
    contact_person: str | None
    notes: str | None
    auto_approve: bool
    created_at: datetime

    model_config = {"from_attributes": True}
