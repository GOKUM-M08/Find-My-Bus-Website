"""Find My Bus — FastAPI Application Entrypoint.

Serves:
- Secure public submission API for Request a Demo, Request a Quote, and Contact forms
- Authenticated private administrator inquiry management API
- Simulated demo bus tracking endpoint (ready for future live GPS backend integration)
- Complete frontend SPA static assets with clean client-side route fallback
"""

from __future__ import annotations

import logging
from typing import List, Optional

from fastapi import Depends, FastAPI, HTTPException, Query, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from .config import FRONTEND_DIR, settings
from .db import repo
from .demo_data import get_simulated_demo_fleet
from .email_notify import send_inquiry_notification
from .schemas import (
    ALLOWED_STATUSES,
    AdminLoginRequest,
    AdminLoginResponse,
    DashboardStats,
    InquiryCreate,
    InquiryPublicConfirmation,
    InquiryRecord,
    InquiryStatusUpdate,
)
from .security import (
    create_access_token,
    get_client_ip,
    inquiry_limiter,
    login_limiter,
    require_admin,
    verify_admin_credentials,
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("findmybus")

app = FastAPI(
    title="Find My Bus API",
    description="Backend API for Find My Bus — College Transportation Intelligence.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.get("/api/health")
async def health_check():
    """Service health endpoint (no secrets exposed)."""
    return {
        "status": "ok",
        "service": "find-my-bus-api",
        "storage_backend": repo.backend_name,
        "resend_configured": settings.resend_configured,
        "smtp_configured": settings.smtp_configured,
    }


@app.get("/api/demo/buses")
async def demo_buses():
    """Return clearly labeled simulated bus routes for the public interactive map demo."""
    return get_simulated_demo_fleet()


@app.post("/api/inquiries", response_model=InquiryPublicConfirmation, status_code=status.HTTP_201_CREATED)
async def submit_inquiry(payload: InquiryCreate, request: Request):
    """Secure public endpoint for Request a Demo, Request a Quote, and Contact submissions."""
    client_ip = get_client_ip(request)
    inquiry_limiter.check(client_ip)

    # Anti-spam honeypot check
    if payload.website:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid form submission detected.",
        )

    try:
        saved = await repo.create_inquiry(payload)
    except Exception as exc:
        logger.exception("Failed to store customer inquiry: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="We could not save your request right now. Please try again or reach us at findmybus27@gmail.com.",
        ) from exc

    # Inquiry is already saved — email notification failure must never lose or fail the request
    try:
        send_inquiry_notification(saved)
    except Exception as exc:
        logger.warning("Unexpected notification error for %s: %s", saved.get("reference_id"), exc)

    messages = {
        "demo": "Thank you! Your product demonstration request has been received. Our team will reach out to schedule a convenient session.",
        "quote": "Thank you! Your customized quotation request has been received. Our team will review your requirements and get in touch.",
        "contact": "Thank you for contacting Find My Bus! Our team will respond to your message shortly.",
    }
    return InquiryPublicConfirmation(
        reference_id=saved["reference_id"],
        inquiry_type=payload.inquiry_type,
        message=messages.get(payload.inquiry_type, "Thank you! Your enquiry has been received."),
        storage_backend=repo.backend_name,
    )


@app.post("/api/admin/login", response_model=AdminLoginResponse)
async def admin_login(payload: AdminLoginRequest, request: Request):
    """Authenticate an authorized administrator for the private inquiry dashboard."""
    login_limiter.check(get_client_ip(request))
    if not verify_admin_credentials(payload.username, payload.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid administrator credentials.",
        )
    token, expires_in = create_access_token(payload.username.strip())
    return AdminLoginResponse(
        access_token=token,
        expires_in=expires_in,
        username=settings.admin_username,
    )


@app.get("/api/admin/verify")
async def admin_verify(claims: dict = Depends(require_admin)):
    """Verify the current administrator bearer token."""
    return {"authenticated": True, "username": claims.get("sub"), "statuses": ALLOWED_STATUSES}


@app.get("/api/admin/stats", response_model=DashboardStats)
async def admin_stats(_: dict = Depends(require_admin)):
    """Return summary KPI counts for the private inquiry dashboard."""
    stats = await repo.get_stats()
    return DashboardStats(**stats)


@app.get("/api/admin/inquiries", response_model=List[InquiryRecord])
async def admin_list_inquiries(
    search: Optional[str] = Query(default=None, max_length=120),
    inquiry_type: Optional[str] = Query(default=None),
    status_filter: Optional[str] = Query(default=None, alias="status"),
    _: dict = Depends(require_admin),
):
    """List customer enquiries with optional search, type, and status filters (admin only)."""
    try:
        rows = await repo.list_inquiries(
            search=search,
            inquiry_type=inquiry_type,
            status_filter=status_filter,
        )
        return [InquiryRecord(**r) for r in rows]
    except Exception as exc:
        logger.exception("Failed to list inquiries: %s", exc)
        raise HTTPException(status_code=500, detail="Unable to load enquiries.") from exc


@app.patch("/api/admin/inquiries/{inquiry_id}", response_model=InquiryRecord)
async def admin_update_inquiry_status(
    inquiry_id: str,
    payload: InquiryStatusUpdate,
    _: dict = Depends(require_admin),
):
    """Update enquiry workflow status (admin only)."""
    try:
        updated = await repo.update_status(inquiry_id, payload.status)
    except Exception as exc:
        logger.exception("Failed to update inquiry status: %s", exc)
        raise HTTPException(status_code=500, detail="Unable to update enquiry status.") from exc
    if not updated:
        raise HTTPException(status_code=404, detail="Enquiry not found.")
    return InquiryRecord(**updated)


# Mount frontend static assets and SPA fallback
if FRONTEND_DIR.exists():
    assets_dir = FRONTEND_DIR / "assets"
    css_dir = FRONTEND_DIR / "css"
    js_dir = FRONTEND_DIR / "js"
    if css_dir.exists():
        app.mount("/css", StaticFiles(directory=str(css_dir)), name="css")
    if js_dir.exists():
        app.mount("/js", StaticFiles(directory=str(js_dir)), name="js")
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")


@app.get("/{full_path:path}")
async def serve_spa(full_path: str):
    """Serve frontend files or fall back to index.html for client-side SPA routes."""
    if full_path.startswith("api/"):
        return JSONResponse(status_code=404, content={"detail": "API endpoint not found."})

    if FRONTEND_DIR.exists():
        candidate = (FRONTEND_DIR / full_path).resolve()
        if (
            full_path
            and candidate.is_file()
            and str(candidate).startswith(str(FRONTEND_DIR.resolve()))
        ):
            return FileResponse(str(candidate))
        index_file = FRONTEND_DIR / "index.html"
        if index_file.exists():
            return FileResponse(str(index_file))

    return JSONResponse(
        status_code=200,
        content={"message": "Find My Bus API is running. Frontend index.html not found."},
    )
