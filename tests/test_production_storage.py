import os
import pytest
from sqlalchemy import text
from sqlalchemy.orm import sessionmaker

from app.core.database import (
    Base,
    DEFAULT_DB_URL,
    create_configured_engine,
    ensure_sqlite_directory,
    extract_sqlite_file_path,
    resolve_database_url,
)
from app.core.security import validate_production_security
from app.main import parse_allowed_origins
from app.models import Customer, Order, Product
from app.services.seed_data import seed_db


def test_persistent_database_path_resolution_and_directory_creation(tmp_path):
    assert extract_sqlite_file_path("sqlite:////var/data/shopsathi.db") == "/var/data/shopsathi.db"
    assert extract_sqlite_file_path("sqlite:///:memory:") is None

    nested_dir = tmp_path / "var" / "data"
    assert not nested_dir.exists()
    target_db = nested_dir / "shopsathi.db"
    db_url = f"sqlite:///{target_db.as_posix()}"

    created_dir = ensure_sqlite_directory(db_url)
    assert created_dir == str(nested_dir)
    assert nested_dir.exists()

    eng = create_configured_engine(db_url)
    with eng.connect() as conn:
        fk = conn.execute(text("PRAGMA foreign_keys;")).scalar()
        jm = conn.execute(text("PRAGMA journal_mode;")).scalar()
        bt = conn.execute(text("PRAGMA busy_timeout;")).scalar()
        assert fk == 1
        assert str(jm).lower() == "wal"
        assert bt == 5000
    eng.dispose()


def test_resolve_database_url_respects_override_and_default(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "sqlite:////var/data/shopsathi.db")
    assert resolve_database_url() == "sqlite:////var/data/shopsathi.db"
    monkeypatch.delenv("DATABASE_URL", raising=False)
    assert resolve_database_url() == DEFAULT_DB_URL


def test_existing_populated_db_with_under_50_orders_is_never_wiped(tmp_path):
    """Regression test: a production DB with < 50 real orders must NEVER be deleted on restart."""
    target_db = tmp_path / "persist" / "shopsathi.db"
    db_url = f"sqlite:///{target_db.as_posix()}"
    eng = create_configured_engine(db_url)
    Base.metadata.create_all(bind=eng)
    Session = sessionmaker(autocommit=False, autoflush=False, bind=eng)

    # Simulate an existing production database with 1 custom product, 1 real customer & 1 real order (< 50 orders)
    s1 = Session()
    s1.add(Product(
        product_id="PRD101",
        name="AirPro Wireless Headphones",
        category="Electronics",
        subcategory="Headphones",
        brand="SoundCore Demo",
        price=5432.0,
        mrp=5999.0,
        stock=14,
        returnable=True,
        is_active=True,
    ))
    s1.add(Customer(
        customer_id="CUST_REAL1",
        name="Real Shopper",
        phone="9123456789",
        email="real.shopper@example.com",
        role="customer",
        is_active=True,
    ))
    s1.add(Order(
        order_id="ORD_REAL1",
        customer_id="CUST_REAL1",
        product_id="PRD101",
        quantity=1,
        amount=5432.0,
        status="Confirmed",
        payment_method="cod",
        payment_status="Pending",
    ))
    s1.commit()
    s1.close()

    # Restart / re-run migrations and seed_db()
    s2 = Session()
    seed_db(db_engine=eng, db_session=s2)
    preserved_cust = s2.query(Customer).filter(Customer.customer_id == "CUST_REAL1").first()
    preserved_ord = s2.query(Order).filter(Order.order_id == "ORD_REAL1").first()
    preserved_prod = s2.query(Product).filter(Product.product_id == "PRD101").first()
    assert preserved_cust is not None and preserved_cust.email == "real.shopper@example.com"
    assert preserved_ord is not None and preserved_ord.amount == 5432.0
    assert preserved_prod is not None and preserved_prod.price == 5432.0
    # Missing catalog SKUs (e.g. PRD102..PRD200) are safely synced without touching existing records
    assert s2.query(Product).count() == 100
    assert s2.query(Order).count() == 1
    s2.close()
    eng.dispose()


def test_production_security_validation_and_cors(monkeypatch):
    monkeypatch.setenv("ENVIRONMENT", "production")
    monkeypatch.delenv("JWT_SECRET_KEY", raising=False)
    with pytest.raises(RuntimeError):
        validate_production_security()

    monkeypatch.setenv("JWT_SECRET_KEY", "replace_with_a_strong_random_secret_in_production")
    with pytest.raises(RuntimeError):
        validate_production_security()

    monkeypatch.setenv("JWT_SECRET_KEY", "A_Very_Strong_Random_Production_Secret_Key_2026_XYZ")
    validate_production_security()

    # Wildcard '*' is disallowed in production and restricts to configured production origin
    origins_wc, creds_wc = parse_allowed_origins("*", "production")
    assert "*" not in origins_wc
    assert origins_wc == ["https://shopsathi-ai.onrender.com"]
    assert creds_wc is True

    origins_mixed, creds_mixed = parse_allowed_origins("https://shopsathi-ai.onrender.com/,*", "production")
    assert origins_mixed == ["https://shopsathi-ai.onrender.com"]
    assert creds_mixed is True

    origins_empty, creds_empty = parse_allowed_origins("", "production")
    assert "*" not in origins_empty
    assert origins_empty == ["https://shopsathi-ai.onrender.com"]
    assert creds_empty is True

    # Local development preserves permissive CORS
    origins_dev, creds_dev = parse_allowed_origins("*", "development")
    assert origins_dev == ["*"]
    assert creds_dev is False

    # Middleware enforcement check for allowed vs rejected origins in production mode
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware
    from fastapi.testclient import TestClient

    prod_origins, prod_creds = parse_allowed_origins("*", "production")
    cors_app = FastAPI()
    cors_app.add_middleware(
        CORSMiddleware,
        allow_origins=prod_origins,
        allow_credentials=prod_creds,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @cors_app.get("/ping")
    def _ping():
        return {"ok": True}

    cors_client = TestClient(cors_app)
    allowed_res = cors_client.options(
        "/ping",
        headers={
            "Origin": "https://shopsathi-ai.onrender.com",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert allowed_res.headers.get("access-control-allow-origin") == "https://shopsathi-ai.onrender.com"

    for bad_origin in ("https://evil.example", "https://shopsathi-ai.onrender.com.evil.com"):
        rejected_res = cors_client.options(
            "/ping",
            headers={
                "Origin": bad_origin,
                "Access-Control-Request-Method": "GET",
            },
        )
        assert rejected_res.headers.get("access-control-allow-origin") is None


def test_disable_auto_seed_skips_demo_insertion(tmp_path, monkeypatch):
    monkeypatch.setenv("DISABLE_AUTO_SEED", "true")
    target_db = tmp_path / "empty" / "shopsathi.db"
    eng = create_configured_engine(f"sqlite:///{target_db.as_posix()}")
    Session = sessionmaker(autocommit=False, autoflush=False, bind=eng)
    s = Session()
    seed_db(db_engine=eng, db_session=s)
    assert s.query(Product).count() == 0
    assert s.query(Customer).count() == 0
    assert s.query(Order).count() == 0
    s.close()
    eng.dispose()
