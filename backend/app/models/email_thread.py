"""EmailThread model — tracks outbound/inbound deal emails."""

import enum
from datetime import datetime
from sqlalchemy import String, Enum, DateTime, Boolean, Text, ForeignKey, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class EmailDirection(str, enum.Enum):
    OUTBOUND = "outbound"
    INBOUND = "inbound"


class EmailStatus(str, enum.Enum):
    DRAFTED = "drafted"
    APPROVED = "approved"
    SENT = "sent"
    DELIVERED = "delivered"
    BOUNCED = "bounced"
    REPLIED = "replied"


class EmailThread(Base):
    __tablename__ = "email_threads"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    deal_id: Mapped[int] = mapped_column(ForeignKey("deals.id"), nullable=False)
    supplier_id: Mapped[int] = mapped_column(ForeignKey("suppliers.id"), nullable=False)
    direction: Mapped[EmailDirection] = mapped_column(Enum(EmailDirection), nullable=False)
    subject: Mapped[str] = mapped_column(String(500), nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    html_body: Mapped[str | None] = mapped_column(Text)
    status: Mapped[EmailStatus] = mapped_column(Enum(EmailStatus), default=EmailStatus.DRAFTED)
    ai_drafted: Mapped[bool] = mapped_column(Boolean, default=False)
    approved_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"))
    sent_at: Mapped[datetime | None] = mapped_column(DateTime)
    replied_at: Mapped[datetime | None] = mapped_column(DateTime)

    # Relationships
    deal = relationship("Deal", back_populates="email_threads")
    supplier = relationship("Supplier", back_populates="email_threads")
