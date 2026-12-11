import os
import sqlite3
import tempfile
import uuid
from datetime import datetime, timezone

from sqlalchemy import create_engine, inspect
from sqlalchemy.orm import sessionmaker

from app.core.database import Base
from app.core.rate_limit import reset_rate_limits
from app.core.security import hash_password, verify_password
from app.models import Customer, Order, Product, StaffMember
from app.services.rbac_service import DEMO_EMPLOYEE_IDENTITIES, ensure_rbac_seed
from app.services.seed_data import seed_db


def _login(client, identifier: str, password: str):
    return client.post("/auth/login", json={"identifier": identifier, "password": password})


def test_all_15_employee_identities_seeded_with_bcrypt_and_exact_metadata(client):
    from tests.conftest import TestingSessionLocal

    reset_rate_limits()
    db = TestingSessionLocal()
    try:
        assert len(DEMO_EMPLOYEE_IDENTITIES) == 15
        seen_usernames = set()
        seen_emp_ids = set()
        for emp in DEMO_EMPLOYEE_IDENTITIES:
            assert emp["username"] not in seen_usernames
            assert emp["employee_id"] not in seen_emp_ids
            seen_usernames.add(emp["username"])
            seen_emp_ids.add(emp["employee_id"])

            st = db.query(StaffMember).filter(StaffMember.username == emp["username"]).first()
            assert st is not None, f"Missing staff member {emp['username']}"
            assert st.employee_code == emp["employee_id"]
            assert st.position == emp["position"]
            assert st.role_id == emp["role_id"]
            assert st.status == "active"

            cust = db.query(Customer).filter(Customer.customer_id == st.customer_id).first()
            assert cust is not None
            assert cust.password_hash.startswith("$2")
            assert emp["demo_password"] not in cust.password_hash
            assert verify_password(emp["demo_password"], cust.password_hash)

            if emp["employee_id"] == "SA101":
                assert cust.role == "admin"
            else:
                assert cust.role == "staff"
    finally:
        db.close()


def test_unified_login_all_15_employees_by_username_and_employee_id(client):
    reset_rate_limits()
    for emp in DEMO_EMPLOYEE_IDENTITIES:
        # Login by lowercase username
        r_user = _login(client, emp["username"], emp["demo_password"])
        assert r_user.status_code == 200, f"Username login failed for {emp['username']}: {r_user.text}"
        body = r_user.json()
        assert body["access_token"]
        cust = body["customer"]
        assert cust["username"] == emp["username"]
        assert cust["employee_id"] == emp["employee_id"]
        assert cust["position"] == emp["position"]
        assert cust["last_login_at"] is not None
        assert "password" not in cust and "password_hash" not in cust

        if emp["employee_id"] == "SA101":
            assert cust["is_super_admin"] is True
            assert len(cust["permissions"]) >= 30
        else:
            assert cust["is_super_admin"] is False
            assert cust["staff_role"] != "super_admin"

        # Case-insensitive normalized username + Employee ID login also succeeds
        r_emp_id = _login(client, emp["employee_id"].lower(), emp["demo_password"])
        assert r_emp_id.status_code == 200
        assert r_emp_id.json()["customer"]["employee_id"] == emp["employee_id"]

        # Exact password case sensitivity enforced
        r_wrong_case = _login(client, emp["username"], emp["demo_password"].lower())
        assert r_wrong_case.status_code == 401


def test_cust102_preserved_and_idempotent_seeding_never_overwrites_passwords(client):
    from tests.conftest import TestingSessionLocal

    reset_rate_limits()
    admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    r_cust102 = _login(client, "admin@shopsathi.ai", admin_pw)
    assert r_cust102.status_code == 200
    assert r_cust102.json()["customer"]["customer_id"] == "CUST102"
    assert r_cust102.json()["customer"]["is_super_admin"] is True

    # Simulate customized password hash on an existing employee account before re-seeding
    db = TestingSessionLocal()
    custom_pw = "RotatedCustom#99"
    try:
        emp_cust = db.query(Customer).filter(Customer.customer_id == "CUST_SE105").first()
        orig_hash = emp_cust.password_hash
        emp_cust.password_hash = hash_password(custom_pw)
        db.commit()

        ensure_rbac_seed(db)
        db.refresh(emp_cust)
        assert verify_password(custom_pw, emp_cust.password_hash)

        # Restore original fixture state cleanly
        emp_cust.password_hash = orig_hash
        db.commit()
    finally:
        db.close()


