import logging
import os
import time
from fastapi import FastAPI, Request, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.core.security import validate_production_security
from app.services.seed_data import seed_db
from app.routers import (
    health,
    auth,
    cart,
    orders,
    payments,
    customers,
    products,
    returns,
    refunds,
    support,
    analytics,
    admin,
    ai,
    whatsapp,
)

logger = logging.getLogger("shopsathi.main")

# Fail fast in production if required JWT security configuration is missing
validate_production_security()

# Initialize database and idempotently seed only if empty
seed_db()

app = FastAPI(
    title="ShopSathi AI — An AI-Powered E-Commerce and Customer Support Platform",
    description="B.Tech CSE Minor Project — MBM University, Jodhpur. Developed by Mahendra Gurjar (24UCSE4018) and Kailash (24UCSE4014). FastAPI backend with SQLAlchemy ORM, AI Chat/Voice Assistants, secure customer isolation, and full e-commerce workflow APIs.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)


DEFAULT_PRODUCTION_ORIGIN = "https://shopsathi-ai.onrender.com"


def parse_allowed_origins(raw_origins: str | None = None, environment: str | None = None):
    env_mode = (environment if environment is not None else os.getenv("ENVIRONMENT", "development")).strip().lower()
    default_raw = "*" if env_mode != "production" else DEFAULT_PRODUCTION_ORIGIN
    raw = raw_origins if raw_origins is not None else os.getenv("ALLOWED_ORIGINS", default_raw)
    origins_list = [origin.strip().rstrip("/") for origin in (raw or "").split(",") if origin.strip()]

    if env_mode == "production":
        had_wildcard = any(origin == "*" for origin in origins_list)
        explicit_origins = [origin for origin in origins_list if origin != "*"]
        if had_wildcard:
            logger.warning(
                "Wildcard '*' is not allowed in ALLOWED_ORIGINS when ENVIRONMENT=production; restricting to explicit origin(s)."
            )
        if not explicit_origins:
            logger.warning(
                "No explicit production CORS origin configured; defaulting to %s.",
                DEFAULT_PRODUCTION_ORIGIN,
            )
            return [DEFAULT_PRODUCTION_ORIGIN], True
        return explicit_origins, True

    if not origins_list:
        origins_list = ["*"]
    if "*" in origins_list:
        return origins_list, False
    return origins_list, True


origins, cors_allow_credentials = parse_allowed_origins()

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=cors_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-Process-Time"],
)

# Backend latency performance instrumentation middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.perf_counter()
    response = await call_next(request)
    process_time_ms = (time.perf_counter() - start_time) * 1000.0
    response.headers["X-Process-Time"] = f"{process_time_ms:.2f}ms"
    return response

# Custom Global Exception Handler to prevent exposing raw stack traces
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal Server Error",
            "message": "An unexpected error occurred while processing your request. Please try again or contact support."
        }
    )

# Include Routers (Direct + /api prefix alias)
routers = [
    health.router,
    auth.router,
    cart.router,
    orders.router,
    payments.router,
    customers.router,
    products.router,
    returns.router,
    refunds.router,
    support.router,
    analytics.router,
    admin.router,
    ai.router,
    whatsapp.router,
]

for r in routers:
    app.include_router(r)

api_router = APIRouter(prefix="/api")
for r in routers:
    api_router.include_router(r)
app.include_router(api_router)

# Mount static directory for interactive admin dashboard
static_dir = os.path.join(os.path.dirname(__file__), "static")
if not os.path.exists(static_dir):
    os.makedirs(static_dir)

app.mount("/static", StaticFiles(directory=static_dir), name="static")

# Mount production frontend if built
frontend_dist = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend", "dist")
if os.path.exists(frontend_dist):
    assets_dir = os.path.join(frontend_dist, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")
    app.mount("/app", StaticFiles(directory=frontend_dist, html=True), name="frontend")

@app.get("/", summary="Root redirect to API documentation")
def root():
    return {
        "message": "ShopSathi AI Customer Support API is running.",
        "frontend": "/app/" if os.path.exists(frontend_dist) else "Run 'npm run build' in frontend/",
        "documentation": "/docs",
        "dashboard": "/static/index.html",
        "health": "/health"
    }
