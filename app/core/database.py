import os
from typing import Optional
from dotenv import load_dotenv
from sqlalchemy import create_engine, event
from sqlalchemy.engine.url import make_url
from sqlalchemy.orm import sessionmaker, declarative_base

load_dotenv()

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
APP_DIR = os.path.dirname(BASE_DIR)
PROJECT_ROOT = os.path.dirname(APP_DIR)
DEFAULT_DB_PATH = os.path.join(PROJECT_ROOT, "shopsathi.db")
DEFAULT_DB_URL = f"sqlite:///{DEFAULT_DB_PATH.replace('\\', '/')}"


def resolve_database_url(raw_url: Optional[str] = None) -> str:
    """Resolve database URL from explicit input, environment, or local project default."""
    candidate = (raw_url if raw_url is not None else os.getenv("DATABASE_URL", "")).strip()
    return candidate or DEFAULT_DB_URL


def extract_sqlite_file_path(db_url: str) -> Optional[str]:
    """Return local filesystem path for file-backed SQLite URLs, else None."""
    try:
        parsed = make_url(db_url)
    except Exception:
        return None
    if not parsed.drivername.startswith("sqlite"):
        return None
    db_file = parsed.database
    if not db_file or db_file == ":memory:" or db_file.startswith("file:"):
        return None
    return db_file


def ensure_sqlite_directory(db_url: str) -> Optional[str]:
    """Ensure parent directory exists before SQLite opens a file-backed database."""
    db_file = extract_sqlite_file_path(db_url)
    if not db_file:
        return None
    parent_dir = os.path.dirname(os.path.abspath(db_file))
    if parent_dir:
        os.makedirs(parent_dir, exist_ok=True)
    return parent_dir


def configure_sqlite_pragmas(dbapi_connection, connection_record) -> None:
    """Apply safe WAL, synchronous, foreign-key, and lock-timeout PRAGMAs on SQLite."""
    try:
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL;")
        cursor.execute("PRAGMA synchronous=NORMAL;")
        cursor.execute("PRAGMA foreign_keys=ON;")
        cursor.execute("PRAGMA busy_timeout=5000;")
        cursor.close()
    except Exception:
        pass


def create_configured_engine(db_url: Optional[str] = None):
    """Create SQLAlchemy engine with directory preparation and SQLite PRAGMA listeners."""
    resolved_url = resolve_database_url(db_url)
    is_sqlite = resolved_url.startswith("sqlite")
    connect_args = {"check_same_thread": False} if is_sqlite else {}
    if is_sqlite and ":memory:" not in resolved_url:
        ensure_sqlite_directory(resolved_url)

    created_engine = create_engine(
        resolved_url,
        connect_args=connect_args,
        echo=False,
        pool_pre_ping=True,
    )
    if is_sqlite and ":memory:" not in resolved_url:
        event.listen(created_engine, "connect", configure_sqlite_pragmas)
    return created_engine


DATABASE_URL = resolve_database_url()
engine = create_configured_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """Dependency for obtaining a database session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
