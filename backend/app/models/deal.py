"""Deal model — tracks AI deal discovery pipeline."""

import enum
from datetime import datetime
from sqlalchemy import String, Enum, DateTime, Float, Text, ForeignKey, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class DealStatus(str, enum.Enum):
    DISCOVERED = "discovered"
    EMAIL_DRAFTED = "email_drafted"
    EMAIL_SENT = "email_sent"
    REPLIED = "replied"
    NEGOTIATING = "negotiating"
    CONFIRMED = "confirmed"
    REJECTED = "rejected"
    PUBLISHED = "published"


class DealType(str, enum.Enum):
    TOUR = "tour"
    HOTEL = "hotel"
    FLIGHT = "flight"


class Deal(Base):
    __tablename__ = "deals"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    supplier_id: Mapped[int] = mapped_column(ForeignKey("suppliers.id"), nullable=False)
    listing_id: Mapped[int | None] = mapped_column(ForeignKey("listings.id"))
    status: Mapped[DealStatus] = mapped_column(Enum(DealStatus), default=DealStatus.DISCOVERED)
    source_url: Mapped[str | None] = mapped_column(String(1000))
    deal_type: Mapped[DealType] = mapped_column(Enum(DealType), nullable=False)
    ai_summary: Mapped[str | None] = mapped_column(Text)
    original_price: Mapped[float | None] = mapped_column(Float)
    negotiated_price: Mapped[float | None] = mapped_column(Float)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now(), onupdate=func.now())

    # Relationships
    supplier = relationship("Supplier", back_populates="deals")
    listing = relationship("Listing")
    email_threads = relationship("EmailThread", back_populates="deal")
