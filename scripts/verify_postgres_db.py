"""
Isolated Live PostgreSQL / Neon End-to-End Verification Script.
Usage (against an isolated test PostgreSQL / Neon branch DB — NEVER production):
  set TEST_POSTGRES_URL=postgresql://USER:PASS@HOST/neondb?sslmode=require
  python scripts/verify_postgres_db.py
"""

import os
import sys
import uuid

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

pg_url = (os.getenv("TEST_POSTGRES_URL") or "").strip()
if not pg_url or pg_url.startswith("sqlite"):
    print("Set TEST_POSTGRES_URL to an isolated PostgreSQL/Neon test URL before running.")
    sys.exit(2)

# Configure DATABASE_URL to the isolated test DB before importing app.main
os.environ["DATABASE_URL"] = pg_url

from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy import inspect, text  # noqa: E402
from app.core.database import Base, SessionLocal, engine  # noqa: E402
from app.main import app  # noqa: E402
from app.models import Product  # noqa: E402


def main():
    print("Verifying isolated PostgreSQL database connection...")
    assert engine.dialect.name == "postgresql", f"Expected postgresql dialect, got {engine.dialect.name}"
    with engine.connect() as conn:
        assert conn.execute(text("SELECT 1")).scalar() == 1

    insp = inspect(engine)
    tables = set(insp.get_table_names())
    expected = set(Base.metadata.tables.keys())
    assert expected.issubset(tables), f"Missing tables: {expected - tables}"
    print(f"[PASS] Schema initialized cleanly ({len(expected)} tables verified)")

    # Verify rollback safety directly in PostgreSQL
    db = SessionLocal()
    before_stock = int(db.query(Product).filter(Product.product_id == "PRD101").first().stock)
    try:
        db.query(Product).filter(Product.product_id == "PRD101").update({"stock": before_stock + 99})
        db.rollback()
        after_stock = int(db.query(Product).filter(Product.product_id == "PRD101").first().stock)
        assert after_stock == before_stock
    finally:
        db.close()
    print("[PASS] Transaction rollback verified cleanly")

    client = TestClient(app)

    assert client.get("/health").status_code == 200
    print("[PASS] /health returned HTTP 200")

    products = client.get("/products").json()
    assert len(products) >= 100
    search_hits = client.get("/products/search?query=headphones").json()
    assert len(search_hits) >= 1
    print(f"[PASS] Catalog ({len(products)} SKUs) and search ({len(search_hits)} hits) verified")

    uniq = uuid.uuid4().hex[:6]
    reg = client.post(
        "/auth/register",
        json={
            "name": "PG Tester",
            "email": f"pgtest_{uniq}@example.com",
            "phone": "9876543210",
            "password": "StrongPassword@123",
        },
    )
    assert reg.status_code == 201, reg.text
    token = reg.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    login_res = client.post(
        "/auth/login",
        json={"identifier": f"pgtest_{uniq}@example.com", "password": "StrongPassword@123"},
    )
    assert login_res.status_code == 200
    print("[PASS] Registration & JWT login verified")

    cart_res = client.post("/cart/items", json={"product_id": "PRD101", "quantity": 1}, headers=headers)
    assert cart_res.status_code in (200, 201)

    chk = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": f"pg-idem-{uniq}",
            "shipping_address": {
                "full_name": "PG Tester",
                "phone": "9876543210",
                "address_line1": "12 MG Road",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342001",
            },
        },
        headers=headers,
    )
    assert chk.status_code == 201, chk.text
    oid = chk.json()["order_id"]

    hist = client.get("/orders", headers=headers)
    assert hist.status_code == 200 and any(o["order_id"] == oid for o in hist.json())
    print(f"[PASS] Cart, COD checkout ({oid}), and order history verified")

    rec = client.post("/ai/recommendations", json={"query": "headphones under 5000", "limit": 3})
    assert rec.status_code == 200
    rec_items = rec.json().get("items", [])
    assert len(rec_items) >= 1
    assert all(p["price"] <= 5000 and p["stock"] > 0 for p in rec_items)
    print(f"[PASS] AI recommendations verified ({len(rec_items)} items)")

    adm_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    adm_login = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": adm_pw})
    assert adm_login.status_code == 200
    adm_hdr = {"Authorization": f"Bearer {adm_login.json()['access_token']}"}
    assert client.get("/admin/dashboard", headers=adm_hdr).status_code == 200
    print("[PASS] Admin dashboard verified")
    print("All isolated PostgreSQL verification checks PASSED.")


if __name__ == "__main__":
    main()
