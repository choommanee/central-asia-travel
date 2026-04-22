"""Image upload endpoint — saves files to local uploads/ directory."""

import os
import uuid
import shutil
from pathlib import Path
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.responses import JSONResponse
from app.api.deps import require_admin
from app.models.user import User

router = APIRouter(prefix="/api/admin/upload", tags=["Admin - Upload"])

UPLOAD_DIR = Path(__file__).resolve().parents[3] / "uploads" / "listings"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
MAX_SIZE_MB = 10


@router.post("/image")
async def upload_image(
    file: UploadFile = File(...),
    admin: User = Depends(require_admin),
):
    """Upload a listing image. Returns the public URL path."""

    # Validate type
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"ไฟล์ต้องเป็น JPEG, PNG, WEBP, หรือ GIF เท่านั้น (ได้รับ: {file.content_type})"
        )

    # Validate size
    content = await file.read()
    size_mb = len(content) / (1024 * 1024)
    if size_mb > MAX_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"ไฟล์ใหญ่เกิน {MAX_SIZE_MB}MB (ขนาดไฟล์: {size_mb:.1f}MB)"
        )

    # Generate unique filename
    ext = Path(file.filename).suffix.lower() if file.filename else ".jpg"
    if ext not in [".jpg", ".jpeg", ".png", ".webp", ".gif"]:
        ext = ".jpg"
    filename = f"{uuid.uuid4().hex}{ext}"
    dest = UPLOAD_DIR / filename

    # Save to disk
    with open(dest, "wb") as f:
        f.write(content)

    # Return public URL
    public_url = f"/uploads/listings/{filename}"
    return {
        "url": public_url,
        "filename": filename,
        "size_mb": round(size_mb, 2),
        "content_type": file.content_type,
    }


@router.delete("/image/{filename}")
async def delete_image(
    filename: str,
    admin: User = Depends(require_admin),
):
    """Delete an uploaded image from disk."""
    # Prevent path traversal
    if "/" in filename or "\\" in filename or ".." in filename:
        raise HTTPException(status_code=400, detail="Invalid filename")

    filepath = UPLOAD_DIR / filename
    if not filepath.exists():
        raise HTTPException(status_code=404, detail="ไม่พบไฟล์")

    filepath.unlink()
    return {"detail": "Deleted", "filename": filename}
