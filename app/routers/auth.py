import uuid
from datetime import datetime, timezone
from typing import List
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.rate_limit import enforce_login_rate_limit
from app.core.security import (
    bearer_scheme,
    hash_password,
    verify_password,
    create_access_token,
    decode_access_token,
    get_token_expire_minutes,
    require_jwt_customer,
)
from app.services.rbac_service import ensure_rbac_seed, resolve_staff_access
from app.models import Customer, Address, RevokedToken, StaffMember
from app.schemas import (
    RegisterRequest,
    LoginRequest,
    AuthResponse,
    CustomerResponse,
    ProfileUpdateRequest,
    AddressCreateRequest,
    AddressUpdateRequest,
    AddressResponse,
)

router = APIRouter(prefix="/auth", tags=["Authentication & Profile"])


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def _generate_customer_id(db: Session) -> str:
    while True:
        candidate = f"CUST{uuid.uuid4().hex[:6].upper()}"
        if not db.query(Customer).filter(Customer.customer_id == candidate).first():
            return candidate


def _generate_address_id(db: Session) -> str:
    while True:
        candidate = f"ADDR{uuid.uuid4().hex[:6].upper()}"
        if not db.query(Address).filter(Address.address_id == candidate).first():
            return candidate


def _serialize_customer_with_access(db: Session, customer: Customer) -> dict:
    access = resolve_staff_access(db, customer)
    return {
        "customer_id": customer.customer_id,
        "name": customer.name,
        "phone": customer.phone,
        "email": customer.email,
        "role": customer.role or "customer",
        "is_active": bool(customer.is_active),
        "created_at": customer.created_at,
        "staff_id": access["staff_id"],
        "username": access["username"],
        "employee_id": access["employee_id"],
        "position": access["position"],
        "staff_role": access["role_slug"],
        "staff_role_name": access["role_name"],
        "is_super_admin": bool(access["is_super_admin"]),
        "last_login_at": access["last_login_at"],
        "permissions": access["permissions"],
    }


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED, summary="Register new customer account")
def register_customer(payload: RegisterRequest, db: Session = Depends(get_db)):
    """
    Registers a new customer with bcrypt-hashed password and issues a JWT access token.
    Role is always assigned server-side as 'customer' regardless of any extra fields.
    """
    existing = db.query(Customer).filter(Customer.email.ilike(payload.email)).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    cid = _generate_customer_id(db)
    customer = Customer(
        customer_id=cid,
        name=payload.name.strip(),
        email=payload.email,
        phone=payload.phone,
        password_hash=hash_password(payload.password),
        role="customer",  # Always enforced server-side
        is_active=True,
        created_at=_utcnow_naive(),
    )
    db.add(customer)
    db.commit()
    db.refresh(customer)

    token, _, _ = create_access_token(customer)
    return {
        "access_token": token,
        "token_type": "bearer",
        "expires_in_seconds": get_token_expire_minutes() * 60,
        "customer": _serialize_customer_with_access(db, customer),
    }


@router.post("/login", response_model=AuthResponse, summary="Unified login with username, email, or employee/customer ID")
def login_customer(payload: LoginRequest, request: Request, db: Session = Depends(get_db)):
    """Authenticates a customer or enterprise employee using username, email, employee ID, or customer ID + password."""
    enforce_login_rate_limit(request, payload.identifier)
    if not db.query(StaffMember.staff_id).filter(StaffMember.username == "superadmin101").first():
        ensure_rbac_seed(db)

    ident = payload.identifier.strip()
    ident_lower = ident.lower()
    ident_upper = ident.upper()

    customer = db.query(Customer).filter(
        (Customer.email.ilike(ident)) | (Customer.customer_id == ident_upper)
    ).first()
    staff = None
    if not customer:
        staff = (
            db.query(StaffMember)
            .filter(
                (StaffMember.username == ident_lower)
                | (StaffMember.employee_code == ident_upper)
            )
            .first()
        )
        if staff:
            customer = db.query(Customer).filter(Customer.customer_id == staff.customer_id).first()
    else:
        staff = db.query(StaffMember).filter(StaffMember.customer_id == customer.customer_id).first()

    if not customer or customer.customer_id == "CUST105":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials.",
        )

    if not customer.is_active or (staff and staff.status == "inactive"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been deactivated. Please contact your administrator or support.",
        )

    if not verify_password(payload.password, customer.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials.",
        )

    if staff:
        now_dt = _utcnow_naive()
        staff.last_login_at = now_dt
        staff.last_active_at = now_dt
        db.commit()

    token, _, _ = create_access_token(customer)
    return {
        "access_token": token,
        "token_type": "bearer",
        "expires_in_seconds": get_token_expire_minutes() * 60,
        "customer": _serialize_customer_with_access(db, customer),
    }


