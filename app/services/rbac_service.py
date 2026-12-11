import json
import uuid
from datetime import datetime, timezone
from typing import Dict, List, Optional, Set
from sqlalchemy.orm import Session

from app.models import (
    Customer,
    Department,
    Permission,
    Role,
    RolePermission,
    SecurityAuditLog,
    StaffMember,
)


def utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


# 30 Granular Permissions across every Enterprise Admin module
PERMISSION_CATALOG: List[Dict[str, str]] = [
    {"permission_code": "dashboard.view", "module": "Dashboard", "label": "View Overview", "description": "Access executive KPI summary cards and live overview"},
    {"permission_code": "analytics.view", "module": "Analytics", "label": "View Analytics & Charts", "description": "Access interactive charts, trends, and category metrics"},
    {"permission_code": "products.view", "module": "Products", "label": "View Catalog", "description": "Browse all products including inactive SKUs"},
    {"permission_code": "products.create", "module": "Products", "label": "Create Products", "description": "Add new products to the catalog"},
    {"permission_code": "products.edit", "module": "Products", "label": "Edit Products", "description": "Modify pricing, descriptions, and product metadata"},
    {"permission_code": "products.delete", "module": "Products", "label": "Deactivate/Delete Products", "description": "Deactivate or permanently delete unlinked products"},
    {"permission_code": "inventory.view", "module": "Inventory", "label": "View Inventory & Suppliers", "description": "View stock levels, suppliers, purchase orders, and ledger"},
    {"permission_code": "inventory.adjust", "module": "Inventory", "label": "Adjust Stock & Purchase Orders", "description": "Adjust stock counts, manage suppliers, and receive POs"},
    {"permission_code": "orders.view", "module": "Orders", "label": "View Orders & Invoices", "description": "Inspect orders, items, tracking, and printable invoices"},
    {"permission_code": "orders.edit", "module": "Orders", "label": "Update Order Status & Notes", "description": "Advance fulfillment status, tracking, and internal notes"},
    {"permission_code": "orders.cancel", "module": "Orders", "label": "Cancel Orders", "description": "Cancel eligible orders and trigger stock restoration"},
    {"permission_code": "orders.refund", "module": "Orders", "label": "Approve Refunds & Collect COD", "description": "Mark COD payments collected and process refund workflows"},
    {"permission_code": "customers.view", "module": "Customers", "label": "View Customer CRM", "description": "View customer profiles, spend history, and segments"},
    {"permission_code": "customers.edit", "module": "Customers", "label": "Toggle Customer Status", "description": "Activate or deactivate customer accounts"},
    {"permission_code": "customers.export", "module": "Customers", "label": "Export Customer Data", "description": "Export customer CRM records to CSV"},
    {"permission_code": "returns.manage", "module": "Returns", "label": "Manage Returns & Refunds", "description": "Approve, reject, or complete returns and refunds"},
    {"permission_code": "support.view", "module": "Support", "label": "View Support Queue", "description": "Inspect customer support tickets and escalation queue"},
    {"permission_code": "support.manage", "module": "Support", "label": "Manage Support & WhatsApp", "description": "Assign/resolve tickets and manage WhatsApp operations"},
    {"permission_code": "finance.view", "module": "Finance", "label": "View Financial Ledger", "description": "View COD collections, demo isolation, expenses, and PnL"},
    {"permission_code": "finance.manage", "module": "Finance", "label": "Record Expenses", "description": "Add and categorize operational expense entries"},
    {"permission_code": "staff.view", "module": "Staff", "label": "View Staff Directory", "description": "View internal staff directory and active status"},
    {"permission_code": "staff.manage", "module": "Staff", "label": "Manage Staff Accounts", "description": "Create, update, and activate/deactivate staff accounts"},
    {"permission_code": "roles.manage", "module": "RBAC", "label": "Manage Roles & Permissions", "description": "Configure role permissions and per-user permission overrides"},
    {"permission_code": "hr.view", "module": "HRMS", "label": "View HRMS & Attendance", "description": "View departments, employee profiles, attendance, and leaves"},
    {"permission_code": "hr.manage", "module": "HRMS", "label": "Manage Attendance & Leaves", "description": "Mark attendance, create departments, and approve/reject leaves"},
    {"permission_code": "ai_ops.view", "module": "AI Ops", "label": "View AI Operations", "description": "View Gemini health, recommendations, and AI conversation telemetry"},
    {"permission_code": "ai_ops.manage", "module": "AI Ops", "label": "Run AI Operations & Prompts", "description": "Trigger Gemini executive summaries and AI diagnostics"},
    {"permission_code": "notifications.manage", "module": "Notifications", "label": "Manage Notifications & Approvals", "description": "Manage internal alerts and approve/reject pending requests"},
    {"permission_code": "reports.export", "module": "Reports", "label": "Export Reports & Invoices", "description": "Download CSV/print reports across orders, finance, inventory"},
    {"permission_code": "audit_logs.view", "module": "Security", "label": "View Security Audit Logs", "description": "Inspect centralized security audit logs and API observability"},
    {"permission_code": "settings.manage", "module": "Settings", "label": "Manage Platform Settings", "description": "View runtime security configuration and platform controls"},
]

