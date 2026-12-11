from sqlalchemy.dialects import postgresql
from sqlalchemy.pool import QueuePool
from sqlalchemy.schema import CreateIndex, CreateTable

from app.core.database import (
    DEFAULT_DB_URL,
    Base,
    build_postgres_connect_args,
    create_configured_engine,
    is_postgres_url,
    is_sqlite_url,
    normalize_database_url,
    resolve_database_url,
)
from app.routers.orders import build_atomic_stock_decrement_stmt
from app.services.seed_data import _ddl_type_for_dialect


def test_postgres_url_normalization_and_ssl_configuration(monkeypatch):
    legacy = "postgres://demo_user:StrongPass123@ep-demo-pooler.ap-southeast-1.aws.neon.tech/neondb"
    normalized = normalize_database_url(legacy)
    assert normalized.startswith("postgresql+psycopg://")
    assert is_postgres_url(normalized) is True
    assert is_sqlite_url(normalized) is False

    std = "postgresql://demo_user:StrongPass123@ep-demo-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
    assert normalize_database_url(std).startswith("postgresql+psycopg://")

    monkeypatch.setenv("DATABASE_URL", legacy)
    assert resolve_database_url().startswith("postgresql+psycopg://")
    monkeypatch.delenv("DATABASE_URL", raising=False)
    assert resolve_database_url() == DEFAULT_DB_URL

    # Remote Neon URL without sslmode automatically enforces sslmode=require
    remote_args = build_postgres_connect_args(normalized)
    assert remote_args["sslmode"] == "require"
    assert remote_args["connect_timeout"] == 10

    # URL already specifying sslmode respects existing query setting
    explicit_args = build_postgres_connect_args(std)
    assert "sslmode" not in explicit_args


def test_postgres_engine_pooling_and_full_schema_ddl_compilation():
    neon_like_url = "postgres://demo_user:StrongPass123@ep-demo-pooler.ap-southeast-1.aws.neon.tech/neondb"
    pg_engine = create_configured_engine(neon_like_url)

    assert pg_engine.dialect.name == "postgresql"
    assert pg_engine.driver == "psycopg"
    assert isinstance(pg_engine.pool, QueuePool)
    assert pg_engine.pool.size() == 5
    assert pg_engine.pool._max_overflow == 5
    assert pg_engine.pool._recycle == 300
    assert pg_engine.pool._pre_ping is True
    assert "StrongPass123" not in pg_engine.url.render_as_string(hide_password=True)

    pg_dialect = postgresql.dialect()
    compiled_tables = []
    compiled_indexes = []
    for tbl in Base.metadata.sorted_tables:
        ddl = str(CreateTable(tbl).compile(dialect=pg_dialect))
        assert "DATETIME" not in ddl.upper()
        compiled_tables.append(tbl.name)
        for idx in tbl.indexes:
            idx_ddl = str(CreateIndex(idx).compile(dialect=pg_dialect))
            assert idx_ddl.startswith(("CREATE INDEX ", "CREATE UNIQUE INDEX "))
            compiled_indexes.append(idx.name)

    assert len(compiled_tables) == 34
    for expected_tbl in ("roles", "permissions", "role_permissions", "staff_members", "inventory_movements", "security_audit_logs"):
        assert expected_tbl in compiled_tables
    assert "ix_orders_payment" in compiled_indexes
    assert "ix_tickets_cust_status" in compiled_indexes
    assert "ix_wa_msg_dir_created" in compiled_indexes
    pg_engine.dispose()


def test_checkout_stock_update_and_migration_ddl_are_postgres_safe():
    stmt = build_atomic_stock_decrement_stmt("PRD101", 2)
    compiled_pg = str(stmt.compile(dialect=postgresql.dialect()))
    # Must emit proper boolean predicate rather than SQLite integer equality `is_active = 1`
    assert "is_active = 1" not in compiled_pg
    assert "is_active is true" in compiled_pg.lower()

    assert _ddl_type_for_dialect("bool_true", "postgresql") == "BOOLEAN DEFAULT TRUE"
    assert _ddl_type_for_dialect("bool_false", "postgresql") == "BOOLEAN DEFAULT FALSE"
    assert _ddl_type_for_dialect("datetime", "postgresql") == "TIMESTAMP"
    assert _ddl_type_for_dialect("float", "postgresql") == "DOUBLE PRECISION"
    assert _ddl_type_for_dialect("bool_true", "sqlite") == "BOOLEAN DEFAULT 1"
    assert _ddl_type_for_dialect("datetime", "sqlite") == "DATETIME"


