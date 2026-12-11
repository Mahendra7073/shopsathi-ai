import os
import secrets
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

import bcrypt
import jwt
from dotenv import load_dotenv
from fastapi import Security, HTTPException, status, Header, Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.security.api_key import APIKeyHeader
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Customer, RevokedToken

load_dotenv()

API_KEY_NAME = "X-API-Key"
api_key_header = APIKeyHeader(name=API_KEY_NAME, auto_error=False)
bearer_scheme = HTTPBearer(auto_error=False)

JWT_ALGORITHM = "HS256"
_EPHEMERAL_DEV_SECRET: Optional[str] = None


_PLACEHOLDER_JWT_SECRETS = {
    "",
    "replace_with_a_strong_random_secret_in_production",
    "changeme",
    "secret",
}


def validate_production_security() -> None:
    """
    Validate mandatory security settings when ENVIRONMENT=production.
    Raises RuntimeError if JWT_SECRET_KEY is missing, placeholder, or too short.
    """
    if os.getenv("ENVIRONMENT", "").strip().lower() != "production":
        return
    env_secret = os.getenv("JWT_SECRET_KEY", "").strip()
    if env_secret in _PLACEHOLDER_JWT_SECRETS or len(env_secret) < 32:
        raise RuntimeError(
            "JWT_SECRET_KEY environment variable must be set to a strong secret (>= 32 chars) in production."
        )


def _get_jwt_secret() -> str:
    """
    Returns JWT signing secret from environment variables.
    Generates a process-local random secret in dev/test when unset so no hardcoded secret exists in source.
    """
    global _EPHEMERAL_DEV_SECRET
    env_secret = os.getenv("JWT_SECRET_KEY", "").strip()
    is_prod = os.getenv("ENVIRONMENT", "").strip().lower() == "production"
    if is_prod:
        validate_production_security()
        return env_secret
    if env_secret:
        return env_secret
    if _EPHEMERAL_DEV_SECRET is None:
        _EPHEMERAL_DEV_SECRET = secrets.token_urlsafe(48)
    return _EPHEMERAL_DEV_SECRET


def get_token_expire_minutes() -> int:
    raw = os.getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "1440").strip()
    try:
        mins = int(raw)
        return max(5, mins)
    except ValueError:
        return 1440


def hash_password(password: str) -> str:
    """Hash a plaintext password using bcrypt."""
    pw_bytes = password.encode("utf-8")[:72]
    salt = bcrypt.gensalt(rounds=10)
    return bcrypt.hashpw(pw_bytes, salt).decode("utf-8")


def verify_password(plain_password: str, password_hash: Optional[str]) -> bool:
    """Verify plaintext password against stored bcrypt hash."""
    if not plain_password or not password_hash:
        return False
    try:
        return bcrypt.checkpw(
            plain_password.encode("utf-8")[:72],
            password_hash.encode("utf-8"),
        )
    except Exception:
        return False


def create_access_token(customer: Customer, expires_minutes: Optional[int] = None) -> tuple[str, str, datetime]:
    """Create signed JWT access token for an active customer."""
    now = datetime.now(timezone.utc)
    ttl = expires_minutes if expires_minutes is not None else get_token_expire_minutes()
    exp = now + timedelta(minutes=ttl)
    jti = uuid.uuid4().hex
    payload = {
        "sub": customer.customer_id,
        "role": customer.role,
        "jti": jti,
        "type": "access",
        "iat": int(now.timestamp()),
        "exp": int(exp.timestamp()),
    }
    token = jwt.encode(payload, _get_jwt_secret(), algorithm=JWT_ALGORITHM)
    return token, jti, exp


def decode_access_token(token: str) -> dict:
    """Decode and validate a JWT access token."""
    try:
        payload = jwt.decode(token, _get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access" or not payload.get("sub") or not payload.get("jti"):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication token.",
            )
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired. Please log in again.",
        )
    except jwt.PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token.",
        )


