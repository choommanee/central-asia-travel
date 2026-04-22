"""Admin email manager endpoints."""

from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.api.deps import require_admin
from app.models.user import User
from app.models.email_thread import EmailThread, EmailStatus
from app.models.supplier import Supplier
from app.schemas.email_thread import EmailCreate, EmailUpdate, EmailResponse

router = APIRouter(prefix="/api/admin/emails", tags=["Admin - Emails"])


@router.get("", response_model=list[EmailResponse])
def list_emails(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    threads = db.query(EmailThread).order_by(EmailThread.id.desc()).all()
    results = []
    for t in threads:
        supplier = db.query(Supplier).filter(Supplier.id == t.supplier_id).first()
        results.append(EmailResponse(
            **{c.name: getattr(t, c.name) for c in t.__table__.columns},
            supplier_name=supplier.name if supplier else None,
        ))
    return results


@router.post("", response_model=EmailResponse, status_code=201)
def create_email(data: EmailCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    thread = EmailThread(**data.model_dump())
    db.add(thread)
    db.commit()
    db.refresh(thread)
    supplier = db.query(Supplier).filter(Supplier.id == thread.supplier_id).first()
    return EmailResponse(
        **{c.name: getattr(thread, c.name) for c in thread.__table__.columns},
        supplier_name=supplier.name if supplier else None,
    )


@router.post("/{email_id}/approve", response_model=EmailResponse)
def approve_email(email_id: int, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    thread = db.query(EmailThread).filter(EmailThread.id == email_id).first()
    if not thread:
        raise HTTPException(status_code=404, detail="Email not found")
    thread.status = EmailStatus.APPROVED
    thread.approved_by = admin.id
    db.commit()
    db.refresh(thread)
    supplier = db.query(Supplier).filter(Supplier.id == thread.supplier_id).first()
    return EmailResponse(
        **{c.name: getattr(thread, c.name) for c in thread.__table__.columns},
        supplier_name=supplier.name if supplier else None,
    )


@router.post("/{email_id}/send", response_model=EmailResponse)
def send_email(email_id: int, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    thread = db.query(EmailThread).filter(EmailThread.id == email_id).first()
    if not thread:
        raise HTTPException(status_code=404, detail="Email not found")
    thread.status = EmailStatus.SENT
    thread.sent_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(thread)
    supplier = db.query(Supplier).filter(Supplier.id == thread.supplier_id).first()
    return EmailResponse(
        **{c.name: getattr(thread, c.name) for c in thread.__table__.columns},
        supplier_name=supplier.name if supplier else None,
    )
