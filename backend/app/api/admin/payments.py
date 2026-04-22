"""Admin payment & revenue endpoints."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from pydantic import BaseModel
from datetime import datetime, date, timedelta
from decimal import Decimal
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.booking import Booking
from app.models.listing import Listing
from app.models.deal import Deal

router = APIRouter(prefix="/api/admin/payments", tags=["Admin - Payments"])

COMMISSION_RATES = {
    "tour": 0.15,
    "hotel": 0.12,
    "package": 0.18,
}


class CommissionCalc(BaseModel):
    listing_id: int
    num_guests: int = 1


@router.get("/revenue")
def get_revenue_summary(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Get revenue summary for dashboard charts."""
    bookings = db.query(Booking).all()
    listings_map = {l.id: l for l in db.query(Listing).all()}

    total_gmv = Decimal("0")
    total_commission = Decimal("0")
    monthly_data = {}

    for b in bookings:
        listing = listings_map.get(b.listing_id)
        if not listing:
            continue

        price = Decimal(str(listing.price_amount)) * (b.guest_count or 1)
        listing_type = listing.type.value if hasattr(listing.type, 'value') else str(listing.type)
        rate = COMMISSION_RATES.get(listing_type, 0.15)
        commission = price * Decimal(str(rate))

        total_gmv += price
        total_commission += commission

        month_key = b.created_at.strftime("%Y-%m") if b.created_at else "unknown"
        if month_key not in monthly_data:
            monthly_data[month_key] = {"gmv": 0.0, "commission": 0.0, "bookings": 0}
        monthly_data[month_key]["gmv"] += float(price)
        monthly_data[month_key]["commission"] += float(commission)
        monthly_data[month_key]["bookings"] += 1

    # Sort by month
    sorted_months = sorted(monthly_data.items())
    chart_data = [
        {"month": m, "gmv": round(v["gmv"], 2), "commission": round(v["commission"], 2), "bookings": v["bookings"]}
        for m, v in sorted_months
    ]

    return {
        "total_gmv": round(float(total_gmv), 2),
        "total_commission": round(float(total_commission), 2),
        "total_bookings": len(bookings),
        "avg_order_value": round(float(total_gmv) / max(len(bookings), 1), 2),
        "commission_rate_avg": 0.15,
        "monthly_chart": chart_data,
    }


@router.get("/deals/economics")
def get_deal_economics(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Get economics breakdown per deal."""
    deals = db.query(Deal).filter(Deal.status.in_(["confirmed", "published"])).all()

    results = []
    for d in deals:
        if d.negotiated_price and d.original_price:
            markup = float(d.original_price) - float(d.negotiated_price)
            deal_type_val = d.deal_type.value if hasattr(d.deal_type, 'value') else str(d.deal_type)
            commission = float(d.negotiated_price) * COMMISSION_RATES.get(deal_type_val, 0.15)
            results.append({
                "id": d.id,
                "supplier_id": d.supplier_id,
                "deal_type": deal_type_val,
                "ota_price": float(d.original_price),
                "negotiated_price": float(d.negotiated_price),
                "markup_revenue": round(markup, 2),
                "commission_revenue": round(commission, 2),
                "best_model": "markup" if markup > commission else "commission",
                "status": d.status.value if hasattr(d.status, 'value') else str(d.status),
            })

    return results


@router.post("/calculate-commission")
def calculate_commission(data: CommissionCalc, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Preview commission for a booking."""
    listing = db.query(Listing).filter(Listing.id == data.listing_id).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")

    gross = float(listing.price_amount) * data.num_guests
    rate = COMMISSION_RATES.get(listing.type, 0.15)
    commission = gross * rate
    payout = gross - commission

    return {
        "listing_title": listing.title,
        "price_per_unit": float(listing.price_amount),
        "num_guests": data.num_guests,
        "gross_amount": round(gross, 2),
        "commission_rate": rate,
        "commission_amount": round(commission, 2),
        "payout_to_supplier": round(payout, 2),
        "currency": listing.price_currency or "USD",
    }


@router.get("/payouts/pending")
def get_pending_payouts(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    """Get bookings that need supplier payout (confirmed, 30+ days old)."""
    cutoff = datetime.utcnow() - timedelta(days=30)
    bookings = db.query(Booking).filter(
        Booking.status == "confirmed",
        Booking.created_at < cutoff
    ).all()

    listings_map = {l.id: l for l in db.query(Listing).all()}
    results = []

    for b in bookings:
        listing = listings_map.get(b.listing_id)
        if not listing:
            continue
        listing_type = listing.type.value if hasattr(listing.type, 'value') else str(listing.type)
        gross = float(listing.price_amount) * (b.guest_count or 1)
        rate = COMMISSION_RATES.get(listing_type, 0.15)
        payout = gross * (1 - rate)
        results.append({
            "booking_id": b.id,
            "listing_title": listing.title,
            "guest_count": b.guest_count,
            "check_in": str(b.check_in) if b.check_in else None,
            "gross": round(gross, 2),
            "commission": round(gross * rate, 2),
            "payout_amount": round(payout, 2),
            "status": "pending_payout",
        })

    return results
