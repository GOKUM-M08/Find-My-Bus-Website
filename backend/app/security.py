"""Security helpers: password hashing, signed admin tokens, and rate limiting.

Uses Python standard library cryptographic primitives so there are no fragile native build dependencies.
Can be run directly to generate a password hash for .env:
    python -m app.security "YourStrongPasswordHere"
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import secrets
import sys
import time
from collections import defaultdict, deque
from typing import Deque, Dict, Optional, Tuple

from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .config import settings

_PBKDF2_ITERATIONS = 260_000
_bearer_scheme = HTTPBearer(auto_error=False)


def hash_password(password: str, salt_hex: Optional[str] = None) -> str:
    """Return a PBKDF2-SHA256 hash formatted as 'pbkdf2_sha256$<iters>$<salt_hex>$<hash_hex>'."""
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, _PBKDF2_ITERATIONS)
    return f"pbkdf2_sha256${_PBKDF2_ITERATIONS}${salt.hex()}${dk.hex()}"


def verify_password(plain_password: str, stored_hash: str) -> bool:
    """Constant-time verification against a PBKDF2-SHA256 stored hash."""
    try:
        scheme, iters_str, salt_hex, expected_hex = stored_hash.split("$", 3)
        if scheme != "pbkdf2_sha256":
            return False
        iters = int(iters_str)
        salt = bytes.fromhex(salt_hex)
        dk = hashlib.pbkdf2_hmac("sha256", plain_password.encode("utf-8"), salt, iters)
        return hmac.compare_digest(dk.hex(), expected_hex)
    except Exception:
        return False


# Hash plain dev password once on startup if no precomputed hash is supplied
_EFFECTIVE_ADMIN_HASH: str = (
    settings.admin_password_hash
    if settings.admin_password_hash
    else hash_password(settings.admin_password)
)


def verify_admin_credentials(username: str, password: str) -> bool:
    """Validate administrator login credentials using constant-time comparison."""
    user_ok = hmac.compare_digest(username.strip().lower(), settings.admin_username.strip().lower())
    pw_ok = verify_password(password, _EFFECTIVE_ADMIN_HASH)
    return bool(user_ok and pw_ok)


def _b64url_encode(raw: bytes) -> str:
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode("ascii")


def _b64url_decode(data: str) -> bytes:
    padding = "=" * (-len(data) % 4)
    return base64.urlsafe_b64decode((data + padding).encode("ascii"))


def create_access_token(username: str) -> Tuple[str, int]:
    """Create a signed stateless HMAC-SHA256 bearer token. Returns (token, expires_in_seconds)."""
    expires_in = settings.session_ttl_hours * 3600
    now = int(time.time())
    payload = {
        "sub": username,
        "role": "admin",
        "iss": "find-my-bus",
        "iat": now,
        "exp": now + expires_in,
    }
    header = {"alg": "HS256", "typ": "FMB"}
    header_b64 = _b64url_encode(json.dumps(header, separators=(",", ":")).encode("utf-8"))
    payload_b64 = _b64url_encode(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    sig = hmac.new(settings.session_secret.encode("utf-8"), signing_input, hashlib.sha256).digest()
    token = f"{header_b64}.{payload_b64}.{_b64url_encode(sig)}"
    return token, expires_in


def decode_access_token(token: str) -> dict:
    """Verify signature and expiration of a signed bearer token."""
    parts = token.split(".")
    if len(parts) != 3:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication token.")
    header_b64, payload_b64, sig_b64 = parts
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    expected_sig = hmac.new(settings.session_secret.encode("utf-8"), signing_input, hashlib.sha256).digest()
    if not hmac.compare_digest(_b64url_encode(expected_sig), sig_b64):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token signature.")
    try:
        payload = json.loads(_b64url_decode(payload_b64).decode("utf-8"))
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Malformed token payload.") from exc

    if payload.get("exp", 0) < int(time.time()):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session expired. Please sign in again.")
    if payload.get("role") != "admin" or payload.get("iss") != "find-my-bus":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient permissions.")
    return payload


def require_admin(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(_bearer_scheme),
) -> dict:
    """FastAPI dependency protecting private administrator routes."""
    if not credentials or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")
    return decode_access_token(credentials.credentials)


class SlidingWindowRateLimiter:
    """Simple in-memory per-IP rate limiter to deter form spam and brute-force logins."""

    def __init__(self, max_requests: int, window_seconds: int) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: Dict[str, Deque[float]] = defaultdict(deque)

    def check(self, key: str) -> None:
        now = time.monotonic()
        bucket = self._hits[key]
        cutoff = now - self.window_seconds
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= self.max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many requests. Please wait a moment and try again.",
            )
        bucket.append(now)


def get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


inquiry_limiter = SlidingWindowRateLimiter(max_requests=10, window_seconds=600)
login_limiter = SlidingWindowRateLimiter(max_requests=10, window_seconds=300)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python -m app.security '<password>'")
        sys.exit(1)
    print(hash_password(sys.argv[1]))
