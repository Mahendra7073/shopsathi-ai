import os
import uuid


def _admin_headers(client):
    admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    res = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": admin_pw})
    assert res.status_code == 200, res.text
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


def test_rbac_seed_roles_permissions_and_me(client):
    headers = _admin_headers(client)

    me = client.get("/admin/rbac/me", headers=headers)
    assert me.status_code == 200
    me_data = me.json()
    assert me_data["is_super_admin"] is True
    assert len(me_data["permissions"]) >= 30

    roles_res = client.get("/admin/rbac/roles", headers=headers)
    assert roles_res.status_code == 200
    roles = roles_res.json()
    role_names = [r["name"] for r in roles]
    expected_15_roles = [
        "Super Admin",
        "Admin",
        "General Manager",
        "Sales Manager",
        "Sales Executive",
        "Inventory Manager",
        "Inventory Executive",
        "Customer Support Manager",
        "Customer Support Agent",
        "Finance Manager",
        "Finance Executive",
        "HR Manager",
        "HR Executive",
        "Marketing Manager",
        "Business Analyst / Auditor",
    ]
    assert len(roles) == len(set(role_names))
    for req_name in expected_15_roles:
        assert req_name in role_names, f"Missing aligned role: {req_name}"

    perms_res = client.get("/admin/rbac/permissions", headers=headers)
    assert perms_res.status_code == 200
    assert len(perms_res.json()) >= 30


def test_staff_rbac_enforcement_and_self_escalation_guard(client):
    super_headers = _admin_headers(client)
    unique = uuid.uuid4().hex[:6]
    email = f"inv_{unique}@shopsathi.test"

    # Create Inventory Manager staff account
    create_res = client.post(
        "/admin/rbac/staff",
        json={
            "name": "Inventory Lead",
            "email": email,
            "phone": "9876501234",
            "password": "StaffPass@123",
            "role_id": "role_inventory_manager",
            "department_id": "DEPT_INV",
            "job_title": "Inventory Lead",
        },
        headers=super_headers,
    )
    assert create_res.status_code == 201, create_res.text
    staff_info = create_res.json()
    staff_id = staff_info["staff_id"]
    assert staff_info["role_slug"] == "inventory_manager"

    # Login as Inventory Manager
    login_res = client.post("/auth/login", json={"identifier": email, "password": "StaffPass@123"})
    assert login_res.status_code == 200
    login_data = login_res.json()
    assert login_data["customer"]["staff_role"] == "inventory_manager"
    inv_headers = {"Authorization": f"Bearer {login_data['access_token']}"}

    # Allowed routes for Inventory Manager
    assert client.get("/admin/dashboard", headers=inv_headers).status_code == 200
    assert client.get("/admin/inventory/overview", headers=inv_headers).status_code == 200
    assert client.get("/admin/products", headers=inv_headers).status_code == 200

    # Forbidden routes for Inventory Manager
    assert client.get("/admin/finance/summary", headers=inv_headers).status_code == 403
    assert client.get("/admin/rbac/staff", headers=inv_headers).status_code == 403
    assert client.get("/admin/security/audit-logs", headers=inv_headers).status_code == 403
    assert client.get("/admin/hr/departments", headers=inv_headers).status_code == 403

    # Self-escalation attempt blocked
    self_upd = client.patch(
        f"/admin/rbac/staff/{staff_id}",
        json={"role_id": "role_super_admin"},
        headers=inv_headers,
    )
    assert self_upd.status_code == 403

    # Grant override finance.view via Super Admin -> now finance summary becomes allowed
    ov_res = client.patch(
        f"/admin/rbac/staff/{staff_id}/overrides",
        json={"allow": ["finance.view"], "deny": []},
        headers=super_headers,
    )
    assert ov_res.status_code == 200
    assert client.get("/admin/finance/summary", headers=inv_headers).status_code == 200

    # Deactivate staff -> blocks admin access
    deact = client.patch(f"/admin/rbac/staff/{staff_id}", json={"is_active": False}, headers=super_headers)
    assert deact.status_code == 200
    assert client.get("/admin/dashboard", headers=inv_headers).status_code in (401, 403)


def test_enterprise_overview_and_16_charts_endpoints(client):
    headers = _admin_headers(client)

    ov = client.get("/admin/enterprise/overview?preset=30d", headers=headers)
    assert ov.status_code == 200, ov.text
    ov_json = ov.json()
    assert "kpis" in ov_json
    assert "gross_revenue" in ov_json["kpis"]
    assert "verified_profit" in ov_json["kpis"]
    assert ov_json["payment_isolation"]["demo_mode_label"].startswith("DEMO_ONLY")

    for gran in ("daily", "weekly", "monthly", "yearly"):
        ch = client.get(f"/admin/analytics/charts?preset=all&granularity={gran}", headers=headers)
        assert ch.status_code == 200
        charts = ch.json()["charts"]
        assert len(charts) == 16
        assert "sales_trend" in charts
        assert "category_sales" in charts
        assert "payment_mix" in charts


