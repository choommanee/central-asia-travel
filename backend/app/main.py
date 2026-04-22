"""FastAPI main application — SilkRoute.ai Backend."""

from pathlib import Path
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.config import get_settings
from app.database import engine, Base

# Import models to register them
from app.models import *  # noqa

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="SilkRoute.ai API",
    description="AI-Powered Travel Platform for Central Asia",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Register routers ---
from app.api.auth import router as auth_router
from app.api.listings import router as listings_router
from app.api.bookings import router as bookings_router
from app.api.destinations import router as destinations_router
from app.api.admin.deals import router as admin_deals_router
from app.api.admin.emails import router as admin_emails_router
from app.api.admin.listings import router as admin_listings_router
from app.api.admin.suppliers import router as admin_suppliers_router
from app.api.admin.bookings import router as admin_bookings_router
from app.api.admin.analytics import router as admin_analytics_router
from app.api.admin.ai import router as admin_ai_router
from app.api.admin.payments import router as admin_payments_router
from app.api.admin.upload import router as admin_upload_router

app.include_router(auth_router)
app.include_router(listings_router)
app.include_router(bookings_router)
app.include_router(destinations_router)
app.include_router(admin_deals_router)
app.include_router(admin_emails_router)
app.include_router(admin_listings_router)
app.include_router(admin_suppliers_router)
app.include_router(admin_bookings_router)
app.include_router(admin_analytics_router)
app.include_router(admin_ai_router)
app.include_router(admin_payments_router)
app.include_router(admin_upload_router)

# Serve uploaded images as static files
UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")


@app.get("/")
def root():
    return {
        "app": "SilkRoute.ai",
        "version": "1.0.0",
        "docs": "/docs",
        "status": "running",
    }


@app.get("/health")
def health():
    return {"status": "ok"}
