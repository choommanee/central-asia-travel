"""Destinations route."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import distinct
from app.database import get_db
from app.models.listing import Listing, ListingStatus

router = APIRouter(prefix="/api/destinations", tags=["Destinations"])


@router.get("")
def list_destinations(db: Session = Depends(get_db)):
    rows = (
        db.query(
            Listing.destination_country,
            Listing.destination_city,
        )
        .filter(Listing.status == ListingStatus.ACTIVE)
        .distinct()
        .all()
    )

    destinations = {}
    for country, city in rows:
        if country not in destinations:
            destinations[country] = {"country": country, "cities": []}
        if city not in destinations[country]["cities"]:
            destinations[country]["cities"].append(city)

    return list(destinations.values())
