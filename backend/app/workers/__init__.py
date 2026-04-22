"""Celery app configuration."""

from celery import Celery
from app.config import get_settings

settings = get_settings()

celery_app = Celery(
    "silkroute",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL,
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    beat_schedule={
        "scan-deals-daily": {
            "task": "app.workers.deal_scanner.scan_deals",
            "schedule": 86400.0,  # once per day
        },
    },
)