def test_orders_invoice_notes_and_csv_exports(client):
    headers = _admin_headers(client)

    inv = client.get("/admin/orders/ORD1001/invoice", headers=headers)
    assert inv.status_code == 200
    assert inv.json()["invoice_number"] == "INV-ORD1001"

    note_res = client.post("/admin/orders/ORD1001/notes", json={"note": "Verified address via phone."}, headers=headers)
    assert note_res.status_code == 200
    assert len(note_res.json()["internal_notes"]) >= 1

    orders_csv = client.get("/admin/orders/export.csv", headers=headers)
    assert orders_csv.status_code == 200
    assert "text/csv" in orders_csv.headers.get("content-type", "")
    assert "ORD1001" in orders_csv.text

    crm_csv = client.get("/admin/crm/export.csv", headers=headers)
    assert crm_csv.status_code == 200
    assert "CUST101" in crm_csv.text


def test_inventory_suppliers_po_finance_hrms_returns_notifications_audit(client):
    headers = _admin_headers(client)

    # Stock adjustment & movement ledger
    adj = client.post(
        "/admin/inventory/adjust",
        json={"product_id": "PRD101", "change_qty": 3, "reason": "cycle_count", "note": "Audit recount"},
        headers=headers,
    )
    assert adj.status_code == 200
    assert adj.json()["new_stock"] == adj.json()["previous_stock"] + 3

    # Supplier + Purchase Order + Receive PO
    sup = client.post(
        "/admin/suppliers",
        json={"name": "Jodhpur Tech Logistics", "city": "Jodhpur", "phone": "9829098290"},
        headers=headers,
    )
    assert sup.status_code == 201
    sup_id = sup.json()["supplier_id"]

    sup_upd = client.patch(
        f"/admin/suppliers/{sup_id}",
        json={"city": "Jaipur", "status": "active"},
        headers=headers,
    )
    assert sup_upd.status_code == 200
    assert sup_upd.json()["city"] == "Jaipur"

    po = client.post(
        "/admin/purchase-orders",
        json={"supplier_id": sup_id, "product_id": "PRD101", "quantity": 5, "unit_cost": 3200.0},
        headers=headers,
    )
    assert po.status_code == 201
    po_id = po.json()["po_id"]

    recv = client.patch(f"/admin/purchase-orders/{po_id}/receive", headers=headers)
    assert recv.status_code == 200
    assert recv.json()["status"] == "Received"

    # Finance expense
    exp = client.post(
        "/admin/finance/expenses",
        json={"category": "Packaging", "title": "Corrugated Boxes Batch", "amount": 2400.0},
        headers=headers,
    )
    assert exp.status_code == 201
    fin = client.get("/admin/finance/summary", headers=headers)
    assert fin.status_code == 200
    assert fin.json()["expenses_total"] >= 2400.0

    # Duplicate refund blocked
    dup_ref = client.post("/admin/refunds", json={"order_id": "ORD1004"}, headers=headers)
    assert dup_ref.status_code == 409

    # Return review & CRM & Support & AI Ops
    assert client.get("/admin/returns", headers=headers).status_code == 200
    assert client.get("/admin/crm/customers", headers=headers).status_code == 200
    assert client.get("/admin/support/tickets", headers=headers).status_code == 200
    assert client.get("/admin/ai-ops/overview", headers=headers).status_code == 200

    # HRMS Attendance & Leave
    today = "2026-12-11"
    att = client.post(
        "/admin/hr/attendance",
        json={"staff_id": "STF_CUST102", "work_date": today, "status": "Present"},
        headers=headers,
    )
    assert att.status_code == 200

    lve = client.post(
        "/admin/hr/leaves",
        json={"staff_id": "STF_CUST102", "leave_type": "Casual", "start_date": today, "end_date": today, "days": 1, "reason": "Personal work"},
        headers=headers,
    )
    assert lve.status_code == 201
    lid = lve.json()["leave_id"]
    assert client.patch(f"/admin/hr/leaves/{lid}", json={"status": "Approved"}, headers=headers).status_code == 200

    # Notifications, Audit logs & Settings posture (no secret leak)
    assert client.get("/admin/notifications", headers=headers).status_code == 200
    logs_res = client.get("/admin/security/audit-logs", headers=headers)
    assert logs_res.status_code == 200
    assert len(logs_res.json()["security_events"]) >= 1

    settings_res = client.get("/admin/settings/overview", headers=headers)
    assert settings_res.status_code == 200
    assert "database_dialect" in settings_res.json()
    assert "jwt" not in str(settings_res.json()).lower()


