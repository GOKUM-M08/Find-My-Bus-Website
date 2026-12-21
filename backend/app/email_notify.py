"""Admin email notification sender for incoming customer enquiries.

Primary provider: Official Resend Python SDK (RESEND_API_KEY, ADMIN_EMAIL, EMAIL_FROM).
Fallback provider: Existing optional SMTP configuration (preserved for compatibility).
Email delivery failures are logged safely and never raise or affect saved database enquiries.
"""

from __future__ import annotations

import html
import logging
import smtplib
from email.message import EmailMessage
from typing import Dict, List, Tuple

from .config import settings

logger = logging.getLogger(__name__)


def _build_email_content(record: Dict) -> Tuple[str, str, str]:
    """Return (subject, plain_text_body, html_body) with safe HTML escaping."""
    raw_type = str(record.get("inquiry_type") or "inquiry").strip().lower()
    type_labels = {
        "demo": "Demo Request",
        "quote": "Quotation Request",
        "contact": "Contact Enquiry",
    }
    label = type_labels.get(raw_type, raw_type.title())
    ref = str(record.get("reference_id") or "")
    subject = f"[Find My Bus] New {label} — {ref}" if ref else f"[Find My Bus] New {label}"

    location = ", ".join(p for p in [record.get("city"), record.get("state")] if p) or "-"
    fields = [
        ("Reference ID", ref or "-"),
        ("Type", label),
        ("Name", record.get("name") or "-"),
        ("Organization", record.get("organization") or "-"),
        ("Organization Type", record.get("organization_type") or "-"),
        ("Email", record.get("email") or "-"),
        ("Phone", record.get("phone") or "-"),
        ("Number of Buses", str(record.get("bus_count")) if record.get("bus_count") is not None else "-"),
        ("Location", location),
        ("Required Services", record.get("required_services") or "-"),
        ("Message / Notes", record.get("message") or "-"),
        ("Submitted At", record.get("created_at") or "-"),
    ]

    plain_lines = [
        "A new customer enquiry has been submitted on the Find My Bus website.",
        "",
        *[f"{k:<18}: {v}" for k, v in fields],
        "",
        "Review and update the status in the private Find My Bus Admin Inquiry Dashboard.",
    ]
    plain_text = "\n".join(plain_lines)

    rows_html = "\n".join(
        f"<tr>"
        f"<td style=\"padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#10243f;width:180px;vertical-align:top;\">{html.escape(k)}</td>"
        f"<td style=\"padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;white-space:pre-wrap;\">{html.escape(str(v))}</td>"
        f"</tr>"
        for k, v in fields
    )
    html_body = (
        "<div style=\"font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;\">"
        "<div style=\"background:#071426;color:#ffffff;padding:18px 24px;\">"
        "<div style=\"font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#22d3ee;font-weight:700;\">Find My Bus</div>"
        f"<h2 style=\"margin:6px 0 0;font-size:20px;\">New {html.escape(label)}</h2>"
        "</div>"
        "<div style=\"padding:20px 24px;background:#ffffff;\">"
        "<p style=\"margin:0 0 16px;color:#475569;font-size:14px;\">A new customer enquiry has been saved successfully in your database.</p>"
        "<table style=\"width:100%;border-collapse:collapse;font-size:14px;\">"
        f"{rows_html}"
        "</table>"
        "<p style=\"margin:18px 0 0;font-size:12px;color:#64748b;\">Review and update the enquiry status in the private Find My Bus Admin Inquiry Dashboard.</p>"
        "</div>"
        "</div>"
    )
    return subject, plain_text, html_body


def _parse_recipients(raw_recipients: str) -> List[str]:
    return [addr.strip() for addr in raw_recipients.split(",") if addr.strip()]


def _send_via_resend(record: Dict) -> bool:
    """Send admin notification using the official Resend Python SDK."""
    try:
        import resend  # Official Resend Python SDK

        resend.api_key = settings.resend_api_key
        recipients = _parse_recipients(settings.admin_email)
        if not recipients:
            logger.warning("Resend notification skipped: ADMIN_EMAIL is empty.")
            return False

        subject, plain_text, html_body = _build_email_content(record)
        params: dict = {
            "from": settings.email_from,
            "to": recipients,
            "subject": subject,
            "html": html_body,
            "text": plain_text,
        }
        customer_email = str(record.get("email") or "").strip()
        if customer_email and "@" in customer_email:
            params["reply_to"] = customer_email

        response = resend.Emails.send(params)
        email_id = response.get("id") if isinstance(response, dict) else None
        logger.info(
            "Resend admin notification sent for %s (type=%s, id=%s)",
            record.get("reference_id"),
            record.get("inquiry_type"),
            email_id or "unknown",
        )
        return True
    except Exception as exc:
        logger.warning(
            "Resend admin notification failed for %s: %s",
            record.get("reference_id"),
            exc,
        )
        return False


def _send_via_smtp(record: Dict) -> bool:
    """Existing SMTP fallback notification sender (preserved for compatibility)."""
    try:
        msg = EmailMessage()
        subject, plain_text, _ = _build_email_content(record)
        msg["Subject"] = subject
        msg["From"] = settings.smtp_from
        msg["To"] = settings.admin_notify_email
        msg.set_content(plain_text)

        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as server:
            server.starttls()
            server.login(settings.smtp_user, settings.smtp_password)
            server.send_message(msg)
        logger.info("SMTP admin notification sent for %s", record.get("reference_id"))
        return True
    except Exception as exc:
        logger.warning("Optional SMTP notification skipped due to error: %s", exc)
        return False


def send_inquiry_notification(record: Dict) -> bool:
    """Send an administrator notification email for a saved customer enquiry.

    Tries Resend first when RESEND_API_KEY, ADMIN_EMAIL, and EMAIL_FROM are configured;
    falls back to SMTP if configured. Never raises exceptions or affects stored records.
    """
    if settings.resend_configured:
        if _send_via_resend(record):
            return True
        if settings.smtp_configured:
            logger.info("Falling back to SMTP after Resend failure for %s", record.get("reference_id"))
            return _send_via_smtp(record)
        return False

    if settings.smtp_configured:
        return _send_via_smtp(record)

    return False
