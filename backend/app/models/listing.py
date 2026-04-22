"""Listing model."""

import enum
from datetime import datetime
from sqlalchemy import (
    String, Enum, DateTime, Integer, Float, Boolean, Text, JSON, ForeignKey, func, Index,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class ListingType(str, enum.Enum):
    TOUR = "tour"
    HOTEL = "hotel"
    FLIGHT = "flight"


class PricePer(str, enum.Enum):
    NIGHT = "night"
    PERSON = "person"
    TRIP = "trip"


class ListingSource(str, enum.Enum):
    DIRECT_DEAL = "direct_deal"
    OTA_API = "ota_api"
    MANUAL = "manual"


class ListingStatus(str, enum.Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    PAUSED = "paused"
    ARCHIVED = "archived"


class Listing(Base):
    __tablename__ = "listings"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    type: Mapped[ListingType] = mapped_column(Enum(ListingType), nullable=False)
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    slug: Mapped[str] = mapped_column(String(500), unique=True, index=True, nullable=False)
    destination_city: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    destination_country: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    images: Mapped[list] = mapped_column(JSON, default=list)
    price_amount: Mapped[float] = mapped_column(Float, nullable=False)
    price_currency: Mapped[str] = mapped_column(String(3), default="USD")
    price_per: Mapped[PricePer] = mapped_column(Enum(PricePer), default=PricePer.PERSON)
    duration_days: Mapped[int | None] = mapped_column(Integer)
    highlights: Mapped[list] = mapped_column(JSON, default=list)
    inclusions: Mapped[list] = mapped_column(JSON, default=list)
    exclusions: Mapped[list] = mapped_column(JSON, default=list)
    source: Mapped[ListingSource] = mapped_column(Enum(ListingSource), default=ListingSource.MANUAL)
    source_ref: Mapped[str | None] = mapped_column(String(500))
    supplier_id: Mapped[int | None] = mapped_column(ForeignKey("suppliers.id"))
    status: Mapped[ListingStatus] = mapped_column(Enum(ListingStatus), default=ListingStatus.DRAFT)
    ai_generated: Mapped[bool] = mapped_column(Boolean, default=False)
    rating: Mapped[float] = mapped_column(Float, default=0.0)
    review_count: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now(), onupdate=func.now())

    # Relationships
    supplier = relationship("Supplier", back_populates="listings")
    bookings = relationship("Booking", back_populates="listing")

    __table_args__ = (
        Index("ix_listings_search", "destination_country", "type", "status"),
    )
