"""Database repository supporting Supabase PostgreSQL (production) and SQLite (local fallback).

The Supabase service-role key is strictly server-side inside FastAPI.
"""

from __future__ import annotations

import secrets
import sqlite3
import uuid
from datetime import datetime, timezone
from typing import Dict, List, Optional

import httpx

from .config import DATA_DIR, settings
from .schemas import InquiryCreate

_PREFIX_MAP = {
    "demo": "DEMO",
    "quote": "QUOTE",
    "contact": "MSG",
}


def generate_reference_id(inquiry_type: str) -> str:
    """Generate a unique human-friendly inquiry reference ID, e.g. FMB-DEMO-7K4P9Q."""
    prefix = _PREFIX_MAP.get(inquiry_type, "INQ")
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    code = "".join(secrets.choice(alphabet) for _ in range(6))
    year = datetime.now(timezone.utc).strftime("%y")
    return f"FMB-{prefix}-{year}{code}"


class InquiryRepository:
    """Unified CRUD access for customer_inquiries."""

    def __init__(self) -> None:
        self._init_sqlite()

    @property
    def backend_name(self) -> str:
        return "supabase" if settings.use_supabase else "sqlite-local"

    def _init_sqlite(self) -> None:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(settings.sqlite_path) as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS customer_inquiries (
                    id TEXT PRIMARY KEY,
                    reference_id TEXT UNIQUE NOT NULL,
                    name TEXT NOT NULL,
                    organization TEXT,
                    email TEXT NOT NULL,
                    phone TEXT,
                    inquiry_type TEXT NOT NULL,
                    bus_count INTEGER,
                    city TEXT,
                    state TEXT,
                    organization_type TEXT,
                    required_services TEXT,
                    message TEXT,
                    status TEXT NOT NULL DEFAULT 'New',
                    created_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_inq_created ON customer_inquiries(created_at DESC)"
            )
            conn.commit()

    def _supabase_headers(self, prefer: str = "return=representation") -> Dict[str, str]:
        return {
            "apikey": settings.supabase_service_role_key,
            "Authorization": f"Bearer {settings.supabase_service_role_key}",
            "Content-Type": "application/json",
            "Prefer": prefer,
        }

    async def create_inquiry(self, payload: InquiryCreate) -> Dict:
        inquiry_id = str(uuid.uuid4())
        reference_id = generate_reference_id(payload.inquiry_type)
        created_at = datetime.now(timezone.utc).isoformat()

        record = {
            "id": inquiry_id,
            "reference_id": reference_id,
            "name": payload.name,
            "organization": payload.organization,
            "email": payload.email,
            "phone": payload.phone,
            "inquiry_type": payload.inquiry_type,
            "bus_count": payload.bus_count,
            "city": payload.city,
            "state": payload.state,
            "organization_type": payload.organization_type,
            "required_services": payload.required_services,
            "message": payload.message,
            "status": "New",
            "created_at": created_at,
        }

        if settings.use_supabase:
            url = f"{settings.supabase_url}/rest/v1/customer_inquiries"
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.post(url, headers=self._supabase_headers(), json=record)
                resp.raise_for_status()
                rows = resp.json()
                return rows[0] if isinstance(rows, list) and rows else record

        with sqlite3.connect(settings.sqlite_path) as conn:
            conn.execute(
                """
                INSERT INTO customer_inquiries (
                    id, reference_id, name, organization, email, phone,
                    inquiry_type, bus_count, city, state, organization_type,
                    required_services, message, status, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    record["id"],
                    record["reference_id"],
                    record["name"],
                    record["organization"],
                    record["email"],
                    record["phone"],
                    record["inquiry_type"],
                    record["bus_count"],
                    record["city"],
                    record["state"],
                    record["organization_type"],
                    record["required_services"],
                    record["message"],
                    record["status"],
                    record["created_at"],
                ),
            )
            conn.commit()
        return record

    async def list_inquiries(
        self,
        search: Optional[str] = None,
        inquiry_type: Optional[str] = None,
        status_filter: Optional[str] = None,
    ) -> List[Dict]:
        if settings.use_supabase:
            params: Dict[str, str] = {"select": "*", "order": "created_at.desc", "limit": "500"}
            if inquiry_type and inquiry_type in {"demo", "quote", "contact"}:
                params["inquiry_type"] = f"eq.{inquiry_type}"
            if status_filter:
                params["status"] = f"eq.{status_filter}"
            url = f"{settings.supabase_url}/rest/v1/customer_inquiries"
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.get(url, headers=self._supabase_headers(prefer="return=minimal"), params=params)
                resp.raise_for_status()
                rows = resp.json()
            if search:
                q = search.strip().lower()
                rows = [
                    r
                    for r in rows
                    if any(
                        q in str(r.get(k) or "").lower()
                        for k in ("name", "organization", "email", "phone", "city", "reference_id")
                    )
                ]
            return rows

        clauses: List[str] = []
        values: List = []
        if inquiry_type and inquiry_type in {"demo", "quote", "contact"}:
            clauses.append("inquiry_type = ?")
            values.append(inquiry_type)
        if status_filter:
            clauses.append("status = ?")
            values.append(status_filter)
        if search:
            q = f"%{search.strip().lower()}%"
            clauses.append(
                "(LOWER(name) LIKE ? OR LOWER(COALESCE(organization, '')) LIKE ? "
                "OR LOWER(email) LIKE ? OR LOWER(COALESCE(phone, '')) LIKE ? "
                "OR LOWER(COALESCE(city, '')) LIKE ? OR LOWER(reference_id) LIKE ?)"
            )
            values.extend([q, q, q, q, q, q])

        sql = "SELECT * FROM customer_inquiries"
        if clauses:
            sql += " WHERE " + " AND ".join(clauses)
        sql += " ORDER BY created_at DESC LIMIT 500"

        with sqlite3.connect(settings.sqlite_path) as conn:
            conn.row_factory = sqlite3.Row
            rows = conn.execute(sql, values).fetchall()
            return [dict(r) for r in rows]

    async def update_status(self, inquiry_id: str, new_status: str) -> Optional[Dict]:
        if settings.use_supabase:
            url = f"{settings.supabase_url}/rest/v1/customer_inquiries"
            params = {"id": f"eq.{inquiry_id}"}
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.patch(
                    url,
                    headers=self._supabase_headers(),
                    params=params,
                    json={"status": new_status},
                )
                resp.raise_for_status()
                rows = resp.json()
                return rows[0] if rows else None

        with sqlite3.connect(settings.sqlite_path) as conn:
            conn.row_factory = sqlite3.Row
            cur = conn.execute(
                "UPDATE customer_inquiries SET status = ? WHERE id = ?",
                (new_status, inquiry_id),
            )
            conn.commit()
            if cur.rowcount == 0:
                return None
            row = conn.execute("SELECT * FROM customer_inquiries WHERE id = ?", (inquiry_id,)).fetchone()
            return dict(row) if row else None

    async def get_stats(self) -> Dict:
        rows = await self.list_inquiries()
        total = len(rows)
        demo = sum(1 for r in rows if r.get("inquiry_type") == "demo")
        quote = sum(1 for r in rows if r.get("inquiry_type") == "quote")
        contact = sum(1 for r in rows if r.get("inquiry_type") == "contact")
        new_count = sum(1 for r in rows if r.get("status") == "New")
        return {
            "total_enquiries": total,
            "demo_requests": demo,
            "quote_requests": quote,
            "contact_enquiries": contact,
            "new_enquiries": new_count,
            "storage_backend": self.backend_name,
        }


repo = InquiryRepository()