@router.post("/logout", summary="Revoke current JWT access token")
def logout_customer(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    """Revokes the current JWT token server-side."""
    if credentials and credentials.credentials:
        payload = decode_access_token(credentials.credentials)
        jti = payload.get("jti")
        exp_ts = payload.get("exp")
        if jti and not db.query(RevokedToken).filter(RevokedToken.jti == jti).first():
            exp_dt = datetime.fromtimestamp(exp_ts, tz=timezone.utc).replace(tzinfo=None) if exp_ts else None
            db.add(RevokedToken(jti=jti, revoked_at=_utcnow_naive(), expires_at=exp_dt))
            db.commit()
    return {"success": True, "message": f"Logged out {current_customer.customer_id} successfully."}


@router.get("/me", response_model=CustomerResponse, summary="Get authenticated customer profile")
def get_me(
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    """Returns currently authenticated customer profile without exposing sensitive credentials."""
    return _serialize_customer_with_access(db, current_customer)


@router.patch("/me", response_model=CustomerResponse, summary="Update authenticated customer profile")
def update_me(
    payload: ProfileUpdateRequest,
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    """Updates name/phone for current authenticated customer. Role and customer_id are immutable here."""
    if payload.name is not None:
        clean_name = payload.name.strip()
        if len(clean_name) < 2:
            raise HTTPException(status_code=400, detail="Name must be at least 2 characters.")
        current_customer.name = clean_name
    if payload.phone is not None:
        current_customer.phone = payload.phone

    db.commit()
    db.refresh(current_customer)
    return _serialize_customer_with_access(db, current_customer)


@router.get("/addresses", response_model=List[AddressResponse], summary="List saved delivery addresses")
def list_addresses(
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    return (
        db.query(Address)
        .filter(Address.customer_id == current_customer.customer_id)
        .order_by(Address.is_default.desc(), Address.created_at.desc())
        .all()
    )


@router.post("/addresses", response_model=AddressResponse, status_code=status.HTTP_201_CREATED, summary="Add delivery address")
def create_address(
    payload: AddressCreateRequest,
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    existing_count = db.query(Address).filter(Address.customer_id == current_customer.customer_id).count()
    should_default = payload.is_default or existing_count == 0

    if should_default:
        db.query(Address).filter(Address.customer_id == current_customer.customer_id).update({"is_default": False})

    addr = Address(
        address_id=_generate_address_id(db),
        customer_id=current_customer.customer_id,
        label=payload.label.strip() or "Home",
        full_name=payload.full_name.strip(),
        phone="".join(ch for ch in payload.phone if ch.isdigit())[-10:],
        address_line1=payload.address_line1.strip(),
        address_line2=payload.address_line2.strip() if payload.address_line2 else None,
        city=payload.city.strip(),
        state=payload.state.strip(),
        pincode=payload.pincode.strip(),
        is_default=should_default,
        created_at=_utcnow_naive(),
    )
    db.add(addr)
    db.commit()
    db.refresh(addr)
    return addr


@router.put("/addresses/{address_id}", response_model=AddressResponse, summary="Update saved delivery address")
def update_address(
    address_id: str,
    payload: AddressUpdateRequest,
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    addr = db.query(Address).filter(Address.address_id == address_id.upper()).first()
    if not addr:
        raise HTTPException(status_code=404, detail="Address not found.")
    if addr.customer_id != current_customer.customer_id:
        raise HTTPException(status_code=403, detail="Access denied.")

    if payload.is_default is True:
        db.query(Address).filter(Address.customer_id == current_customer.customer_id).update({"is_default": False})

    for field in ("label", "full_name", "address_line1", "address_line2", "city", "state", "pincode"):
        val = getattr(payload, field)
        if val is not None:
            setattr(addr, field, val.strip() if isinstance(val, str) else val)
    if payload.phone is not None:
        digits = "".join(ch for ch in payload.phone if ch.isdigit())
        if len(digits) < 10:
            raise HTTPException(status_code=400, detail="Phone must contain at least 10 digits.")
        addr.phone = digits[-10:]
    if payload.is_default is not None:
        addr.is_default = payload.is_default

    db.commit()
    db.refresh(addr)
    return addr


@router.delete("/addresses/{address_id}", summary="Delete saved delivery address")
def delete_address(
    address_id: str,
    current_customer: Customer = Depends(require_jwt_customer),
    db: Session = Depends(get_db),
):
    addr = db.query(Address).filter(Address.address_id == address_id.upper()).first()
    if not addr:
        raise HTTPException(status_code=404, detail="Address not found.")
    if addr.customer_id != current_customer.customer_id:
        raise HTTPException(status_code=403, detail="Access denied.")

    was_default = addr.is_default
    db.delete(addr)
    db.commit()

    if was_default:
        replacement = (
            db.query(Address)
            .filter(Address.customer_id == current_customer.customer_id)
            .first()
        )
        if replacement:
            replacement.is_default = True
            db.commit()

    return {"success": True, "message": "Address deleted."}
