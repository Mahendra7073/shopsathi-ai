import os

def test_api_key_auth_bypassed_when_unset(client):
    if "SHOP_SATHI_API_KEY" in os.environ:
        del os.environ["SHOP_SATHI_API_KEY"]

    response = client.get("/orders/ORD1001", headers={"X-Customer-ID": "CUST101"})
    assert response.status_code == 200


def test_api_key_auth_enforced_when_set(client):
    test_key = "test_secret_key_12345"
    os.environ["SHOP_SATHI_API_KEY"] = test_key
    headers_no_key = {"X-Customer-ID": "CUST101"}
    headers_wrong_key = {"X-Customer-ID": "CUST101", "X-API-Key": "wrong_key"}
    headers_valid_key = {"X-Customer-ID": "CUST101", "X-API-Key": test_key}
    try:
        # Request without API key header -> 401 Unauthorized
        res_no_key = client.get("/orders/ORD1001", headers=headers_no_key)
        assert res_no_key.status_code == 401
        assert "invalid or missing x-api-key header" in res_no_key.json()["detail"].lower()

        # Request with wrong API key header -> 401 Unauthorized
        res_wrong_key = client.get("/orders/ORD1001", headers=headers_wrong_key)
        assert res_wrong_key.status_code == 401

        # Request with correct API key header -> 200 OK
        res_valid_key = client.get("/orders/ORD1001", headers=headers_valid_key)
        assert res_valid_key.status_code == 200
        assert res_valid_key.json()["order_id"] == "ORD1001"
    finally:
        del os.environ["SHOP_SATHI_API_KEY"]


def test_public_health_bypasses_auth_always(client):
    os.environ["SHOP_SATHI_API_KEY"] = "test_secret_key_12345"
    try:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"
    finally:
        del os.environ["SHOP_SATHI_API_KEY"]


def test_production_blocks_legacy_x_customer_id_impersonation(client, monkeypatch):
    monkeypatch.setenv("ENVIRONMENT", "production")
    res = client.get("/orders/ORD1001", headers={"X-Customer-ID": "CUST101"})
    assert res.status_code == 401
    res_cust = client.get("/customers/CUST101", headers={"X-Customer-ID": "CUST101"})
    assert res_cust.status_code == 401


def test_legacy_static_console_protected_and_images_public(client, monkeypatch):
    # Product & storefront images stay public
    img_res = client.get("/static/images/fallback-product.svg")
    assert img_res.status_code == 200

    # Legacy /static/index.html & /static/app.js require admin auth
    assert client.get("/static/index.html").status_code == 401
    assert client.get("/static/app.js").status_code == 401

    # Regular customer gets 403
    reg_res = client.post(
        "/auth/register",
        json={"name": "Sec Check", "email": "sec_check@shopsathi.test", "phone": "9876543210", "password": "Password@123"},
    )
    assert reg_res.status_code == 201
    cust_headers = {"Authorization": f"Bearer {reg_res.json()['access_token']}"}
    assert client.get("/static/index.html", headers=cust_headers).status_code == 403

    # In production, legacy console is disabled even for admins (returns 404)
    monkeypatch.setenv("JWT_SECRET_KEY", "test_prod_secret_key_must_be_at_least_32_characters_long")
    admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    admin_login = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": admin_pw})
    assert admin_login.status_code == 200
    admin_headers = {"Authorization": f"Bearer {admin_login.json()['access_token']}"}

    assert client.get("/static/index.html", headers=admin_headers).status_code == 200
    monkeypatch.setenv("ENVIRONMENT", "production")
    assert client.get("/static/index.html", headers=admin_headers).status_code == 404
    assert client.get("/static/app.js", headers=admin_headers).status_code == 404


def test_security_headers_present(client):
    res = client.get("/health")
    assert res.headers.get("X-Content-Type-Options") == "nosniff"
    assert res.headers.get("X-Frame-Options") == "DENY"
    assert res.headers.get("Referrer-Policy") == "strict-origin-when-cross-origin"
    assert "geolocation=()" in (res.headers.get("Permissions-Policy") or "")

    admin_res = client.get("/admin/dashboard")
    assert admin_res.status_code == 401
    assert admin_res.headers.get("Cache-Control") == "no-store"

