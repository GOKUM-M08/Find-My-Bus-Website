"""Environment configuration for the Find My Bus FastAPI backend."""

from __future__ import annotations

import os
import secrets
from pathlib import Path
from typing import List

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent
FRONTEND_DIR = PROJECT_ROOT / "frontend"
DATA_DIR = BASE_DIR / "data"

load_dotenv(BASE_DIR / ".env")


class Settings:
    """Application settings loaded from environment variables."""

    def __init__(self) -> None:
        self.app_name: str = "Find My Bus API"
        self.host: str = os.getenv("HOST", "127.0.0.1")
        self.port: int = int(os.getenv("PORT", "8000"))

        raw_origins = os.getenv(
            "CORS_ORIGINS",
            "http://localhost:8000,http://127.0.0.1:8000,http://localhost:5173,http://127.0.0.1:5173",
        )
        self.cors_origins: List[str] = [o.strip() for o in raw_origins.split(",") if o.strip()]

        # Supabase PostgreSQL (server-side only; never sent to browser)
        self.supabase_url: str = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
        self.supabase_service_role_key: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()

        # Local SQLite fallback when Supabase credentials are not configured
        self.sqlite_path: Path = DATA_DIR / "inquiries.db"

        # Admin inquiry dashboard auth
        self.admin_username: str = os.getenv("ADMIN_USERNAME", "admin@findmybus.in").strip()
        self.admin_password_hash: str = os.getenv("ADMIN_PASSWORD_HASH", "").strip()
        self.admin_password: str = os.getenv("ADMIN_PASSWORD", "FindMyBusAdmin2026!")

        # Session signing secret (stable within process if omitted in dev)
        env_secret = os.getenv("SESSION_SECRET", "").strip()
        self.session_secret: str = env_secret if env_secret else secrets.token_urlsafe(32)
        self.session_ttl_hours: int = max(1, int(os.getenv("SESSION_TTL_HOURS", "12")))

        # Resend email notifications (server-side only; never expose to frontend)
        self.resend_api_key: str = os.getenv("RESEND_API_KEY", "").strip()
        self.admin_email: str = os.getenv("ADMIN_EMAIL", "").strip()
        self.email_from: str = os.getenv("EMAIL_FROM", "").strip()

        # Optional SMTP notifications (preserved fallback)
        self.smtp_host: str = os.getenv("SMTP_HOST", "").strip()
        self.smtp_port: int = int(os.getenv("SMTP_PORT", "587"))
        self.smtp_user: str = os.getenv("SMTP_USER", "").strip()
        self.smtp_password: str = os.getenv("SMTP_PASSWORD", "").strip()
        self.smtp_from: str = os.getenv("SMTP_FROM", "").strip() or self.smtp_user
        self.admin_notify_email: str = os.getenv("ADMIN_NOTIFY_EMAIL", "findmybus27@gmail.com").strip()

    @property
    def use_supabase(self) -> bool:
        return bool(self.supabase_url and self.supabase_service_role_key)

    @property
    def resend_configured(self) -> bool:
        return bool(self.resend_api_key and self.admin_email and self.email_from)

    @property
    def smtp_configured(self) -> bool:
        return bool(self.smtp_host and self.smtp_user and self.smtp_password and self.admin_notify_email)


settings = Settings()
