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


def test_fresh_demo_seed_payment_consistency_and_idempotency(tmp_path):
    from sqlalchemy import create_engine
    from sqlalchemy.dialects import postgresql
    from sqlalchemy.orm import sessionmaker
    from sqlalchemy.schema import CreateTable

    from app.core.database import Base
    from app.models import Customer, Order, Payment
    from app.services.seed_data import seed_db

    # Verify Payment table DDL compiles cleanly for PostgreSQL
    pg_ddl = str(CreateTable(Payment.__table__).compile(dialect=postgresql.dialect()))
    assert "UNIQUE (order_id)" in pg_ddl
    assert "ON DELETE CASCADE" in pg_ddl

    fresh_db_path = tmp_path / "fresh_seed.db"
    fresh_engine = create_engine(f"sqlite:///{fresh_db_path}", connect_args={"check_same_thread": False})
    FreshSession = sessionmaker(autocommit=False, autoflush=False, bind=fresh_engine)

    try:
        sess1 = FreshSession()
        seed_db(db_engine=fresh_engine, db_session=sess1)
        sess1.close()

        check_db = FreshSession()
        try:
            orders = check_db.query(Order).all()
            payments = check_db.query(Payment).all()
            assert len(orders) == 52
            assert len(payments) == 52

            pay_by_oid = {p.order_id: p for p in payments}
            assert len(pay_by_oid) == 52
            for o in orders:
                p = pay_by_oid[o.order_id]
                assert p.provider == "cod"
                assert p.method == "cod"
                assert p.amount == float(o.amount)
                assert p.status == o.payment_status
                assert p.transaction_ref == f"COD-{o.order_id}"

            assert pay_by_oid["ORD1001"].status == "Pending"
            assert pay_by_oid["ORD1002"].status == "Paid"
            assert pay_by_oid["ORD1048"].status == "Refunded"
        finally:
            check_db.close()

        # Re-running seed_db() on already-seeded DB must be idempotent (no duplicates)
        sess2 = FreshSession()
        seed_db(db_engine=fresh_engine, db_session=sess2)
        sess2.close()

        recheck_db = FreshSession()
        try:
            assert recheck_db.query(Order).count() == 52
            assert recheck_db.query(Payment).count() == 52
        finally:
            recheck_db.close()
    finally:
        fresh_engine.dispose()

    # Existing populated DB without Payment rows must NOT be automatically backfilled on startup
    existing_db_path = tmp_path / "existing_prod_like.db"
    existing_engine = create_engine(f"sqlite:///{existing_db_path}", connect_args={"check_same_thread": False})
    ExistingSession = sessionmaker(autocommit=False, autoflush=False, bind=existing_engine)
    try:
        Base.metadata.create_all(bind=existing_engine)
        es = ExistingSession()
        es.add(
            Customer(
                customer_id="CUST901",
                name="Existing Prod Customer",
                phone="9876540000",
                email="existing.prod@example.com",
                role="customer",
                is_active=True,
            )
        )
        es.add(
            Order(
                order_id="ORD9001",
                customer_id="CUST901",
                product_id="PRD101",
                quantity=1,
                amount=4999.0,
                status="Confirmed",
                payment_method="cod",
                payment_status="Pending",
            )
        )
        es.commit()
        es.close()

        es_seed = ExistingSession()
        seed_db(db_engine=existing_engine, db_session=es_seed)
        es_seed.close()

        verify_es = ExistingSession()
        try:
            assert verify_es.query(Order).filter(Order.order_id == "ORD9001").first() is not None
            assert verify_es.query(Payment).count() == 0
        finally:
            verify_es.close()
    finally:
        existing_engine.dispose()


