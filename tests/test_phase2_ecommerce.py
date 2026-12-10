import os
import uuid


def _register_and_get_headers(client, email_prefix="user", password="Password@123"):
    unique = uuid.uuid4().hex[:8]
    email = f"{email_prefix}_{unique}@shopsathi.test"
    res = client.post(
        "/auth/register",
        json={
            "name": f"Test {email_prefix.title()}",
            "email": email,
            "phone": "9876543210",
            "password": password,
            "role": "admin",  # Attempt privilege escalation (must be ignored!)
        },
    )
    assert res.status_code == 201, res.text
    data = res.json()
    assert data["customer"]["role"] == "customer"
    assert "password_hash" not in data["customer"]
    assert "password" not in data["customer"]
    headers = {"Authorization": f"Bearer {data['access_token']}"}
    return data, headers


def _login_admin(client):
    admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    res = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": admin_pw})
    assert res.status_code == 200, res.text
    data = res.json()
    assert data["customer"]["customer_id"] == "CUST102"
    assert data["customer"]["role"] == "admin"
    assert "password_hash" not in data["customer"]
    return data, {"Authorization": f"Bearer {data['access_token']}"}


def test_registration_login_logout_and_password_security(client):
    reg_data, headers = _register_and_get_headers(client, "ravi", "StrongPass@99")
    email = reg_data["customer"]["email"]
    cid = reg_data["customer"]["customer_id"]

    # Duplicate email conflict
    dup = client.post(
        "/auth/register",
        json={"name": "Dup", "email": email, "phone": "9999988888", "password": "Password@123"},
    )
    assert dup.status_code == 409

    # Wrong password rejected
    bad = client.post("/auth/login", json={"identifier": email, "password": "WrongPassword"})
    assert bad.status_code == 401

    # Valid login by email
    login_res = client.post("/auth/login", json={"identifier": email, "password": "StrongPass@99"})
    assert login_res.status_code == 200
    assert login_res.json()["customer"]["customer_id"] == cid
    assert "password_hash" not in login_res.json()["customer"]

    # Profile read & update
    me = client.get("/auth/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["email"] == email

    upd = client.patch("/auth/me", json={"name": "Ravi Sharma", "phone": "9123456780"}, headers=headers)
    assert upd.status_code == 200
    assert upd.json()["name"] == "Ravi Sharma"
    assert upd.json()["phone"] == "9123456780"
    assert upd.json()["role"] == "customer"

    # Logout revokes JWT server-side
    out = client.post("/auth/logout", headers=headers)
    assert out.status_code == 200
    after_logout = client.get("/auth/me", headers=headers)
    assert after_logout.status_code == 401


def test_address_management_and_isolation(client):
    _, user1_headers = _register_and_get_headers(client, "addr1")
    _, user2_headers = _register_and_get_headers(client, "addr2")

    create_res = client.post(
        "/auth/addresses",
        json={
            "label": "Home",
            "full_name": "Asha Verma",
            "phone": "9876501234",
            "address_line1": "44 Shastri Nagar Main Road",
            "city": "Jodhpur",
            "state": "Rajasthan",
            "pincode": "342003",
            "is_default": True,
        },
        headers=user1_headers,
    )
    assert create_res.status_code == 201, create_res.text
    addr_id = create_res.json()["address_id"]

    # Cross-customer access denied
    cross_del = client.delete(f"/auth/addresses/{addr_id}", headers=user2_headers)
    assert cross_del.status_code == 403

    # Update & delete by owner
    upd = client.put(f"/auth/addresses/{addr_id}", json={"city": "Jaipur"}, headers=user1_headers)
    assert upd.status_code == 200
    assert upd.json()["city"] == "Jaipur"

    listed = client.get("/auth/addresses", headers=user1_headers)
    assert listed.status_code == 200
    assert len(listed.json()) == 1

    deleted = client.delete(f"/auth/addresses/{addr_id}", headers=user1_headers)
    assert deleted.status_code == 200


def test_admin_endpoint_protection_rejects_customers_and_spoofed_headers(client):
    _, cust_headers = _register_and_get_headers(client, "nonadmin")

    # No auth -> 401
    assert client.get("/admin/dashboard").status_code == 401

    # Legacy X-Customer-ID spoofing for CUST102 without real JWT -> 401
    assert client.get("/admin/dashboard", headers={"X-Customer-ID": "CUST102"}).status_code == 401

    # Authenticated regular customer -> 403 Forbidden
    assert client.get("/admin/dashboard", headers=cust_headers).status_code == 403
    assert client.post(
        "/admin/products",
        json={"name": "Hack", "category": "Electronics", "price": 100, "stock": 5},
        headers=cust_headers,
    ).status_code == 403


def test_cart_validation_and_crud(client):
    _, headers = _register_and_get_headers(client, "cartuser")

    # Negative / zero quantity rejected by schema (422)
    neg = client.post("/cart/items", json={"product_id": "PRD101", "quantity": -2}, headers=headers)
    assert neg.status_code == 422

    # Non-existent product rejected (404)
    missing = client.post("/cart/items", json={"product_id": "PRD9999", "quantity": 1}, headers=headers)
    assert missing.status_code == 404

    # Add valid item
    add_res = client.post("/cart/items", json={"product_id": "PRD101", "quantity": 2}, headers=headers)
    assert add_res.status_code == 200
    cart = add_res.json()
    assert cart["total_units"] == 2
    assert cart["subtotal"] == 4999.0 * 2
    assert cart["delivery_fee"] == 0.0  # Free delivery >= 499

    # Over-stock request rejected cleanly
    over = client.put("/cart/items/PRD101", json={"quantity": 999}, headers=headers)
    assert over.status_code == 422 or over.status_code == 400

    # Update valid quantity to 1
    upd = client.put("/cart/items/PRD101", json={"quantity": 1}, headers=headers)
    assert upd.status_code == 200
    assert upd.json()["total_units"] == 1

    # Remove item
    rem = client.delete("/cart/items/PRD101", headers=headers)
    assert rem.status_code == 200
    assert rem.json()["item_count"] == 0


def test_checkout_atomic_stock_idempotency_and_cancel_restores_inventory(client):
    _, cust_headers = _register_and_get_headers(client, "buyer")
    _, admin_headers = _login_admin(client)

    # Empty cart checkout blocked
    empty_res = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "shipping_address": {
                "full_name": "Buyer One",
                "phone": "9876543210",
                "address_line1": "12 Residency Road",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342001",
            },
        },
        headers=cust_headers,
    )
    assert empty_res.status_code == 400

    # Create a controlled product with exact stock = 5
    prod_res = client.post(
        "/admin/products",
        json={
            "name": "Phase2 Test Limited Gadget",
            "category": "Electronics",
            "subcategory": "Gadgets",
            "brand": "TestBrand",
            "price": 300.0,
            "mrp": 500.0,
            "stock": 5,
            "returnable": True,
        },
        headers=admin_headers,
    )
    assert prod_res.status_code == 201, prod_res.text
    test_pid = prod_res.json()["product_id"]

    # Add 1 unit (< 499 so delivery fee = ₹49 applies) and checkout with idempotency_key
    client.post("/cart/items", json={"product_id": test_pid, "quantity": 2}, headers=cust_headers)
    # Wait: 2 * 300 = 600 (>= 499 free delivery), let's verify server calculates subtotal = 600 & total = 600
    idem_key = f"idem-{uuid.uuid4().hex}"
    checkout_payload = {
        "payment_method": "cod",
        "idempotency_key": idem_key,
        "shipping_address": {
            "full_name": "Buyer One",
            "phone": "9876543210",
            "address_line1": "12 Residency Road",
            "city": "Jodhpur",
            "state": "Rajasthan",
            "pincode": "342001",
        },
    }
    co1 = client.post("/orders/checkout", json=checkout_payload, headers=cust_headers)
    assert co1.status_code == 201, co1.text
    order = co1.json()
    assert order["subtotal"] == 600.0
    assert order["delivery_fee"] == 0.0
    assert order["amount"] == 600.0
    assert order["payment_method"] == "cod"
    assert order["payment_status"] == "Pending"
    assert order["status"] == "Confirmed"

    # Verify stock decremented from 5 to 3
    p_after = client.get(f"/products/{test_pid}").json()
    assert p_after["stock"] == 3

    # Duplicate submission with SAME idempotency_key must NOT create duplicate order or reduce stock again
    co2 = client.post("/orders/checkout", json=checkout_payload, headers=cust_headers)
    assert co2.status_code == 201
    assert co2.json()["order_id"] == order["order_id"]
    assert client.get(f"/products/{test_pid}").json()["stock"] == 3

    # Attempt to oversell (request qty 4 when only 3 left) -> 400 and stock untouched
    co_fail = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": test_pid, "quantity": 4}],
            "shipping_address": checkout_payload["shipping_address"],
        },
        headers=cust_headers,
    )
    assert co_fail.status_code == 400
    assert client.get(f"/products/{test_pid}").json()["stock"] == 3

    # Cancel order -> restores stock from 3 back to 5
    cancel1 = client.post(f"/orders/{order['order_id']}/cancel", headers=cust_headers)
    assert cancel1.status_code == 200
    assert cancel1.json()["status"] == "Cancelled"
    assert client.get(f"/products/{test_pid}").json()["stock"] == 5

    # Idempotent double cancel does NOT double-restore stock
    cancel2 = client.post(f"/orders/{order['order_id']}/cancel", headers=cust_headers)
    assert cancel2.status_code == 200
    assert client.get(f"/products/{test_pid}").json()["stock"] == 5

    # Non-COD online checkout rejected & legacy /orders/payment/verify disabled (Online Payment is DEMO MODE only)
    co_online = client.post(
        "/orders/checkout",
        json={
            "payment_method": "upi",
            "items": [{"product_id": test_pid, "quantity": 1}],
            "shipping_address": checkout_payload["shipping_address"],
        },
        headers=cust_headers,
    )
    assert co_online.status_code == 400
    assert client.get(f"/products/{test_pid}").json()["stock"] == 5

    # Small COD order (< 499) verifies delivery fee calculation and disabled /payment/verify protection
    co_small_cod = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": test_pid, "quantity": 1}],
            "shipping_address": checkout_payload["shipping_address"],
        },
        headers=cust_headers,
    )
    assert co_small_cod.status_code == 201
    small_oid = co_small_cod.json()["order_id"]
    assert co_small_cod.json()["payment_status"] == "Pending"
    assert co_small_cod.json()["delivery_fee"] == 49.0  # 300 < 499 => +49 delivery
    assert co_small_cod.json()["amount"] == 349.0

    bad_verify = client.post(
        "/orders/payment/verify",
        json={
            "order_id": small_oid,
            "gateway_order_id": "demo_order_1",
            "gateway_payment_id": "demo_pay_1",
            "gateway_signature": "fake_sig",
        },
        headers=cust_headers,
    )
    assert bad_verify.status_code == 400
    assert client.get(f"/orders/{small_oid}", headers=cust_headers).json()["payment_status"] == "Pending"