def test_role_permissions_and_non_super_admin_boundaries(client):
    reset_rate_limits()
    # Admin (admin102) MUST NOT have Super Admin system settings, RBAC role-governance,
    # or permission to modify/deactivate/create Super Admin accounts
    r_adm = _login(client, "admin102", "Admin@ADM102")
    assert r_adm.status_code == 200
    adm_headers = {"Authorization": f"Bearer {r_adm.json()['access_token']}"}
    assert r_adm.json()["customer"]["is_super_admin"] is False
    adm_me = client.get("/admin/rbac/me", headers=adm_headers)
    assert adm_me.status_code == 200
    assert adm_me.json()["name"] == "Neha Kapoor"
    assert adm_me.json()["employee_id"] == "ADM102"
    assert adm_me.json()["username"] == "admin102"
    assert adm_me.json()["is_super_admin"] is False
    assert len(adm_me.json()["permissions"]) == 29

    assert client.get("/admin/settings/overview", headers=adm_headers).status_code == 403
    assert client.post(
        "/admin/rbac/roles",
        json={"name": "Illegal Role", "permissions": ["dashboard.view"]},
        headers=adm_headers,
    ).status_code == 403
    assert client.put(
        "/admin/rbac/roles/role_admin/permissions",
        json={"permissions": ["dashboard.view", "settings.manage"]},
        headers=adm_headers,
    ).status_code == 403
    assert client.patch(
        "/admin/rbac/staff/STF_SA101",
        json={"is_active": False},
        headers=adm_headers,
    ).status_code == 403
    assert client.patch(
        "/admin/rbac/staff/STF_SA101/overrides",
        json={"allow": [], "deny": ["settings.manage"]},
        headers=adm_headers,
    ).status_code == 403
    assert client.post(
        "/admin/rbac/staff",
        json={
            "name": "Fake Super",
            "email": f"fakesuper_{uuid.uuid4().hex[:5]}@shopsathi.ai",
            "phone": "9900112233",
            "password": "Password123",
            "role_id": "role_super_admin",
        },
        headers=adm_headers,
    ).status_code == 403

    # Business Analyst / Auditor: read-only BI & audit logs; blocked from writes & HR/Finance mutations
    r_ba = _login(client, "businessanalyst115", "BusinessAnalyst@BA115")
    assert r_ba.status_code == 200
    ba_headers = {"Authorization": f"Bearer {r_ba.json()['access_token']}"}
    assert client.get("/admin/enterprise/overview", headers=ba_headers).status_code == 200
    assert client.get("/admin/analytics/charts", headers=ba_headers).status_code == 200
    assert client.get("/admin/security/audit-logs", headers=ba_headers).status_code == 200
    assert client.get("/admin/rbac/staff", headers=ba_headers).status_code == 403
    assert client.post("/admin/finance/expenses", json={"title": "Test", "category": "Ops", "amount": 100}, headers=ba_headers).status_code == 403

    # HR Manager: staff + HRMS allowed, finance & suppliers blocked
    r_hr = _login(client, "hrmanager112", "HRManager@HRM112")
    assert r_hr.status_code == 200
    hr_headers = {"Authorization": f"Bearer {r_hr.json()['access_token']}"}
    assert client.get("/admin/rbac/staff", headers=hr_headers).status_code == 200
    assert client.get("/admin/hr/attendance", headers=hr_headers).status_code == 200
    assert client.get("/admin/finance/summary", headers=hr_headers).status_code == 403
    assert client.get("/admin/suppliers", headers=hr_headers).status_code == 403

    # Finance Manager: finance summary allowed, staff directory blocked
    r_fin = _login(client, "financemanager110", "FinanceManager@FM110")
    assert r_fin.status_code == 200
    fin_headers = {"Authorization": f"Bearer {r_fin.json()['access_token']}"}
    assert client.get("/admin/finance/summary", headers=fin_headers).status_code == 200
    assert client.get("/admin/rbac/staff", headers=fin_headers).status_code == 403

    # Customer Support Agent: support tickets allowed, refund approval / finance blocked
    r_csa = _login(client, "supportagent109", "SupportAgent@CSA109")
    assert r_csa.status_code == 200
    csa_headers = {"Authorization": f"Bearer {r_csa.json()['access_token']}"}
    assert client.get("/admin/support/tickets", headers=csa_headers).status_code == 200
    assert client.patch("/admin/orders/ORD1001/payment", json={"payment_status": "Paid"}, headers=csa_headers).status_code == 403

    # Regular shopper CUST101 cannot access admin routes
    r_cust = _login(client, "CUST101", os.getenv("DEMO_CUSTOMER_PASSWORD", "ShopSathi@123"))
    assert r_cust.status_code == 200
    cust_headers = {"Authorization": f"Bearer {r_cust.json()['access_token']}"}
    assert client.get("/admin/dashboard", headers=cust_headers).status_code == 403
    assert client.get("/admin/rbac/staff", headers=cust_headers).status_code == 403


