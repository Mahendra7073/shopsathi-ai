# Free Cloud Deployment Guide (Render Free + Neon PostgreSQL)

ShopSathi AI runs locally on **SQLite** by default and deploys cleanly at **zero cost** on **Render Free Web Service** + **Neon Free Managed PostgreSQL**.

---

## 1. Static Frontend + FastAPI Single-Service Hosting
Building the frontend (`cd frontend && npm install && npm run build`) outputs optimized static files into `frontend/dist/`. FastAPI mounts `/assets/` and `/app/` automatically so Uvicorn serves both REST APIs and the SPA from a single web service.

---

## 2. Render Free & Neon PostgreSQL Architecture ([`render.yaml`](../../render.yaml) & [`Dockerfile`](../../Dockerfile))

Because Render Free Tier containers have an ephemeral local filesystem, **production persistence uses Neon Free PostgreSQL**:
- [`app/core/database.py`](../../app/core/database.py) reads `DATABASE_URL` from environment variables (defaulting to local `sqlite:///./shopsathi.db` when unset), normalizes `postgres://` / `postgresql://` to `postgresql+psycopg://`, enforces `sslmode=require`, and configures `pool_pre_ping=True` + `pool_size=5` + `pool_recycle=300` for serverless wake-up resilience.
- [`app/services/seed_data.py`](../../app/services/seed_data.py) uses dialect-agnostic `sqlalchemy.inspect()` migrations and preserves existing populated databases cleanly across restarts (`DISABLE_AUTO_SEED` supported).

### Required Production Environment Variables
- `DATABASE_URL` = Private Neon Free PostgreSQL pooled URI (`?sslmode=require`)
- `ENVIRONMENT` = `production` *(enforces `>= 32`-char `JWT_SECRET_KEY` at startup)*
- `JWT_SECRET_KEY` = Strong random secret generated locally (`python -c "import secrets; print(secrets.token_urlsafe(48))"`)
- `ALLOWED_ORIGINS` = `https://shopsathi-ai.onrender.com`
- `GEMINI_MODEL` = `gemini-3.5-flash-lite` (add your existing `GEMINI_API_KEY` in Render Dashboard Environment to enable live cloud Gemini calls; currently Render reports `gemini_configured=false` and operates safely via deterministic DB-grounded fallback)
- `KIPPS_WHATSAPP_ENABLED` = `false`

See complete step-by-step instructions (Neon project setup, region, pooling, free-tier cold starts, and `pg_dump` backups) in [`docs/NEON_POSTGRES_SETUP.md`](../NEON_POSTGRES_SETUP.md) and [`docs/DEPLOYMENT.md`](../DEPLOYMENT.md).