def test_admin_dashboard_products_orders_transitions_and_customers(client):
    _, admin_headers = _login_admin(client)
    cust_data, cust_headers = _register_and_get_headers(client, "admintest")
    cid = cust_data["customer"]["customer_id"]

    # Dashboard returns live counts
    dash = client.get("/admin/dashboard", headers=admin_headers)
    assert dash.status_code == 200
    djson = dash.json()
    assert djson["total_products"] >= 100
    assert djson["total_orders"] >= 50
    assert djson["total_revenue"] > 0

    # Admin create, update price/stock, deactivate product
    created = client.post(
        "/admin/products",
        json={
            "name": "Admin Created Smart Lamp",
            "category": "Home",
            "price": 1200.0,
            "mrp": 1500.0,
            "stock": 4,
            "returnable": True,
        },
        headers=admin_headers,
    )
    assert created.status_code == 201
    pid = created.json()["product_id"]

    stock_upd = client.patch(f"/admin/products/{pid}/stock", json={"stock": 12}, headers=admin_headers)
    assert stock_upd.status_code == 200
    assert stock_upd.json()["stock"] == 12

    # Place order by customer and drive admin status transitions
    order_res = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": pid, "quantity": 1}],
            "shipping_address": {
                "full_name": "Admin Flow Customer",
                "phone": "9876543210",
                "address_line1": "21 Sardarpura",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342003",
            },
        },
        headers=cust_headers,
    )
    assert order_res.status_code == 201
    oid = order_res.json()["order_id"]

    # Valid transition Confirmed -> Shipped with tracking
    s1 = client.patch(
        f"/admin/orders/{oid}/status",
        json={"status": "Shipped", "courier_name": "Delhivery", "tracking_number": "DL998877"},
        headers=admin_headers,
    )
    assert s1.status_code == 200
    assert s1.json()["status"] == "Shipped"
    assert s1.json()["tracking_number"] == "DL998877"

    # Shipped -> Out for Delivery -> Delivered
    assert client.patch(f"/admin/orders/{oid}/status", json={"status": "Out for Delivery"}, headers=admin_headers).status_code == 200
    delivered = client.patch(f"/admin/orders/{oid}/status", json={"status": "Delivered"}, headers=admin_headers)
    assert delivered.status_code == 200
    assert delivered.json()["payment_status"] == "Paid"  # COD becomes Paid upon delivery

    # Invalid transition Delivered -> Pending rejected (400)
    invalid_trans = client.patch(f"/admin/orders/{oid}/status", json={"status": "Pending"}, headers=admin_headers)
    assert invalid_trans.status_code == 400

    # Deactivate product safely (preserves historical order foreign key & hides from storefront)
    deact = client.delete(f"/admin/products/{pid}", headers=admin_headers)
    assert deact.status_code == 200
    assert deact.json()["action"] == "deactivated"
    assert client.get(f"/products/{pid}").status_code == 404

    # Admin customer search, orders view, and disable/re-enable account
    cust_list = client.get(f"/admin/customers?query={cid}", headers=admin_headers)
    assert cust_list.status_code == 200
    assert any(c["customer_id"] == cid and c["order_count"] >= 1 for c in cust_list.json())

    # Disable customer -> existing token & login rejected (403)
    dis = client.patch(f"/admin/customers/{cid}/status", json={"is_active": False}, headers=admin_headers)
    assert dis.status_code == 200
    assert client.get("/auth/me", headers=cust_headers).status_code == 403

    # Self-disable admin prevented
    self_dis = client.patch("/admin/customers/CUST102/status", json={"is_active": False}, headers=admin_headers)
    assert self_dis.status_code == 400

    # Re-enable customer
    ena = client.patch(f"/admin/customers/{cid}/status", json={"is_active": True}, headers=admin_headers)
    assert ena.status_code == 200