def test_staff_listing_no_secrets_and_no_public_employee_endpoints(client):
    reset_rate_limits()
    # Public access to staff directory is blocked
    assert client.get("/admin/rbac/staff").status_code == 401
    assert client.get("/admin/rbac/me").status_code == 401

    r_sa = _login(client, "superadmin101", "SuperAdmin@SA101")
    assert r_sa.status_code == 200
    sa_headers = {"Authorization": f"Bearer {r_sa.json()['access_token']}"}

    staff_res = client.get("/admin/rbac/staff", headers=sa_headers)
    assert staff_res.status_code == 200
    raw_text = staff_res.text
    for emp in DEMO_EMPLOYEE_IDENTITIES:
        assert emp["demo_password"] not in raw_text
    for row in staff_res.json():
        assert "password" not in row
        assert "password_hash" not in row
        assert "allowed_modules" in row
        assert "username" in row


def test_disabled_employee_blocked_and_logout_revokes_token_and_rate_limit(client):
    reset_rate_limits()
    r_sa = _login(client, "superadmin101", "SuperAdmin@SA101")
    sa_headers = {"Authorization": f"Bearer {r_sa.json()['access_token']}"}

    # Login Finance Executive and verify active token works
    r_fe = _login(client, "financeexecutive111", "FinanceExecutive@FE111")
    assert r_fe.status_code == 200
    fe_headers = {"Authorization": f"Bearer {r_fe.json()['access_token']}"}
    assert client.get("/admin/finance/summary", headers=fe_headers).status_code == 200

    # Deactivate FE111 via RBAC API
    deact = client.patch("/admin/rbac/staff/STF_FE111", json={"is_active": False}, headers=sa_headers)
    assert deact.status_code == 200

    # Existing JWT immediately loses access and login is blocked with 403
    assert client.get("/admin/finance/summary", headers=fe_headers).status_code in (401, 403)
    assert _login(client, "financeexecutive111", "FinanceExecutive@FE111").status_code == 403

    # Re-activate FE111 and test logout revocation
    react = client.patch("/admin/rbac/staff/STF_FE111", json={"is_active": True}, headers=sa_headers)
    assert react.status_code == 200
    r_fe2 = _login(client, "financeexecutive111", "FinanceExecutive@FE111")
    assert r_fe2.status_code == 200
    fe2_headers = {"Authorization": f"Bearer {r_fe2.json()['access_token']}"}
    assert client.post("/auth/logout", headers=fe2_headers).status_code == 200
    assert client.get("/auth/me", headers=fe2_headers).status_code == 401
    assert client.get("/admin/rbac/me", headers=fe2_headers).status_code == 401

    # Sliding-window brute-force rate limit triggers 429 on excessive attempts for an identifier
    reset_rate_limits()
    brute_id = f"brutecheck_{uuid.uuid4().hex[:6]}"
    statuses = [_login(client, brute_id, "WrongPassword!1").status_code for _ in range(16)]
    assert 401 in statuses
    assert statuses[-1] == 429
    reset_rate_limits()


def test_employee_dual_use_on_storefront_keeps_customer_apis_isolated(client):
    from tests.conftest import TestingSessionLocal

    reset_rate_limits()
    r_sm = _login(client, "salesmanager104", "SalesManager@SM104")
    assert r_sm.status_code == 200
    sm_headers = {"Authorization": f"Bearer {r_sm.json()['access_token']}"}
    sm_cid = r_sm.json()["customer"]["customer_id"]

    # Employee shops on storefront: add item to cart & place COD order
    assert client.post("/cart/items", json={"product_id": "PRD101", "quantity": 1}, headers=sm_headers).status_code in (200, 201)
    checkout_res = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "shipping_address": {
                "full_name": "Priya Nair",
                "phone": "9900000104",
                "address_line1": "101 Tech Park, Sitapura",
                "city": "Jaipur",
                "state": "Rajasthan",
                "pincode": "302001",
            },
            "idempotency_key": f"emp-shop-{uuid.uuid4().hex[:8]}",
        },
        headers=sm_headers,
    )
    assert checkout_res.status_code == 201, checkout_res.text
    order_id = checkout_res.json()["order_id"]

    try:
        # Employee sees their own storefront order
        my_orders = client.get("/orders", headers=sm_headers)
        assert my_orders.status_code == 200
        assert any(o["order_id"] == order_id for o in my_orders.json())

        # Customer profile API returns customer data without granting admin access to customer CUST101
        r_cust = _login(client, "CUST101", os.getenv("DEMO_CUSTOMER_PASSWORD", "ShopSathi@123"))
        cust_headers = {"Authorization": f"Bearer {r_cust.json()['access_token']}"}
        assert client.get(f"/customers/{sm_cid}", headers=cust_headers).status_code == 403
        assert client.get(f"/orders/{order_id}", headers=cust_headers).status_code == 403
    finally:
        # Cancel & clean up synthetic order so stock remains exact
        client.post(f"/orders/{order_id}/cancel", headers=sm_headers)
        db = TestingSessionLocal()
        try:
            ord_obj = db.query(Order).filter(Order.order_id == order_id).first()
            if ord_obj:
                db.delete(ord_obj)
                db.commit()
        finally:
            db.close()


