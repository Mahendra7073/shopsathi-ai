import os


def _admin_headers(client):
    admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    res = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": admin_pw})
    assert res.status_code == 200
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


def test_analytics_summary_requires_admin(client):
    assert client.get("/analytics/summary").status_code == 401
    assert client.get("/analytics/summary", headers={"X-Customer-ID": "CUST102"}).status_code == 401

    cust_res = client.post("/auth/login", json={"identifier": "CUST101", "password": "Password@123"})
    if cust_res.status_code == 200:
        cust_headers = {"Authorization": f"Bearer {cust_res.json()['access_token']}"}
        assert client.get("/analytics/summary", headers=cust_headers).status_code == 403

    # Ordinary HR staff lacks audit_logs.view -> 403 Forbidden
    admin_h = _admin_headers(client)
    hr_email = f"hr_analytics_{os.getpid()}@shopsathi.test"
    cr = client.post(
        "/admin/rbac/staff",
        json={
            "name": "HR Staff",
            "email": hr_email,
            "phone": "9876509999",
            "password": "Password@123",
            "role_id": "role_hr_executive",
        },
        headers=admin_h,
    )
    if cr.status_code == 201:
        hr_login = client.post("/auth/login", json={"identifier": hr_email, "password": "Password@123"})
        assert hr_login.status_code == 200
        hr_h = {"Authorization": f"Bearer {hr_login.json()['access_token']}"}
        assert client.get("/analytics/summary", headers=hr_h).status_code == 403


def test_analytics_summary(client):
    response = client.get("/analytics/summary", headers=_admin_headers(client))
    assert response.status_code == 200
    data = response.json()
    assert "total_requests" in data
    assert "resolved_by_ai" in data
    assert "escalated_to_human" in data
    assert "recent_logs" in data
    assert isinstance(data["recent_logs"], list)
