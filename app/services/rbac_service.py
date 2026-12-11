import json
import uuid
from datetime import datetime, timezone
from typing import Dict, List, Optional, Set
from sqlalchemy.orm import Session

from app.core.security import hash_password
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

# 15 Predefined DEMO Employee Identities (strictly fixed demo credentials; passwords hashed at seed time)
DEMO_EMPLOYEE_IDENTITIES: List[Dict[str, str]] = [
    {
        "employee_id": "SA101",
        "customer_id": "CUST_SA101",
        "staff_id": "STF_SA101",
        "name": "Aarav Mehta",
        "username": "superadmin101",
        "email": "superadmin101@employees.shopsathi.ai",
        "phone": "9900000101",
        "position": "Super Admin",
        "job_title": "Super Admin",
        "role_id": "role_super_admin",
        "department_id": "DEPT_TECH",
        "customer_role": "admin",
        "demo_password": "SuperAdmin@SA101",
    },
    {
        "employee_id": "ADM102",
        "customer_id": "CUST_ADM102",
        "staff_id": "STF_ADM102",
        "name": "Neha Kapoor",
        "username": "admin102",
        "email": "admin102@employees.shopsathi.ai",
        "phone": "9900000102",
        "position": "Admin",
        "job_title": "Operations Admin",
        "role_id": "role_admin",
        "department_id": "DEPT_OPS",
        "customer_role": "staff",
        "demo_password": "Admin@ADM102",
    },
    {
        "employee_id": "GM103",
        "customer_id": "CUST_GM103",
        "staff_id": "STF_GM103",
        "name": "Rohan Malhotra",
        "username": "generalmanager103",
        "email": "generalmanager103@employees.shopsathi.ai",
        "phone": "9900000103",
        "position": "General Manager",
        "job_title": "General Manager",
        "role_id": "role_store_manager",
        "department_id": "DEPT_OPS",
        "customer_role": "staff",
        "demo_password": "GeneralManager@GM103",
    },
    {
        "employee_id": "SM104",
        "customer_id": "CUST_SM104",
        "staff_id": "STF_SM104",
        "name": "Priya Nair",
        "username": "salesmanager104",
        "email": "salesmanager104@employees.shopsathi.ai",
        "phone": "9900000104",
        "position": "Sales Manager",
        "job_title": "Sales Manager",
        "role_id": "role_order_manager",
        "department_id": "DEPT_OPS",
        "customer_role": "staff",
        "demo_password": "SalesManager@SM104",
    },
    {
        "employee_id": "SE105",
        "customer_id": "CUST_SE105",
        "staff_id": "STF_SE105",
        "name": "Vikram Joshi",
        "username": "salesexecutive105",
        "email": "salesexecutive105@employees.shopsathi.ai",
        "phone": "9900000105",
        "position": "Sales Executive",
        "job_title": "Sales Executive",
        "role_id": "role_sales_executive",
        "department_id": "DEPT_OPS",
        "customer_role": "staff",
        "demo_password": "SalesExecutive@SE105",
    },
    {
        "employee_id": "IM106",
        "customer_id": "CUST_IM106",
        "staff_id": "STF_IM106",
        "name": "Sandeep Verma",
        "username": "inventorymanager106",
        "email": "inventorymanager106@employees.shopsathi.ai",
        "phone": "9900000106",
        "position": "Inventory Manager",
        "job_title": "Inventory Manager",
        "role_id": "role_inventory_manager",
        "department_id": "DEPT_INV",
        "customer_role": "staff",
        "demo_password": "InventoryManager@IM106",
    },
    {
        "employee_id": "IE107",
        "customer_id": "CUST_IE107",
        "staff_id": "STF_IE107",
        "name": "Deepak Yadav",
        "username": "inventoryexecutive107",
        "email": "inventoryexecutive107@employees.shopsathi.ai",
        "phone": "9900000107",
        "position": "Inventory Executive",
        "job_title": "Inventory Executive",
        "role_id": "role_warehouse_associate",
        "department_id": "DEPT_INV",
        "customer_role": "staff",
        "demo_password": "InventoryExecutive@IE107",
    },
    {
        "employee_id": "CSM108",
        "customer_id": "CUST_CSM108",
        "staff_id": "STF_CSM108",
        "name": "Ananya Iyer",
        "username": "supportmanager108",
        "email": "supportmanager108@employees.shopsathi.ai",
        "phone": "9900000108",
        "position": "Customer Support Manager",
        "job_title": "Customer Support Manager",
        "role_id": "role_support_lead",
        "department_id": "DEPT_SUP",
        "customer_role": "staff",
        "demo_password": "SupportManager@CSM108",
    },
    {
        "employee_id": "CSA109",
        "customer_id": "CUST_CSA109",
        "staff_id": "STF_CSA109",
        "name": "Karan Kulkarni",
        "username": "supportagent109",
        "email": "supportagent109@employees.shopsathi.ai",
        "phone": "9900000109",
        "position": "Customer Support Agent",
        "job_title": "Customer Support Agent",
        "role_id": "role_support_agent",
        "department_id": "DEPT_SUP",
        "customer_role": "staff",
        "demo_password": "SupportAgent@CSA109",
    },
    {
        "employee_id": "FM110",
        "customer_id": "CUST_FM110",
        "staff_id": "STF_FM110",
        "name": "Meera Deshmukh",
        "username": "financemanager110",
        "email": "financemanager110@employees.shopsathi.ai",
        "phone": "9900000110",
        "position": "Finance Manager",
        "job_title": "Finance Manager",
        "role_id": "role_finance_manager",
        "department_id": "DEPT_FIN",
        "customer_role": "staff",
        "demo_password": "FinanceManager@FM110",
    },
    {
        "employee_id": "FE111",
        "customer_id": "CUST_FE111",
        "staff_id": "STF_FE111",
        "name": "Siddharth Rao",
        "username": "financeexecutive111",
        "email": "financeexecutive111@employees.shopsathi.ai",
        "phone": "9900000111",
        "position": "Finance Executive",
        "job_title": "Finance Executive",
        "role_id": "role_finance_executive",
        "department_id": "DEPT_FIN",
        "customer_role": "staff",
        "demo_password": "FinanceExecutive@FE111",
    },
    {
        "employee_id": "HRM112",
        "customer_id": "CUST_HRM112",
        "staff_id": "STF_HRM112",
        "name": "Divya Chatterjee",
        "username": "hrmanager112",
        "email": "hrmanager112@employees.shopsathi.ai",
        "phone": "9900000112",
        "position": "HR Manager",
        "job_title": "HR Manager",
        "role_id": "role_hr_manager",
        "department_id": "DEPT_HR",
        "customer_role": "staff",
        "demo_password": "HRManager@HRM112",
    },
    {
        "employee_id": "HRE113",
        "customer_id": "CUST_HRE113",
        "staff_id": "STF_HRE113",
        "name": "Pooja Tiwari",
        "username": "hrexecutive113",
        "email": "hrexecutive113@employees.shopsathi.ai",
        "phone": "9900000113",
        "position": "HR Executive",
        "job_title": "HR Executive",
        "role_id": "role_hr_executive",
        "department_id": "DEPT_HR",
        "customer_role": "staff",
        "demo_password": "HRExecutive@HRE113",
    },
    {
        "employee_id": "MKT114",
        "customer_id": "CUST_MKT114",
        "staff_id": "STF_MKT114",
        "name": "Arjun Malhotra",
        "username": "marketingmanager114",
        "email": "marketingmanager114@employees.shopsathi.ai",
        "phone": "9900000114",
        "position": "Marketing Manager",
        "job_title": "Marketing Manager",
        "role_id": "role_marketing_manager",
        "department_id": "DEPT_OPS",
        "customer_role": "staff",
        "demo_password": "MarketingManager@MKT114",
    },
    {
        "employee_id": "BA115",
        "customer_id": "CUST_BA115",
        "staff_id": "STF_BA115",
        "name": "Nisha Agarwal",
        "username": "businessanalyst115",
        "email": "businessanalyst115@employees.shopsathi.ai",
        "phone": "9900000115",
        "position": "Business Analyst / Auditor",
        "job_title": "Business Analyst / Auditor",
        "role_id": "role_analyst",
        "department_id": "DEPT_TECH",
        "customer_role": "staff",
        "demo_password": "BusinessAnalyst@BA115",
    },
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

    # Idempotently create the 15 predefined Enterprise Employee accounts (never overwrite existing passwords)
    for emp in DEMO_EMPLOYEE_IDENTITIES:
        existing_staff = (
            db.query(StaffMember)
            .filter(
                (StaffMember.username == emp["username"])
                | (StaffMember.employee_code == emp["employee_id"])
                | (StaffMember.staff_id == emp["staff_id"])
            )
            .first()
        )
        cust = None
        if existing_staff:
            cust = db.query(Customer).filter(Customer.customer_id == existing_staff.customer_id).first()
        if not cust:
            cust = (
                db.query(Customer)
                .filter(
                    (Customer.customer_id == emp["customer_id"])
                    | (Customer.email.ilike(emp["email"]))
                )
                .first()
            )
        if not cust:
            cust = Customer(
                customer_id=emp["customer_id"],
                name=emp["name"],
                email=emp["email"],
                phone=emp["phone"],
                password_hash=hash_password(emp["demo_password"]),
                role=emp["customer_role"],
                is_active=True,
                created_at=utcnow_naive(),
            )
            db.add(cust)
            db.flush()
        elif not cust.password_hash:
            cust.password_hash = hash_password(emp["demo_password"])

        if not existing_staff:
            existing_by_cust = db.query(StaffMember).filter(StaffMember.customer_id == cust.customer_id).first()
            if existing_by_cust:
                existing_staff = existing_by_cust
            else:
                db.add(
                    StaffMember(
                        staff_id=emp["staff_id"],
                        customer_id=cust.customer_id,
                        role_id=emp["role_id"],
                        department_id=emp["department_id"],
                        employee_code=emp["employee_id"],
                        username=emp["username"],
                        position=emp["position"],
                        job_title=emp["job_title"],
                        status="active" if cust.is_active else "inactive",
                        joined_at=cust.created_at or utcnow_naive(),
                        notes="Predefined DEMO EMPLOYEE ACCOUNT",
                    )
                )
                db.flush()
        if existing_staff:
            if not existing_staff.username:
                existing_staff.username = emp["username"]
            if not existing_staff.position:
                existing_staff.position = emp["position"]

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
                    position="Super Admin",
                    job_title="Platform Super Admin",
                    status="active" if cust.is_active else "inactive",
                    joined_at=cust.created_at or utcnow_naive(),
                )
            )
        elif not existing_staff.position and existing_staff.role:
            existing_staff.position = existing_staff.role.name
    db.commit()