def test_startup_migration_adds_staff_identity_columns_on_legacy_populated_db():
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmpdir:
        db_path = os.path.join(tmpdir, "legacy_populated.db")
        raw_conn = sqlite3.connect(db_path)
        # Create minimal legacy customers + products + staff_members tables WITHOUT username/position/last_login_at
        raw_conn.executescript(
            """
            CREATE TABLE products (
                product_id VARCHAR PRIMARY KEY,
                name VARCHAR NOT NULL,
                category VARCHAR NOT NULL,
                price FLOAT NOT NULL,
                stock INTEGER DEFAULT 10,
                returnable BOOLEAN DEFAULT 1,
                description TEXT
            );
            CREATE TABLE customers (
                customer_id VARCHAR PRIMARY KEY,
                name VARCHAR NOT NULL,
                phone VARCHAR NOT NULL,
                email VARCHAR UNIQUE NOT NULL
            );
            CREATE TABLE roles (
                role_id VARCHAR PRIMARY KEY,
                name VARCHAR UNIQUE NOT NULL,
                slug VARCHAR UNIQUE NOT NULL,
                description TEXT,
                is_system BOOLEAN DEFAULT 1,
                created_at DATETIME
            );
            CREATE TABLE departments (
                department_id VARCHAR PRIMARY KEY,
                name VARCHAR UNIQUE NOT NULL,
                code VARCHAR UNIQUE NOT NULL,
                head_staff_id VARCHAR,
                description TEXT,
                created_at DATETIME
            );
            CREATE TABLE staff_members (
                staff_id VARCHAR PRIMARY KEY,
                customer_id VARCHAR UNIQUE NOT NULL,
                role_id VARCHAR NOT NULL,
                department_id VARCHAR,
                employee_code VARCHAR UNIQUE NOT NULL,
                job_title VARCHAR NOT NULL,
                status VARCHAR NOT NULL,
                joined_at DATETIME,
                last_active_at DATETIME,
                notes TEXT
            );
            INSERT INTO products (product_id, name, category, price, stock, returnable, description)
            VALUES ('PRD101', 'Legacy Watch', 'Electronics', 1999.0, 12, 1, 'Existing item');
            INSERT INTO customers (customer_id, name, phone, email)
            VALUES ('CUST102', 'ShopSathi Admin', '9812345678', 'admin@shopsathi.ai');
            INSERT INTO roles (role_id, name, slug, description, is_system)
            VALUES ('role_super_admin', 'Super Admin', 'super_admin', 'Legacy super admin', 1);
            INSERT INTO departments (department_id, name, code, description)
            VALUES ('DEPT_TECH', 'Platform & Security', 'TECH', 'Tech');
            INSERT INTO staff_members (staff_id, customer_id, role_id, department_id, employee_code, job_title, status)
            VALUES ('STF_CUST102', 'CUST102', 'role_super_admin', 'DEPT_TECH', 'EMP001', 'Platform Super Admin', 'active');
            """
        )
        raw_conn.commit()
        raw_conn.close()

        legacy_engine = create_engine(f"sqlite:///{db_path}", connect_args={"check_same_thread": False})
        SessionLegacy = sessionmaker(autocommit=False, autoflush=False, bind=legacy_engine)
        try:
            sess = SessionLegacy()
            try:
                seed_db(db_engine=legacy_engine, db_session=sess)
            finally:
                sess.close()

            cols = {c["name"] for c in inspect(legacy_engine).get_columns("staff_members")}
            assert {"username", "position", "last_login_at"}.issubset(cols)

            sess2 = SessionLegacy()
            try:
                assert sess2.query(Customer).filter(Customer.customer_id == "CUST102").first() is not None
                assert sess2.query(StaffMember).filter(StaffMember.staff_id == "STF_CUST102").first() is not None
                assert sess2.query(StaffMember).filter(StaffMember.username == "superadmin101").first() is not None
                assert sess2.query(StaffMember).filter(StaffMember.username == "businessanalyst115").first() is not None
                assert sess2.query(Product).filter(Product.product_id == "PRD101").first().price == 1999.0
            finally:
                sess2.close()
        finally:
            legacy_engine.dispose()