ALL_PERMISSION_CODES: List[str] = [p["permission_code"] for p in PERMISSION_CATALOG]

# 15 Exact Business Roles (reusing existing role_ids cleanly to preserve staff links)
ROLE_DEFINITIONS: List[Dict[str, object]] = [
    {
        "role_id": "role_super_admin",
        "name": "Super Admin",
        "slug": "super_admin",
        "description": "Unrestricted access across all platform, security, finance, RBAC, and HRMS controls.",
        "permissions": ALL_PERMISSION_CODES,
    },
    {
        "role_id": "role_admin",
        "name": "Admin",
        "slug": "admin",
        "description": "Senior operations administrator without Super Admin role-governance or system security overrides.",
        "permissions": [
            "dashboard.view", "analytics.view", "products.view", "products.create", "products.edit", "products.delete",
            "inventory.view", "inventory.adjust", "orders.view", "orders.edit", "orders.cancel", "orders.refund",
            "customers.view", "customers.edit", "customers.export", "returns.manage", "support.view", "support.manage",
            "finance.view", "finance.manage", "staff.view", "staff.manage", "hr.view", "hr.manage",
            "ai_ops.view", "ai_ops.manage", "notifications.manage", "reports.export", "audit_logs.view",
        ],
    },
    {
        "role_id": "role_store_manager",
        "name": "General Manager",
        "slug": "general_manager",
        "description": "End-to-end store operations oversight without RBAC or platform security settings access.",
        "permissions": [
            "dashboard.view", "analytics.view", "products.view", "products.create", "products.edit",
            "inventory.view", "inventory.adjust", "orders.view", "orders.edit", "orders.cancel", "orders.refund",
            "customers.view", "customers.edit", "returns.manage", "support.view", "support.manage",
            "finance.view", "staff.view", "hr.view", "ai_ops.view", "ai_ops.manage",
            "notifications.manage", "reports.export",
        ],
    },
    {
        "role_id": "role_order_manager",
        "name": "Sales Manager",
        "slug": "sales_manager",
        "description": "Leads order fulfillment, cancellations, COD collections, returns, and sales exports.",
        "permissions": [
            "dashboard.view", "analytics.view", "products.view", "orders.view", "orders.edit",
            "orders.cancel", "orders.refund", "customers.view", "returns.manage", "reports.export", "notifications.manage",
        ],
    },
    {
        "role_id": "role_sales_executive",
        "name": "Sales Executive",
        "slug": "sales_executive",
        "description": "Handles order updates and customer order lookups without refund approval or security access.",
        "permissions": ["dashboard.view", "products.view", "orders.view", "orders.edit", "customers.view"],
    },
    {
        "role_id": "role_inventory_manager",
        "name": "Inventory Manager",
        "slug": "inventory_manager",
        "description": "Manages catalog SKUs, low-stock alerts, suppliers, purchase orders, and stock ledger.",
        "permissions": [
            "dashboard.view", "analytics.view", "products.view", "products.create", "products.edit",
            "inventory.view", "inventory.adjust", "reports.export", "notifications.manage",
        ],
    },
    {
        "role_id": "role_warehouse_associate",
        "name": "Inventory Executive",
        "slug": "inventory_executive",
        "description": "Handles stock counts, incoming PO receiving, and order packing without SKU deletion or finance access.",
        "permissions": ["dashboard.view", "products.view", "inventory.view", "inventory.adjust", "orders.view"],
    },
    {
        "role_id": "role_support_lead",
        "name": "Customer Support Manager",
        "slug": "customer_support_manager",
        "description": "Supervises escalated tickets, WhatsApp support queue, returns, and support staff.",
        "permissions": [
            "dashboard.view", "orders.view", "customers.view", "returns.manage",
            "support.view", "support.manage", "ai_ops.view", "notifications.manage", "staff.view",
        ],
    },
    {
        "role_id": "role_support_agent",
        "name": "Customer Support Agent",
        "slug": "customer_support_agent",
        "description": "Frontline support agent handling tickets and inspecting orders without refund/return approval.",
        "permissions": ["dashboard.view", "orders.view", "customers.view", "support.view", "support.manage", "ai_ops.view"],
    },
    {
        "role_id": "role_finance_manager",
        "name": "Finance Manager",
        "slug": "finance_manager",
        "description": "Controls COD settlements, refund approvals, operational expenses, and financial exports.",
        "permissions": [
            "dashboard.view", "analytics.view", "orders.view", "orders.refund",
            "returns.manage", "finance.view", "finance.manage", "reports.export", "notifications.manage",
        ],
    },
    {
        "role_id": "role_finance_executive",
        "name": "Finance Executive",
        "slug": "finance_executive",
        "description": "Read-only financial reporting and COD reconciliation without expense creation or refund approval.",
        "permissions": ["dashboard.view", "analytics.view", "orders.view", "finance.view"],
    },
    {
        "role_id": "role_hr_manager",
        "name": "HR Manager",
        "slug": "hr_manager",
        "description": "Manages staff directory, departments, daily attendance, and leave approvals without finance access.",
        "permissions": ["dashboard.view", "staff.view", "staff.manage", "hr.view", "hr.manage", "notifications.manage", "reports.export"],
    },
    {
        "role_id": "role_hr_executive",
        "name": "HR Executive",
        "slug": "hr_executive",
        "description": "Handles daily attendance and leave workflows without staff role management or finance access.",
        "permissions": ["dashboard.view", "staff.view", "hr.view", "hr.manage"],
    },
    {
        "role_id": "role_marketing_manager",
        "name": "Marketing Manager",
        "slug": "marketing_manager",
        "description": "Analyzes customer segments, trending products, AI merchandising insights, and exports.",
        "permissions": ["dashboard.view", "analytics.view", "products.view", "customers.view", "ai_ops.view", "ai_ops.manage", "reports.export"],
    },
    {
        "role_id": "role_analyst",
        "name": "Business Analyst / Auditor",
        "slug": "business_analyst_auditor",
        "description": "Read-only BI analytics and compliance audit log inspection across store operations.",
        "permissions": [
            "dashboard.view", "analytics.view", "products.view", "orders.view",
            "customers.view", "finance.view", "ai_ops.view", "audit_logs.view", "reports.export",
        ],
    },
]

