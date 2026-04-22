"""Admin analytics dashboard endpoint."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.deal import Deal, DealStatus
from app.models.listing import Listing, ListingStatus
from app.models.booking import Booking
from app.models.email_thread import EmailThread, EmailStatus
from app.models.supplier import Supplier

router = APIRouter(prefix="/api/admin/analytics", tags=["Admin - Analytics"])


@router.get("")
def get_analytics(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    total_deals = db.query(Deal).count()
    deals_by_status = {}
    for status in DealStatus:
        count = db.query(Deal).filter(Deal.status == status).count()
        if count > 0:
            deals_by_status[status.value] = count

    total_listings = db.query(Listing).count()
    active_listings = db.query(Listing).filter(Listing.status == ListingStatus.ACTIVE).count()

    total_bookings = db.query(Booking).count()
    total_emails = db.query(EmailThread).count()
    emails_sent = db.query(EmailThread).filter(EmailThread.status == EmailStatus.SENT).count()
    emails_replied = db.query(EmailThread).filter(EmailThread.status == EmailStatus.REPLIED).count()

    total_suppliers = db.query(Supplier).count()
    total_users = db.query(User).count()

    confirmed_deals = deals_by_status.get("confirmed", 0) + deals_by_status.get("published", 0)
    conversion_rate = round(confirmed_deals / total_deals * 100, 1) if total_deals > 0 else 0
    email_reply_rate = round(emails_replied / emails_sent * 100, 1) if emails_sent > 0 else 0

    return {
        "deals": {
            "total": total_deals,
            "by_status": deals_by_status,
            "conversion_rate": conversion_rate,
        },
        "listings": {
            "total": total_listings,
            "active": active_listings,
        },
        "bookings": {
            "total": total_bookings,
        },
        "emails": {
            "total": total_emails,
            "sent": emails_sent,
            "replied": emails_replied,
            "reply_rate": email_reply_rate,
        },
        "suppliers": total_suppliers,
        "users": total_users,
    }
