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

    assert len(compiled_tables) == 19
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
