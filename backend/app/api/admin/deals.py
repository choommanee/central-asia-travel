"""Admin deal pipeline endpoints."""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.deal import Deal
from app.models.supplier import Supplier
from app.schemas.deal import DealCreate, DealUpdate, DealResponse

router = APIRouter(prefix="/api/admin/deals", tags=["Admin - Deals"])


@router.get("", response_model=list[DealResponse])
def list_deals(
    status: str | None = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(50, ge=1, le=200),
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    query = db.query(Deal)
    if status:
        query = query.filter(Deal.status == status)
    query = query.order_by(Deal.updated_at.desc())
    deals = query.offset((page - 1) * per_page).limit(per_page).all()

    results = []
    for d in deals:
        supplier = db.query(Supplier).filter(Supplier.id == d.supplier_id).first()
        results.append(DealResponse(
            **{c.name: getattr(d, c.name) for c in d.__table__.columns},
            supplier_name=supplier.name if supplier else None,
        ))
    return results


@router.post("", response_model=DealResponse, status_code=201)
def create_deal(data: DealCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    deal = Deal(**data.model_dump())
    db.add(deal)
    db.commit()
    db.refresh(deal)
    supplier = db.query(Supplier).filter(Supplier.id == deal.supplier_id).first()
    return DealResponse(
        **{c.name: getattr(deal, c.name) for c in deal.__table__.columns},
        supplier_name=supplier.name if supplier else None,
    )


@router.put("/{deal_id}", response_model=DealResponse)
def update_deal(deal_id: int, data: DealUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(deal, k, v)
    db.commit()
    db.refresh(deal)
    supplier = db.query(Supplier).filter(Supplier.id == deal.supplier_id).first()
    return DealResponse(
        **{c.name: getattr(deal, c.name) for c in deal.__table__.columns},
        supplier_name=supplier.name if supplier else None,
    )