DEPRECATED_UNASSIGNED_ROLE_IDS = (
    "role_vendor_coordinator",
    "role_security_auditor",
    "role_merchandiser",
    "role_viewer",
)

DEFAULT_DEPARTMENTS: List[Dict[str, str]] = [
    {"department_id": "DEPT_OPS", "name": "Operations & Fulfillment", "code": "OPS", "description": "Order fulfillment, dispatch & SLA monitoring"},
    {"department_id": "DEPT_SUP", "name": "Customer Support & AI", "code": "SUP", "description": "Tier-2 escalations, AI ops & omnichannel support"},
    {"department_id": "DEPT_INV", "name": "Inventory & Procurement", "code": "INV", "description": "Catalog supply, stock control & purchase orders"},
    {"department_id": "DEPT_FIN", "name": "Finance & Accounts", "code": "FIN", "description": "COD settlements, refunds & operational expenses"},
    {"department_id": "DEPT_HR", "name": "People & HR", "code": "HR", "description": "Staff directory, attendance & leave workflows"},
    {"department_id": "DEPT_TECH", "name": "Platform & Security", "code": "TECH", "description": "RBAC governance, security audits & engineering"},
]


def ensure_rbac_seed(db: Session) -> None:
    """
    Idempotently seeds Permissions (31), Roles (15), RolePermission mappings,
    default Departments, and ensures existing `role == 'admin'` users have a
    linked Super Admin StaffMember record. Safe on populated production DBs.
    """
    existing_perms = {p.permission_code for p in db.query(Permission).all()}
    for item in PERMISSION_CATALOG:
        if item["permission_code"] not in existing_perms:
            db.add(Permission(**item))
    db.flush()

    existing_roles = {r.role_id: r for r in db.query(Role).all()}
    legacy_slug_renames = {
        "store_manager",
        "order_manager",
        "support_lead",
        "support_agent",
        "warehouse_associate",
        "analyst",
    }

    # Safely retire unreferenced legacy placeholder role IDs if no staff member uses them
    for dep_id in DEPRECATED_UNASSIGNED_ROLE_IDS:
        dep_role = existing_roles.get(dep_id)
        if dep_role:
            ref_count = db.query(StaffMember).filter(StaffMember.role_id == dep_id).count()
            if ref_count == 0:
                db.query(RolePermission).filter(RolePermission.role_id == dep_id).delete()
                db.delete(dep_role)
                existing_roles.pop(dep_id, None)
    db.flush()

    for rdef in ROLE_DEFINITIONS:
        role_obj = existing_roles.get(rdef["role_id"])
        renamed_from_legacy = False
        if not role_obj:
            role_obj = Role(
                role_id=rdef["role_id"],
                name=rdef["name"],
                slug=rdef["slug"],
                description=rdef["description"],
                is_system=True,
                created_at=utcnow_naive(),
            )
            db.add(role_obj)
            db.flush()
        elif role_obj.slug in legacy_slug_renames and role_obj.slug != rdef["slug"]:
            role_obj.name = rdef["name"]
            role_obj.slug = rdef["slug"]
            role_obj.description = rdef["description"]
            renamed_from_legacy = True

        existing_rp = {
            rp.permission_code
            for rp in db.query(RolePermission).filter(RolePermission.role_id == role_obj.role_id).all()
        }
        # Only initialize missing role permissions for fresh roles or one-time legacy slug alignment
        if not existing_rp or renamed_from_legacy:
            if renamed_from_legacy:
                db.query(RolePermission).filter(RolePermission.role_id == role_obj.role_id).delete()
            for code in rdef["permissions"]:
                db.add(RolePermission(role_id=role_obj.role_id, permission_code=code))
        elif role_obj.role_id == "role_super_admin":
            # Always keep Super Admin complete when catalog grows
            for code in ALL_PERMISSION_CODES:
                if code not in existing_rp:
                    db.add(RolePermission(role_id=role_obj.role_id, permission_code=code))
    db.flush()

    existing_depts = {d.department_id for d in db.query(Department).all()}
    for dept in DEFAULT_DEPARTMENTS:
        if dept["department_id"] not in existing_depts:
            db.add(Department(**dept, created_at=utcnow_naive()))
    db.flush()

    # Link any active role=='admin' user (e.g. CUST102) to StaffMember if missing
    admin_customers = db.query(Customer).filter(Customer.role == "admin").all()
    for idx, cust in enumerate(admin_customers, start=1):
        existing_staff = db.query(StaffMember).filter(StaffMember.customer_id == cust.customer_id).first()
        if not existing_staff:
            code = "EMP001" if cust.customer_id == "CUST102" else f"EMP{cust.customer_id[-3:]}_{idx}"
            if db.query(StaffMember).filter(StaffMember.employee_code == code).first():
                code = f"EMP{uuid.uuid4().hex[:5].upper()}"
            db.add(
                StaffMember(
                    staff_id=f"STF_{cust.customer_id}",
                    customer_id=cust.customer_id,
                    role_id="role_super_admin",
                    department_id="DEPT_TECH",
                    employee_code=code,
                    job_title="Platform Super Admin",
                    status="active" if cust.is_active else "inactive",
                    joined_at=cust.created_at or utcnow_naive(),
                )
            )
    db.commit()


