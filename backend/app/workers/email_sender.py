"""Email sender — Celery task for sending approved emails."""

from datetime import datetime, timezone
from app.workers import celery_app
from app.database import SessionLocal
from app.models.email_thread import EmailThread, EmailStatus


@celery_app.task
def send_approved_emails():
    """Send all approved emails. Mock implementation — just updates status."""
    db = SessionLocal()
    try:
        approved = db.query(EmailThread).filter(
            EmailThread.status == EmailStatus.APPROVED
        ).all()

        sent_count = 0
        for thread in approved:
            # In production: SendGrid API call here
            thread.status = EmailStatus.SENT
            thread.sent_at = datetime.now(timezone.utc)
            sent_count += 1

        db.commit()
        return {"status": "success", "emails_sent": sent_count}
    finally:
        db.close()