def test_aligned_role_least_privilege_boundaries(client):
    super_h = _admin_headers(client)

    def spawn_staff(role_id):
        em = f"{role_id}_{uuid.uuid4().hex[:5]}@shopsathi.test"
        res = client.post(
            "/admin/rbac/staff",
            json={"name": role_id, "email": em, "phone": "9876501111", "password": "Password@123", "role_id": role_id},
            headers=super_h,
        )
        assert res.status_code == 201, res.text
        lg = client.post("/auth/login", json={"identifier": em, "password": "Password@123"})
        assert lg.status_code == 200
        return res.json()["staff_id"], {"Authorization": f"Bearer {lg.json()['access_token']}"}

    # Admin != Super Admin (cannot manage roles, system settings, or assign Super Admin)
    _, admin_h = spawn_staff("role_admin")
    assert client.get("/admin/orders", headers=admin_h).status_code == 200
    assert client.get("/admin/settings/overview", headers=admin_h).status_code == 403
    assert client.put("/admin/rbac/roles/role_sales_executive/permissions", json={"permissions": ["dashboard.view"]}, headers=admin_h).status_code == 403
    assert client.post(
        "/admin/rbac/staff",
        json={"name": "Escalate", "email": f"esc_{uuid.uuid4().hex[:4]}@shopsathi.test", "phone": "9876543210", "password": "Password@123", "role_id": "role_super_admin"},
        headers=admin_h,
    ).status_code == 403

    # Sales Executive: orders view/edit ok; refunds/security/settings/analytics forbidden
    _, sales_exec_h = spawn_staff("role_sales_executive")
    assert client.get("/admin/orders", headers=sales_exec_h).status_code == 200
    assert client.post("/admin/refunds", json={"order_id": "ORD1001"}, headers=sales_exec_h).status_code == 403
    assert client.get("/admin/settings/overview", headers=sales_exec_h).status_code == 403
    assert client.get("/analytics/summary", headers=sales_exec_h).status_code == 403

    # Finance Executive: finance.view ok; expense create, refund approve, export forbidden
    _, fin_exec_h = spawn_staff("role_finance_executive")
    assert client.get("/admin/finance/summary", headers=fin_exec_h).status_code == 200
    assert client.post("/admin/finance/expenses", json={"category": "Other", "title": "Test", "amount": 100}, headers=fin_exec_h).status_code == 403
    assert client.post("/admin/refunds", json={"order_id": "ORD1001"}, headers=fin_exec_h).status_code == 403
    assert client.get("/admin/finance/export.csv", headers=fin_exec_h).status_code == 403

    # HR Executive: hr.view/manage ok; staff creation, roles, finance, analytics forbidden
    _, hr_exec_h = spawn_staff("role_hr_executive")
    assert client.get("/admin/hr/departments", headers=hr_exec_h).status_code == 200
    assert client.post(
        "/admin/rbac/staff",
        json={"name": "Unauthorized", "email": f"un_{uuid.uuid4().hex[:4]}@shopsathi.test", "phone": "9876543210", "password": "Password@123", "role_id": "role_sales_executive"},
        headers=hr_exec_h,
    ).status_code == 403
    assert client.get("/admin/finance/summary", headers=hr_exec_h).status_code == 403
    assert client.get("/analytics/summary", headers=hr_exec_h).status_code == 403

    # Customer Support Agent: tickets ok; refunds & returns approval forbidden
    _, sup_agent_h = spawn_staff("role_support_agent")
    assert client.get("/admin/support/tickets", headers=sup_agent_h).status_code == 200
    assert client.post("/admin/refunds", json={"order_id": "ORD1001"}, headers=sup_agent_h).status_code == 403
    assert client.patch("/admin/returns/RET6002", json={"status": "Approved"}, headers=sup_agent_h).status_code == 403

    # Business Analyst / Auditor: analytics + audit_logs.view ok (and customer_id masked for non-super-admin)
    _, analyst_h = spawn_staff("role_analyst")
    ana = client.get("/analytics/summary", headers=analyst_h)
    assert ana.status_code == 200
    for log_row in ana.json()["recent_logs"]:
        if log_row.get("customer_id"):
            assert log_row["customer_id"].endswith("***")