def resolve_staff_access(
    db: Session,
    customer: Optional[Customer],
    staff_obj: Optional[StaffMember] = None,
) -> Dict[str, object]:
    """Resolve effective RBAC permissions from DB Role + StaffPermissionOverride."""
    empty_access: Dict[str, object] = {
        "has_admin_access": False,
        "is_super_admin": False,
        "staff_id": None,
        "username": None,
        "employee_id": None,
        "position": None,
        "last_login_at": None,
        "role_id": None,
        "role_slug": None,
        "role_name": None,
        "permissions": [],
    }
    if not customer or not customer.is_active:
        return empty_access

    role_raw = (customer.role or "customer").strip().lower()
    staff = staff_obj if staff_obj is not None else db.query(StaffMember).filter(StaffMember.customer_id == customer.customer_id).first()

    # If a linked StaffMember has been deactivated, block administrative access immediately
    if staff and staff.status == "inactive":
        return empty_access

    # Legacy/bootstrap super admin account (or SA101) keeps full access while Super Admin role is held
    staff_slug = staff.role.slug if (staff and staff.role) else None
    if role_raw == "admin" and (staff is None or staff_slug == "super_admin"):
        return {
            "has_admin_access": True,
            "is_super_admin": True,
            "staff_id": staff.staff_id if staff else None,
            "username": staff.username if staff else None,
            "employee_id": staff.employee_code if staff else None,
            "position": (staff.position or "Super Admin") if staff else "Super Admin",
            "last_login_at": staff.last_login_at if staff else None,
            "role_id": staff.role_id if staff else "role_super_admin",
            "role_slug": staff_slug or "super_admin",
            "role_name": staff.role.name if staff and staff.role else "Super Admin",
            "permissions": list(ALL_PERMISSION_CODES),
        }

    # Staff accounts (Customer.role != 'customer' OR active StaffMember)
    if not staff or role_raw == "customer":
        return empty_access

    role_obj = staff.role
    if not role_obj:
        return {
            **empty_access,
            "staff_id": staff.staff_id,
            "username": staff.username,
            "employee_id": staff.employee_code,
            "position": staff.position or staff.job_title,
            "last_login_at": staff.last_login_at,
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
        "username": staff.username,
        "employee_id": staff.employee_code,
        "position": staff.position or role_obj.name,
        "last_login_at": staff.last_login_at,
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
