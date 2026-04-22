"""OTA Price Cache model."""

import enum
from datetime import datetime
from sqlalchemy import String, Enum, DateTime, Float, func
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class OTASource(str, enum.Enum):
    BOOKING = "booking"
    EXPEDIA = "expedia"
    AGODA = "agoda"


class OTAPriceCache(Base):
    __tablename__ = "ota_price_cache"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    ota_source: Mapped[OTASource] = mapped_column(Enum(OTASource), nullable=False)
    external_id: Mapped[str] = mapped_column(String(255), nullable=False)
    listing_type: Mapped[str] = mapped_column(String(50), nullable=False)
    destination: Mapped[str] = mapped_column(String(255), nullable=False)
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    price_amount: Mapped[float] = mapped_column(Float, nullable=False)
    price_currency: Mapped[str] = mapped_column(String(3), default="USD")
    fetched_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    expires_at: Mapped[datetime] = mapped_column(DateTime, nullable=False)
