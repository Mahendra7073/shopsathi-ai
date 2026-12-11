import uuid
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.core.security import hash_password, require_admin, require_permission
from app.models import (
    Customer,
    Department,
    Permission,
    Role,
    RolePermission,
    StaffMember,
    StaffPermissionOverride,
)
from app.services.rbac_service import (
    ALL_PERMISSION_CODES,
    PERMISSION_CATALOG,
    ensure_rbac_seed,
    log_security_event,
    resolve_staff_access,
)

_PERMISSION_MODULE_MAP = {p["permission_code"]: p["module"] for p in PERMISSION_CATALOG}


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


router = APIRouter(prefix="/admin/rbac", tags=["Admin RBAC & Staff"], dependencies=[Depends(require_admin)])


class RoleCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=60)
    description: Optional[str] = Field("", max_length=300)
    permissions: List[str] = Field(default_factory=list)


class RolePermissionsUpdateRequest(BaseModel):
    permissions: List[str] = Field(default_factory=list)


class StaffCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    phone: str = Field(..., min_length=10, max_length=15)
    password: str = Field(..., min_length=6, max_length=72)
    role_id: str
    department_id: Optional[str] = None
    username: Optional[str] = Field(None, min_length=3, max_length=60)
    position: Optional[str] = Field(None, max_length=80)
    job_title: Optional[str] = Field("Operations Staff", max_length=80)
    notes: Optional[str] = Field(None, max_length=400)


class StaffUpdateRequest(BaseModel):
    role_id: Optional[str] = None
    department_id: Optional[str] = None
    username: Optional[str] = Field(None, min_length=3, max_length=60)
    position: Optional[str] = Field(None, max_length=80)
    job_title: Optional[str] = Field(None, max_length=80)
    status: Optional[str] = None
    is_active: Optional[bool] = None
    notes: Optional[str] = Field(None, max_length=400)


class StaffOverridesRequest(BaseModel):
    allow: List[str] = Field(default_factory=list)
    deny: List[str] = Field(default_factory=list)


def _serialize_staff(db: Session, st: StaffMember) -> dict:
    cust = st.customer
    access = resolve_staff_access(db, cust, staff_obj=st)
    allowed_modules = sorted(
        {_PERMISSION_MODULE_MAP[c] for c in access["permissions"] if c in _PERMISSION_MODULE_MAP}
    )
    return {
        "staff_id": st.staff_id,
        "customer_id": st.customer_id,
        "employee_code": st.employee_code,
        "employee_id": st.employee_code,
        "username": st.username,
        "position": st.position or (st.role.name if st.role else st.job_title),
        "name": cust.name if cust else "Unknown",
        "email": cust.email if cust else "",
        "phone": cust.phone if cust else "",
        "account_role": cust.role if cust else "staff",
        "account_active": bool(cust.is_active) if cust else False,
        "role_id": st.role_id,
        "role_name": st.role.name if st.role else "",
        "role_slug": st.role.slug if st.role else "",
        "department_id": st.department_id,
        "department_name": st.department.name if st.department else None,
        "job_title": st.job_title,
        "status": st.status,
        "joined_at": st.joined_at,
        "last_active_at": st.last_active_at,
        "last_login_at": st.last_login_at,
        "notes": st.notes,
        "overrides": [
            {"permission_code": ov.permission_code, "effect": ov.effect}
            for ov in (st.permission_overrides or [])
        ],
        "effective_permissions": access["permissions"],
        "allowed_modules": allowed_modules,
    }


