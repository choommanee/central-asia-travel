"""Supplier model."""

import enum
from datetime import datetime
from sqlalchemy import String, Enum, DateTime, Boolean, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class SupplierType(str, enum.Enum):
    TOUR_AGENCY = "tour_agency"
    HOTEL = "hotel"
    AIRLINE = "airline"
    OTA = "ota"


class Supplier(Base):
    __tablename__ = "suppliers"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    type: Mapped[SupplierType] = mapped_column(Enum(SupplierType), nullable=False)
    email: Mapped[str | None] = mapped_column(String(255))
    phone: Mapped[str | None] = mapped_column(String(50))
    website: Mapped[str | None] = mapped_column(String(500))
    country: Mapped[str] = mapped_column(String(100), nullable=False)
    city: Mapped[str] = mapped_column(String(100), nullable=False)
    contact_person: Mapped[str | None] = mapped_column(String(255))
    notes: Mapped[str | None] = mapped_column(Text)
    auto_approve: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    # Relationships
    listings = relationship("Listing", back_populates="supplier")
    deals = relationship("Deal", back_populates="supplier")
    email_threads = relationship("EmailThread", back_populates="supplier")