def verify_api_key(api_key_header: str = Security(api_key_header)):
    """
    Validates X-API-Key header against SHOP_SATHI_API_KEY environment variable.
    If SHOP_SATHI_API_KEY is not configured or empty, authentication is bypassed for local dev ease.
    """
    expected_api_key = os.getenv("SHOP_SATHI_API_KEY")

    if expected_api_key:
        if not api_key_header or api_key_header != expected_api_key:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or missing X-API-Key header.",
            )
    return api_key_header


def _resolve_customer_from_bearer(
    credentials: Optional[HTTPAuthorizationCredentials],
    db: Session,
) -> Optional[Customer]:
    if not credentials or not credentials.credentials:
        return None
    if credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unsupported authorization scheme.",
        )

    payload = decode_access_token(credentials.credentials)
    jti = payload.get("jti")
    if jti and db.query(RevokedToken).filter(RevokedToken.jti == jti).first():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has been revoked. Please log in again.",
        )

    cid = str(payload["sub"]).strip().upper()
    customer = db.query(Customer).filter(Customer.customer_id == cid).first()
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account not found.",
        )
    if not customer.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account has been deactivated. Contact customer support.",
        )
    return customer


def _is_production_env() -> bool:
    return (os.getenv("ENVIRONMENT", "development") or "development").strip().lower() == "production"


def _allow_legacy_header_auth() -> bool:
    """Legacy X-Customer-ID fallback is strictly forbidden in production."""
    if _is_production_env():
        return False
    return (os.getenv("ALLOW_LEGACY_HEADER_AUTH", "true") or "true").strip().lower() != "false"


def get_current_customer(
    credentials: Optional[HTTPAuthorizationCredentials] = Security(bearer_scheme),
    x_customer_id: Optional[str] = Header(None, alias="X-Customer-ID"),
    db: Session = Depends(get_db),
) -> Optional[Customer]:
    """
    Extracts authenticated customer identity:
    1. Prefers Authorization: Bearer <JWT> when provided.
    2. Allows X-Customer-ID fallback strictly in non-production environments
       for legacy dev/test compatibility; rejected in production.
    Guest (CUST105) or deactivated accounts are rejected.
    """
    if credentials is not None:
        return _resolve_customer_from_bearer(credentials, db)

    if not _allow_legacy_header_auth():
        return None

    if not x_customer_id or not x_customer_id.strip():
        return None

    cid = x_customer_id.strip().upper()
    if cid in ("CUST105", "GUEST"):
        return None

    customer = db.query(Customer).filter(Customer.customer_id == cid).first()
    if not customer or not customer.is_active:
        return None
    return customer


def require_current_customer(
    current_customer: Optional[Customer] = Depends(get_current_customer),
) -> Customer:
    """
    Requires an authenticated customer identity (via JWT Bearer or legacy X-Customer-ID).
    Raises 401 Unauthorized if request is unauthenticated or Guest.
    """
    if not current_customer:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please log in to access your account data.",
        )
    return current_customer


def require_jwt_customer(
    credentials: Optional[HTTPAuthorizationCredentials] = Security(bearer_scheme),
    db: Session = Depends(get_db),
) -> Customer:
    """Requires a valid signed JWT Bearer token (never trusts X-Customer-ID or frontend roles)."""
    customer = _resolve_customer_from_bearer(credentials, db)
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Bearer authentication token required.",
        )
    return customer


def require_admin(
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
) -> Customer:
    """
    Requires a JWT-authenticated active administrator or active staff member with
    at least one RBAC permission. Never trusts any client-supplied role claim.
    """
    from app.services.rbac_service import resolve_staff_access

    access = resolve_staff_access(db, current_customer)
    if not access["has_admin_access"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Administrator or staff privileges required to access this resource.",
        )
    return current_customer


def require_permission(permission_code: str):
    """Dependency factory enforcing a specific RBAC permission on the server."""
    def _checker(
        current_customer: Customer = Depends(require_jwt_customer),
        db: Session = Depends(get_db),
    ) -> Customer:
        from app.services.rbac_service import resolve_staff_access

        access = resolve_staff_access(db, current_customer)
        if not access["has_admin_access"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Staff or administrator privileges required to access this resource.",
            )
        if not access["is_super_admin"] and permission_code not in access["permissions"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Permission '{permission_code}' is required for this action.",
            )
        return current_customer

    return _checker