def resolve_staff_access(
    db: Session,
    customer: Optional[Customer],
    staff_obj: Optional[StaffMember] = None,
) -> Dict[str, object]:
    """Resolve effective RBAC permissions from DB Role + StaffPermissionOverride."""
    if not customer or not customer.is_active:
        return {
            "has_admin_access": False,
            "is_super_admin": False,
            "staff_id": None,
            "role_id": None,
            "role_slug": None,
            "role_name": None,
            "permissions": [],
        }

    role_raw = (customer.role or "customer").strip().lower()
    staff = staff_obj if staff_obj is not None else db.query(StaffMember).filter(StaffMember.customer_id == customer.customer_id).first()

    # Legacy/bootstrap super admin account always keeps full access while active
    if role_raw == "admin":
        return {
            "has_admin_access": True,
            "is_super_admin": True,
            "staff_id": staff.staff_id if staff else None,
            "role_id": staff.role_id if staff else "role_super_admin",
            "role_slug": staff.role.slug if staff and staff.role else "super_admin",
            "role_name": staff.role.name if staff and staff.role else "Super Admin",
            "permissions": list(ALL_PERMISSION_CODES),
        }

    # Staff accounts (Customer.role != 'customer' OR active StaffMember)
    if not staff or staff.status == "inactive" or role_raw == "customer":
        return {
            "has_admin_access": False,
            "is_super_admin": False,
            "staff_id": None,
            "role_id": None,
            "role_slug": None,
            "role_name": None,
            "permissions": [],
        }

    role_obj = staff.role
    if not role_obj:
        return {
            "has_admin_access": False,
            "is_super_admin": False,
            "staff_id": staff.staff_id,
            "role_id": None,
            "role_slug": None,
            "role_name": None,
            "permissions": [],
        }

    perm_set: Set[str] = {rp.permission_code for rp in role_obj.permissions}
    for ov in staff.permission_overrides:
        if ov.effect == "allow":
            perm_set.add(ov.permission_code)
        elif ov.effect == "deny":
            perm_set.discard(ov.permission_code)

    is_super = role_obj.slug == "super_admin"
    ordered_perms = [code for code in ALL_PERMISSION_CODES if code in perm_set]
    return {
        "has_admin_access": len(ordered_perms) > 0,
        "is_super_admin": is_super,
        "staff_id": staff.staff_id,
        "role_id": role_obj.role_id,
        "role_slug": role_obj.slug,
        "role_name": role_obj.name,
        "permissions": ordered_perms,
    }


def log_security_event(
    db: Session,
    actor: Optional[Customer],
    action: str,
    module: str,
    target_type: Optional[str] = None,
    target_id: Optional[str] = None,
    detail: Optional[object] = None,
    ip_address: Optional[str] = None,
) -> None:
    """Append an immutable entry to SecurityAuditLog."""
    detail_str = detail if isinstance(detail, str) else (json.dumps(detail, default=str) if detail is not None else None)
    db.add(
        SecurityAuditLog(
            actor_customer_id=actor.customer_id if actor else None,
            actor_email=actor.email if actor else None,
            actor_role=actor.role if actor else None,
            action=action,
            module=module,
            target_type=target_type,
            target_id=target_id,
            detail=detail_str,
            ip_address=ip_address,
            created_at=utcnow_naive(),
        )
    )