@router.get("/me", summary="Current authenticated staff role & effective permissions")
def get_my_rbac_profile(
    current_admin: Customer = Depends(require_admin),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    access = resolve_staff_access(db, current_admin)
    return {
        "customer_id": current_admin.customer_id,
        "name": current_admin.name,
        "email": current_admin.email,
        **access,
    }


@router.get("/permissions", summary="List all granular RBAC permissions")
def list_permissions(
    _actor: Customer = Depends(require_permission("staff.view")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    rows = db.query(Permission).order_by(Permission.module.asc(), Permission.permission_code.asc()).all()
    return [
        {
            "permission_code": p.permission_code,
            "module": p.module,
            "label": p.label,
            "description": p.description,
        }
        for p in rows
    ]


@router.get("/roles", summary="List all enterprise roles and assigned permissions")
def list_roles(
    _actor: Customer = Depends(require_permission("staff.view")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    roles = db.query(Role).options(joinedload(Role.permissions), joinedload(Role.staff_members)).order_by(Role.name.asc()).all()
    return [
        {
            "role_id": r.role_id,
            "name": r.name,
            "slug": r.slug,
            "description": r.description,
            "is_system": bool(r.is_system),
            "permissions": sorted([rp.permission_code for rp in r.permissions]),
            "staff_count": len(r.staff_members or []),
            "created_at": r.created_at,
        }
        for r in roles
    ]


@router.post("/roles", status_code=status.HTTP_201_CREATED, summary="Create custom RBAC role")
def create_role(
    payload: RoleCreateRequest,
    request: Request,
    current_admin: Customer = Depends(require_permission("roles.manage")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    clean_name = payload.name.strip()
    slug = "_".join(clean_name.lower().split())
    if db.query(Role).filter((Role.name.ilike(clean_name)) | (Role.slug == slug)).first():
        raise HTTPException(status_code=409, detail=f"Role '{clean_name}' already exists.")

    valid_codes = set(ALL_PERMISSION_CODES)
    unknown = [c for c in payload.permissions if c not in valid_codes]
    if unknown:
        raise HTTPException(status_code=400, detail=f"Invalid permission code(s): {', '.join(unknown)}")

    role_id = f"role_custom_{uuid.uuid4().hex[:6]}"
    role_obj = Role(
        role_id=role_id,
        name=clean_name,
        slug=slug,
        description=(payload.description or "").strip(),
        is_system=False,
        created_at=_utcnow_naive(),
    )
    db.add(role_obj)
    db.flush()
    for code in sorted(set(payload.permissions)):
        db.add(RolePermission(role_id=role_id, permission_code=code))

    log_security_event(
        db,
        current_admin,
        "role_created",
        "RBAC",
        "Role",
        role_id,
        {"name": clean_name, "permission_count": len(set(payload.permissions))},
        request.client.host if request.client else None,
    )
    db.commit()
    return {
        "role_id": role_obj.role_id,
        "name": role_obj.name,
        "slug": role_obj.slug,
        "description": role_obj.description,
        "is_system": False,
        "permissions": sorted(set(payload.permissions)),
        "staff_count": 0,
    }


@router.put("/roles/{role_id}/permissions", summary="Assign permissions to an enterprise role")
def update_role_permissions(
    role_id: str,
    payload: RolePermissionsUpdateRequest,
    request: Request,
    current_admin: Customer = Depends(require_permission("roles.manage")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    role_obj = db.query(Role).filter(Role.role_id == role_id.strip()).first()
    if not role_obj:
        raise HTTPException(status_code=404, detail=f"Role {role_id} not found.")

    actor_access = resolve_staff_access(db, current_admin)
    if role_obj.role_id == "role_super_admin":
        raise HTTPException(status_code=400, detail="Super Admin always retains all platform permissions.")
    if actor_access["role_id"] == role_obj.role_id and not actor_access["is_super_admin"]:
        raise HTTPException(status_code=403, detail="You cannot modify permissions of your own assigned role.")

    valid_codes = set(ALL_PERMISSION_CODES)
    clean_perms = sorted({c.strip() for c in payload.permissions if c.strip()})
    unknown = [c for c in clean_perms if c not in valid_codes]
    if unknown:
        raise HTTPException(status_code=400, detail=f"Unknown permission code(s): {', '.join(unknown)}")

    db.query(RolePermission).filter(RolePermission.role_id == role_obj.role_id).delete()
    for code in clean_perms:
        db.add(RolePermission(role_id=role_obj.role_id, permission_code=code))

    log_security_event(
        db,
        current_admin,
        "role_permissions_updated",
        "RBAC",
        "Role",
        role_obj.role_id,
        {"permissions_count": len(clean_perms)},
        request.client.host if request.client else None,
    )
    db.commit()
    return {"success": True, "role_id": role_obj.role_id, "permissions": clean_perms}


@router.get("/staff", summary="List all staff members with role, department & effective permissions")
def list_staff(
    _actor: Customer = Depends(require_permission("staff.view")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    rows = (
        db.query(StaffMember)
        .options(
            joinedload(StaffMember.customer),
            joinedload(StaffMember.role).joinedload(Role.permissions),
            joinedload(StaffMember.department),
            joinedload(StaffMember.permission_overrides),
        )
        .order_by(StaffMember.employee_code.asc())
        .all()
    )
    return [_serialize_staff(db, row) for row in rows]


@router.post("/staff", status_code=status.HTTP_201_CREATED, summary="Create a new staff member with RBAC role")
def create_staff_member(
    payload: StaffCreateRequest,
    request: Request,
    current_admin: Customer = Depends(require_permission("staff.manage")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    email = payload.email.strip().lower()
    if "@" not in email or "." not in email.split("@")[-1]:
        raise HTTPException(status_code=400, detail="Valid staff email is required.")

    if db.query(Customer).filter(Customer.email.ilike(email)).first():
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    role_obj = db.query(Role).filter(Role.role_id == payload.role_id.strip()).first()
    if not role_obj:
        raise HTTPException(status_code=404, detail=f"Role {payload.role_id} not found.")

    actor_access = resolve_staff_access(db, current_admin)
    if role_obj.slug == "super_admin" and not actor_access["is_super_admin"]:
        raise HTTPException(status_code=403, detail="Only a Super Admin can assign the Super Admin role.")

    dept_id = payload.department_id.strip() if payload.department_id else None
    if dept_id and not db.query(Department).filter(Department.department_id == dept_id).first():
        raise HTTPException(status_code=404, detail=f"Department {dept_id} not found.")

    digits = "".join(ch for ch in payload.phone if ch.isdigit())
    if len(digits) < 10:
        raise HTTPException(status_code=400, detail="Phone must contain at least 10 digits.")

    cust_id = f"STF{uuid.uuid4().hex[:6].upper()}"
    staff_id = f"STF_{cust_id}"
    emp_code = f"EMP{db.query(StaffMember).count() + 101}"
    while db.query(StaffMember).filter(StaffMember.employee_code == emp_code).first():
        emp_code = f"EMP{uuid.uuid4().hex[:4].upper()}"

    clean_username = payload.username.strip().lower() if payload.username else email.split("@")[0].lower()
    clean_username = "".join(ch for ch in clean_username if ch.isalnum() or ch in ("_", ".", "-"))[:40]
    if not clean_username:
        clean_username = emp_code.lower()
    if payload.username and db.query(StaffMember).filter(StaffMember.username == clean_username).first():
        raise HTTPException(status_code=409, detail=f"Username '{clean_username}' is already taken.")
    while db.query(StaffMember).filter(StaffMember.username == clean_username).first():
        clean_username = f"{clean_username[:28]}_{uuid.uuid4().hex[:4]}"

    account_role = "admin" if role_obj.slug == "super_admin" else "staff"
    customer = Customer(
        customer_id=cust_id,
        name=payload.name.strip(),
        email=email,
        phone=digits[-10:],
        password_hash=hash_password(payload.password),
        role=account_role,
        is_active=True,
        created_at=_utcnow_naive(),
    )
    db.add(customer)
    db.flush()

    staff = StaffMember(
        staff_id=staff_id,
        customer_id=cust_id,
        role_id=role_obj.role_id,
        department_id=dept_id,
        employee_code=emp_code,
        username=clean_username,
        position=(payload.position or role_obj.name).strip(),
        job_title=(payload.job_title or role_obj.name).strip(),
        status="active",
        joined_at=_utcnow_naive(),
        notes=payload.notes,
    )
    db.add(staff)

    log_security_event(
        db,
        current_admin,
        "staff_created",
        "Staff",
        "StaffMember",
        staff_id,
        {"email": email, "role_id": role_obj.role_id, "employee_code": emp_code},
        request.client.host if request.client else None,
    )
    db.commit()
    db.refresh(staff)
    return _serialize_staff(db, staff)


@router.patch("/staff/{staff_id}", summary="Update staff role, department, status, or active state")
def update_staff_member(
    staff_id: str,
    payload: StaffUpdateRequest,
    request: Request,
    current_admin: Customer = Depends(require_permission("staff.manage")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    staff = db.query(StaffMember).filter(StaffMember.staff_id == staff_id.strip()).first()
    if not staff:
        raise HTTPException(status_code=404, detail=f"Staff member {staff_id} not found.")

    actor_access = resolve_staff_access(db, current_admin)
    is_self = staff.customer_id == current_admin.customer_id
    target_is_super = bool(staff.role and staff.role.slug == "super_admin")

    if target_is_super and not actor_access["is_super_admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only a Super Admin can modify or deactivate a Super Admin account.",
        )
    if is_self and payload.role_id and payload.role_id.strip() != staff.role_id:
        raise HTTPException(status_code=403, detail="Self-privilege escalation blocked: you cannot change your own role.")
    if is_self and (payload.is_active is False or (payload.status and payload.status.strip().lower() == "inactive")):
        raise HTTPException(status_code=400, detail="You cannot deactivate your own active staff account.")

    if payload.role_id is not None:
        new_role = db.query(Role).filter(Role.role_id == payload.role_id.strip()).first()
        if not new_role:
            raise HTTPException(status_code=404, detail=f"Role {payload.role_id} not found.")
        if new_role.slug == "super_admin" and not actor_access["is_super_admin"]:
            raise HTTPException(status_code=403, detail="Only a Super Admin can assign the Super Admin role.")
        # Protect last active Super Admin
        if staff.role and staff.role.slug == "super_admin" and new_role.slug != "super_admin":
            other_super = (
                db.query(StaffMember)
                .join(Role, StaffMember.role_id == Role.role_id)
                .join(Customer, StaffMember.customer_id == Customer.customer_id)
                .filter(
                    Role.slug == "super_admin",
                    StaffMember.staff_id != staff.staff_id,
                    StaffMember.status == "active",
                    Customer.is_active == True,
                )
                .count()
            )
            if other_super == 0:
                raise HTTPException(status_code=400, detail="Cannot downgrade the last active Super Admin.")
        staff.role_id = new_role.role_id
        if staff.customer:
            staff.customer.role = "admin" if new_role.slug == "super_admin" else "staff"

    if payload.department_id is not None:
        if payload.department_id.strip() == "":
            staff.department_id = None
        else:
            if not db.query(Department).filter(Department.department_id == payload.department_id.strip()).first():
                raise HTTPException(status_code=404, detail=f"Department {payload.department_id} not found.")
            staff.department_id = payload.department_id.strip()

    if payload.username is not None:
        clean_u = payload.username.strip().lower()
        conflict = db.query(StaffMember).filter(StaffMember.username == clean_u, StaffMember.staff_id != staff.staff_id).first()
        if conflict:
            raise HTTPException(status_code=409, detail=f"Username '{clean_u}' is already in use.")
        staff.username = clean_u
    if payload.position is not None:
        staff.position = payload.position.strip()
    if payload.job_title is not None:
        staff.job_title = payload.job_title.strip()
    if payload.notes is not None:
        staff.notes = payload.notes
    if payload.status is not None:
        clean_st = payload.status.strip().lower()
        if clean_st not in ("active", "inactive", "on_leave"):
            raise HTTPException(status_code=400, detail="Status must be 'active', 'inactive', or 'on_leave'.")
        staff.status = clean_st
        if staff.customer:
            staff.customer.is_active = clean_st != "inactive"
    if payload.is_active is not None and staff.customer:
        staff.customer.is_active = bool(payload.is_active)
        staff.status = "active" if payload.is_active else "inactive"

    log_security_event(
        db,
        current_admin,
        "staff_updated",
        "Staff",
        "StaffMember",
        staff.staff_id,
        {"role_id": staff.role_id, "status": staff.status},
        request.client.host if request.client else None,
    )
    db.commit()
    db.refresh(staff)
    return _serialize_staff(db, staff)


@router.patch("/staff/{staff_id}/overrides", summary="Configure per-staff permission allow/deny overrides")
def set_staff_overrides(
    staff_id: str,
    payload: StaffOverridesRequest,
    request: Request,
    current_admin: Customer = Depends(require_permission("roles.manage")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    staff = db.query(StaffMember).filter(StaffMember.staff_id == staff_id.strip()).first()
    if not staff:
        raise HTTPException(status_code=404, detail=f"Staff member {staff_id} not found.")
    if staff.customer_id == current_admin.customer_id:
        raise HTTPException(status_code=403, detail="Self-privilege modification is blocked.")
    actor_access = resolve_staff_access(db, current_admin)
    if staff.role and staff.role.slug == "super_admin" and not actor_access["is_super_admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only a Super Admin can modify permission overrides for a Super Admin account.",
        )

    valid_codes = set(ALL_PERMISSION_CODES)
    allow_set = {c.strip() for c in payload.allow if c.strip()}
    deny_set = {c.strip() for c in payload.deny if c.strip()}
    unknown = [c for c in (allow_set | deny_set) if c not in valid_codes]
    if unknown:
        raise HTTPException(status_code=400, detail=f"Unknown permission code(s): {', '.join(unknown)}")
    if allow_set & deny_set:
        raise HTTPException(status_code=400, detail="A permission cannot be in both allow and deny lists.")

    db.query(StaffPermissionOverride).filter(StaffPermissionOverride.staff_id == staff.staff_id).delete()
    for code in sorted(allow_set):
        db.add(StaffPermissionOverride(staff_id=staff.staff_id, permission_code=code, effect="allow"))
    for code in sorted(deny_set):
        db.add(StaffPermissionOverride(staff_id=staff.staff_id, permission_code=code, effect="deny"))

    log_security_event(
        db,
        current_admin,
        "staff_permission_overrides_updated",
        "RBAC",
        "StaffMember",
        staff.staff_id,
        {"allow": sorted(allow_set), "deny": sorted(deny_set)},
        request.client.host if request.client else None,
    )
    db.commit()
    db.refresh(staff)
    return _serialize_staff(db, staff)
