"""EmailThread schemas."""

from pydantic import BaseModel
from datetime import datetime


class EmailCreate(BaseModel):
    deal_id: int
    supplier_id: int
    direction: str = "outbound"
    subject: str
    body: str
    html_body: str | None = None
    ai_drafted: bool = False


class EmailUpdate(BaseModel):
    status: str | None = None
    body: str | None = None
    subject: str | None = None


class EmailResponse(BaseModel):
    id: int
    deal_id: int
    supplier_id: int
    direction: str
    subject: str
    body: str
    html_body: str | None
    status: str
    ai_drafted: bool
    approved_by: int | None
    sent_at: datetime | None
    replied_at: datetime | None
    supplier_name: str | None = None

    model_config = {"from_attributes": True}