def test_verify_postgres_cleanup_on_success_and_no_double_restore(client):
    from app.core.database import Base
    from app.models import (
        AuditLog,
        CartItem,
        Customer,
        Order,
        OrderItem,
        Payment,
        Product,
        WhatsAppMessage,
        WhatsAppNotificationLog,
    )
    from scripts.verify_postgres_db import (
        cleanup_verification_artifacts,
        run_verification_with_cleanup,
    )
    from tests.conftest import TestingSessionLocal, test_engine

    # Create an unrelated earlier-run customer to ensure cleanup strictly isolates the current run
    db = TestingSessionLocal()
    earlier_cid = "CUSTEARLIER1"
    if not db.query(Customer).filter(Customer.customer_id == earlier_cid).first():
        db.add(
            Customer(
                customer_id=earlier_cid,
                name="Earlier Runner",
                phone="9876500000",
                email="pgtest_earlier_run@example.com",
                role="customer",
                is_active=True,
            )
        )
        db.commit()
    before_stock = int(db.query(Product).filter(Product.product_id == "PRD101").first().stock)
    db.close()

    try:
        result = run_verification_with_cleanup(
            client=client,
            session_factory=TestingSessionLocal,
            db_engine=test_engine,
            base_metadata=Base.metadata,
            require_postgres=False,
        )
        state = result["state"]
        cleanup = result["cleanup"]

        assert cleanup["customer_deleted"] == 1
        assert cleanup["order_deleted"] == 1
        assert cleanup["stock_restored_qty"] == 1
        assert state.stock_restored is True

        # Calling cleanup a second time must never double-restore stock
        second_cleanup = cleanup_verification_artifacts(TestingSessionLocal, state)
        assert second_cleanup["customer_deleted"] == 0
        assert second_cleanup["order_deleted"] == 0
        assert second_cleanup["stock_restored_qty"] == 0

        check_db = TestingSessionLocal()
        try:
            assert int(check_db.query(Product).filter(Product.product_id == "PRD101").first().stock) == before_stock
            assert check_db.query(Customer).filter(Customer.customer_id == state.customer_id).first() is None
            assert check_db.query(Order).filter(Order.order_id == state.order_id).first() is None
            assert check_db.query(OrderItem).filter(OrderItem.order_id == state.order_id).count() == 0
            assert check_db.query(Payment).filter(Payment.order_id == state.order_id).count() == 0
            assert check_db.query(CartItem).filter(CartItem.customer_id == state.customer_id).count() == 0
            assert check_db.query(AuditLog).filter(AuditLog.customer_id == state.customer_id).count() == 0
            assert check_db.query(WhatsAppMessage).filter(WhatsAppMessage.customer_id == state.customer_id).count() == 0
            assert (
                check_db.query(WhatsAppNotificationLog)
                .filter(WhatsAppNotificationLog.order_id == state.order_id)
                .count()
                == 0
            )
            # Demo records and earlier synthetic records must remain untouched
            assert check_db.query(Customer).filter(Customer.customer_id == "CUST101").first() is not None
            assert check_db.query(Order).filter(Order.order_id == "ORD1001").first() is not None
            assert check_db.query(Customer).filter(Customer.customer_id == earlier_cid).first() is not None
        finally:
            check_db.close()
    finally:
        cleanup_db = TestingSessionLocal()
        cleanup_db.query(Customer).filter(Customer.customer_id == earlier_cid).delete(synchronize_session=False)
        cleanup_db.commit()
        cleanup_db.close()


def test_verify_postgres_cleanup_on_failure_and_preserves_primary_error(client, capsys):
    import pytest
    from app.core.database import Base
    from app.models import Customer, Order, Payment, Product
    from scripts.verify_postgres_db import run_verification_with_cleanup
    from tests.conftest import TestingSessionLocal, test_engine

    db = TestingSessionLocal()
    before_stock = int(db.query(Product).filter(Product.product_id == "PRD101").first().stock)
    db.close()

    captured_state = {}

    def fail_after_checkout(state):
        captured_state["state"] = state
        raise AssertionError("simulated post-checkout failure")

    with pytest.raises(AssertionError, match="simulated post-checkout failure"):
        run_verification_with_cleanup(
            client=client,
            session_factory=TestingSessionLocal,
            db_engine=test_engine,
            base_metadata=Base.metadata,
            require_postgres=False,
            post_checkout_hook=fail_after_checkout,
        )

    failed_state = captured_state["state"]
    assert failed_state.stock_restored is True

    check_db = TestingSessionLocal()
    try:
        assert int(check_db.query(Product).filter(Product.product_id == "PRD101").first().stock) == before_stock
        assert check_db.query(Customer).filter(Customer.customer_id == failed_state.customer_id).first() is None
        assert check_db.query(Order).filter(Order.order_id == failed_state.order_id).first() is None
        assert check_db.query(Payment).filter(Payment.order_id == failed_state.order_id).count() == 0
    finally:
        check_db.close()

    # If cleanup itself errors during a primary failure, original failure must still propagate
    captured_broken = {}

    def fail_primary(state):
        captured_broken["state"] = state
        raise AssertionError("primary verification failure")

    def broken_cleanup(_sf, _state):
        raise RuntimeError("simulated cleanup error")

    with pytest.raises(AssertionError, match="primary verification failure"):
        run_verification_with_cleanup(
            client=client,
            session_factory=TestingSessionLocal,
            db_engine=test_engine,
            base_metadata=Base.metadata,
            require_postgres=False,
            post_checkout_hook=fail_primary,
            cleanup_fn=broken_cleanup,
        )

    err_out = capsys.readouterr().err
    assert "[CLEANUP ERROR]" in err_out
    assert "simulated cleanup error" in err_out

    # Clean up the leftover synthetic record from the intentionally broken_cleanup test case
    from scripts.verify_postgres_db import cleanup_verification_artifacts

    cleanup_summary = cleanup_verification_artifacts(TestingSessionLocal, captured_broken["state"])
    assert cleanup_summary["customer_deleted"] == 1
    assert cleanup_summary["order_deleted"] == 1
    assert cleanup_summary["stock_restored_qty"] == 1
