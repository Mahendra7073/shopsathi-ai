import uuid

from tests.test_phase2_ecommerce import _login_admin, _register_and_get_headers


def _sample_address():
    return {
        "full_name": "COD Demo Tester",
        "phone": "9876501122",
        "address_line1": "21 Sardarpura C Road",
        "city": "Jodhpur",
        "state": "Rajasthan",
        "pincode": "342001",
    }


def test_cod_checkout_inventory_and_admin_collection(client):
    _, cust_headers = _register_and_get_headers(client, "codcust")
    _, admin_headers = _login_admin(client)

    prod = client.post(
        "/admin/products",
        json={
            "name": "COD Verified Kettle",
            "category": "Home",
            "price": 1200.0,
            "mrp": 1500.0,
            "stock": 6,
            "returnable": True,
        },
        headers=admin_headers,
    )
    assert prod.status_code == 201
    pid = prod.json()["product_id"]

    co = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"cod-idem-{uuid.uuid4().hex}",
            "items": [{"product_id": pid, "quantity": 2}],
            "shipping_address": _sample_address(),
        },
        headers=cust_headers,
    )
    assert co.status_code == 201, co.text
    order = co.json()
    oid = order["order_id"]
    assert order["payment_method"] == "cod"
    assert order["payment_status"] == "Pending"
    assert order["status"] == "Confirmed"
    assert order["amount"] == 2400.0
    assert client.get(f"/products/{pid}").json()["stock"] == 4

    # Regular customer cannot mark COD collected
    unauth_collect = client.patch(
        f"/admin/orders/{oid}/payment",
        json={"payment_status": "Paid"},
        headers=cust_headers,
    )
    assert unauth_collect.status_code == 403

    # Admin marks COD collected
    collect = client.patch(
        f"/admin/orders/{oid}/payment",
        json={"payment_status": "Paid", "note": "Cash received by courier"},
        headers=admin_headers,
    )
    assert collect.status_code == 200, collect.text
    assert collect.json()["payment_status"] == "Paid"
    assert client.get(f"/orders/{oid}", headers=cust_headers).json()["payment_status"] == "Paid"

    # Admin filters COD Paid orders
    filtered = client.get("/admin/orders?payment_method=cod&payment_status=Paid", headers=admin_headers)
    assert filtered.status_code == 200
    assert any(o["order_id"] == oid for o in filtered.json()["items"])

    # Reset back to Pending and cancel -> restores stock and blocks subsequent Paid marking
    reset_pending = client.patch(
        f"/admin/orders/{oid}/payment",
        json={"payment_status": "Pending"},
        headers=admin_headers,
    )
    assert reset_pending.status_code == 200
    assert reset_pending.json()["payment_status"] == "Pending"

    cancel_res = client.post(f"/orders/{oid}/cancel", headers=cust_headers)
    assert cancel_res.status_code == 200
    assert client.get(f"/products/{pid}").json()["stock"] == 6

    blocked_collect = client.patch(
        f"/admin/orders/{oid}/payment",
        json={"payment_status": "Paid"},
        headers=admin_headers,
    )
    assert blocked_collect.status_code == 400