def test_payment_lifecycle_checkout_delivered_cancel_and_demo_isolation(client):
    from app.models import DemoPaymentAttempt, Payment
    from tests.conftest import TestingSessionLocal

    _, cust_headers = _register_and_get_headers(client, "paylifecycle")
    _, admin_headers = _login_admin(client)

    # 1. COD checkout creates exactly one Pending Payment row
    co1 = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"pay-life-1-{uuid.uuid4().hex}",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": _sample_address(),
        },
        headers=cust_headers,
    )
    assert co1.status_code == 201, co1.text
    oid1 = co1.json()["order_id"]

    db = TestingSessionLocal()
    try:
        rows1 = db.query(Payment).filter(Payment.order_id == oid1).all()
        assert len(rows1) == 1
        assert rows1[0].status == "Pending"
        assert rows1[0].provider == "cod"
        assert rows1[0].method == "cod"
        assert rows1[0].transaction_ref == f"COD-{oid1}"
        assert rows1[0].amount == co1.json()["amount"]
    finally:
        db.close()

    # 2. Admin Delivered updates existing Payment row to Paid without duplicates
    for next_status in ("Shipped", "Out for Delivery", "Delivered"):
        st_res = client.patch(
            f"/admin/orders/{oid1}/status",
            json={"status": next_status},
            headers=admin_headers,
        )
        assert st_res.status_code == 200, st_res.text

    db = TestingSessionLocal()
    try:
        rows1_after = db.query(Payment).filter(Payment.order_id == oid1).all()
        assert len(rows1_after) == 1
        assert rows1_after[0].status == "Paid"
    finally:
        db.close()

    # 3. Admin Delivered on an order missing a Payment row creates exactly one Paid Payment row
    co2 = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"pay-life-2-{uuid.uuid4().hex}",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": _sample_address(),
        },
        headers=cust_headers,
    )
    assert co2.status_code == 201
    oid2 = co2.json()["order_id"]

    # Simulate a legacy/unseeded COD order lacking a Payment row
    db = TestingSessionLocal()
    try:
        db.query(Payment).filter(Payment.order_id == oid2).delete(synchronize_session=False)
        db.commit()
        assert db.query(Payment).filter(Payment.order_id == oid2).count() == 0
    finally:
        db.close()

    for next_status in ("Shipped", "Delivered"):
        st_res2 = client.patch(
            f"/admin/orders/{oid2}/status",
            json={"status": next_status},
            headers=admin_headers,
        )
        assert st_res2.status_code == 200, st_res2.text
    assert st_res2.json()["payment_status"] == "Paid"

    db = TestingSessionLocal()
    try:
        rows2 = db.query(Payment).filter(Payment.order_id == oid2).all()
        assert len(rows2) == 1
        assert rows2[0].status == "Paid"
        assert rows2[0].transaction_ref == f"COD-{oid2}"
    finally:
        db.close()

    # 4. Cancellation updates Pending Payment -> Cancelled, and Paid Payment -> Refunded
    co3 = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"pay-life-3-{uuid.uuid4().hex}",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": _sample_address(),
        },
        headers=cust_headers,
    )
    oid3 = co3.json()["order_id"]
    assert client.post(f"/orders/{oid3}/cancel", headers=cust_headers).status_code == 200

    co4 = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"pay-life-4-{uuid.uuid4().hex}",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": _sample_address(),
        },
        headers=cust_headers,
    )
    oid4 = co4.json()["order_id"]
    assert (
        client.patch(
            f"/admin/orders/{oid4}/payment",
            json={"payment_status": "Paid"},
            headers=admin_headers,
        ).status_code
        == 200
    )
    assert client.post(f"/orders/{oid4}/cancel", headers=cust_headers).status_code == 200

    db = TestingSessionLocal()
    try:
        p3 = db.query(Payment).filter(Payment.order_id == oid3).all()
        p4 = db.query(Payment).filter(Payment.order_id == oid4).all()
        assert len(p3) == 1 and p3[0].status == "Cancelled"
        assert len(p4) == 1 and p4[0].status == "Refunded"

        # 5. Demo online payment must NOT create any row in real payments table
        real_pay_before = db.query(Payment).count()
        demo_before = db.query(DemoPaymentAttempt).count()
    finally:
        db.close()

    demo_res = client.post(
        "/payments/demo/simulate",
        json={"channel": "demo_upi", "outcome": "success", "amount": 2500.0},
        headers=cust_headers,
    )
    assert demo_res.status_code == 201

    db = TestingSessionLocal()
    try:
        assert db.query(Payment).count() == real_pay_before
        assert db.query(DemoPaymentAttempt).count() == demo_before + 1
    finally:
        db.close()
