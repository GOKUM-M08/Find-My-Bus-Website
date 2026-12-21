"""Pydantic schemas and validation rules for Find My Bus API."""

from __future__ import annotations

import re
from typing import List, Literal, Optional

from pydantic import BaseModel, Field, field_validator

InquiryType = Literal["demo", "quote", "contact"]
InquiryStatus = Literal[
    "New",
    "Under Review",
    "Contacted",
    "Demo Scheduled",
    "Quotation Sent",
    "Completed",
    "Closed",
]

ALLOWED_STATUSES: List[str] = [
    "New",
    "Under Review",
    "Contacted",
    "Demo Scheduled",
    "Quotation Sent",
    "Completed",
    "Closed",
]

_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
_PHONE_RE = re.compile(r"^[+\d\s()\-]{7,25}$")


class InquiryCreate(BaseModel):
    """Payload submitted by public visitors on Request a Demo, Request a Quote, or Contact forms."""

    name: str = Field(..., min_length=2, max_length=150)
    organization: Optional[str] = Field(default=None, max_length=200)
    email: str = Field(..., min_length=5, max_length=254)
    phone: Optional[str] = Field(default=None, max_length=30)
    inquiry_type: InquiryType
    bus_count: Optional[int] = Field(default=None, ge=1, le=5000)
    city: Optional[str] = Field(default=None, max_length=100)
    state: Optional[str] = Field(default=None, max_length=100)
    organization_type: Optional[str] = Field(default=None, max_length=100)
    required_services: Optional[str] = Field(default=None, max_length=1000)
    message: Optional[str] = Field(default=None, max_length=3000)
    # Anti-spam honeypot field — must remain blank for legitimate submissions
    website: Optional[str] = Field(default=None, max_length=200)

    @field_validator("name", "organization", "city", "state", "organization_type", "required_services", "message", mode="before")
    @classmethod
    def strip_strings(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        cleaned = str(value).strip()
        return cleaned if cleaned else None

    @field_validator("email", mode="before")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = str(value or "").strip().lower()
        if not _EMAIL_RE.match(cleaned):
            raise ValueError("Please enter a valid email address.")
        return cleaned

    @field_validator("phone", mode="before")
    @classmethod
    def validate_phone(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        cleaned = str(value).strip()
        if not cleaned:
            return None
        if not _PHONE_RE.match(cleaned):
            raise ValueError("Please enter a valid phone number.")
        return cleaned


class InquiryPublicConfirmation(BaseModel):
    """Safe confirmation returned to public visitors (never leaks stored records)."""

    reference_id: str
    inquiry_type: InquiryType
    message: str
    storage_backend: str


class InquiryRecord(BaseModel):
    """Full inquiry record visible only to authenticated administrators."""

    id: str
    reference_id: str
    name: str
    organization: Optional[str] = None
    email: str
    phone: Optional[str] = None
    inquiry_type: str
    bus_count: Optional[int] = None
    city: Optional[str] = None
    state: Optional[str] = None
    organization_type: Optional[str] = None
    required_services: Optional[str] = None
    message: Optional[str] = None
    status: str
    created_at: str


class InquiryStatusUpdate(BaseModel):
    """Admin status change payload."""

    status: InquiryStatus


class AdminLoginRequest(BaseModel):
    username: str = Field(..., min_length=3, max_length=150)
    password: str = Field(..., min_length=1, max_length=200)


class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    username: str


class DashboardStats(BaseModel):
    total_enquiries: int
    demo_requests: int
    quote_requests: int
    contact_enquiries: int
    new_enquiries: int
    storage_backend: str