def test_demo_online_payment_isolation_no_fake_paid_and_no_credentials(client):
    _, cust1_headers = _register_and_get_headers(client, "democust1")
    _, cust2_headers = _register_and_get_headers(client, "democust2")
    _, admin_headers = _login_admin(client)

    mode_res = client.get("/payments/mode")
    assert mode_res.status_code == 200
    assert mode_res.json()["functional_methods"] == ["cod"]
    assert mode_res.json()["online_payment_mode"] == "DEMO_ONLY"
    assert mode_res.json()["external_gateway_connected"] is False

    # Place a Pending COD order to confirm demo simulations NEVER touch real orders
    co = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": _sample_address(),
        },
        headers=cust1_headers,
    )
    assert co.status_code == 201
    real_oid = co.json()["order_id"]
    assert co.json()["payment_status"] == "Pending"

    dash_before = client.get("/admin/dashboard", headers=admin_headers).json()

    # Forbidden sensitive fields must be rejected (extra="forbid" -> 422)
    cred_res = client.post(
        "/payments/demo/simulate",
        json={
            "channel": "demo_card",
            "outcome": "success",
            "amount": 4999.0,
            "card_number": "4111111111111111",
            "cvv": "123",
        },
        headers=cust1_headers,
    )
    assert cred_res.status_code == 422

    # Demo success simulation
    sim_ok = client.post(
        "/payments/demo/simulate",
        json={"channel": "demo_upi", "outcome": "success", "amount": 99999.0},
        headers=cust1_headers,
    )
    assert sim_ok.status_code == 201, sim_ok.text
    sdata = sim_ok.json()
    assert sdata["mode"] == "DEMO_MODE"
    assert sdata["is_real_payment"] is False
    assert sdata["order_marked_paid"] is False
    assert sdata["simulated_outcome"] == "DEMO_SUCCESS"
    assert "no real money" in sdata["disclaimer"].lower()

    # Demo failure simulation
    sim_fail = client.post(
        "/payments/demo/simulate",
        json={"channel": "demo_netbanking", "outcome": "failed", "amount": 5000.0},
        headers=cust1_headers,
    )
    assert sim_fail.status_code == 201
    assert sim_fail.json()["simulated_outcome"] == "DEMO_FAILED"
    assert sim_fail.json()["order_marked_paid"] is False

    # Real order stays Pending
    assert client.get(f"/orders/{real_oid}", headers=cust1_headers).json()["payment_status"] == "Pending"

    # Admin dashboard revenue & COD collected MUST NOT include ₹99,999 demo amount
    dash_after = client.get("/admin/dashboard", headers=admin_headers).json()
    assert dash_after["cod_collected_amount"] == dash_before["cod_collected_amount"]
    assert dash_after["total_revenue"] == dash_before["total_revenue"]
    assert dash_after["demo_attempts_total"] == dash_before["demo_attempts_total"] + 2
    assert dash_after["demo_success_count"] == dash_before["demo_success_count"] + 1
    assert dash_after["demo_failed_count"] == dash_before["demo_failed_count"] + 1

    # Admin payments overview isolates real COD from demo telemetry
    ov = client.get("/admin/payments/overview", headers=admin_headers)
    assert ov.status_code == 200
    ov_json = ov.json()
    assert ov_json["real_cod"]["active_payment_method"] == "cod"
    assert ov_json["demo_online"]["excluded_from_revenue"] is True
    assert ov_json["demo_online"]["external_gateway_connected"] is False
    assert any(a["attempt_id"] == sdata["attempt_id"] for a in ov_json["demo_online"]["recent_attempts"])

    # Customer isolation on /payments/demo/attempts
    cust2_attempts = client.get("/payments/demo/attempts", headers=cust2_headers).json()
    assert not any(a["attempt_id"] == sdata["attempt_id"] for a in cust2_attempts)

    # Non-COD real checkouts & fake verify rejected
    for method in ("upi", "card", "razorpay", "demo_online"):
        rej = client.post(
            "/orders/checkout",
            json={
                "payment_method": method,
                "items": [{"product_id": "PRD101", "quantity": 1}],
                "shipping_address": _sample_address(),
            },
            headers=cust1_headers,
        )
        assert rej.status_code == 400

    verify_rej = client.post(
        "/orders/payment/verify",
        json={
            "order_id": real_oid,
            "gateway_order_id": "x",
            "gateway_payment_id": "y",
            "gateway_signature": "z",
        },
        headers=cust1_headers,
    )
    assert verify_rej.status_code == 400
    assert client.get(f"/orders/{real_oid}", headers=cust1_headers).json()["payment_status"] == "Pending"
