# ShopSathi AI — Deployment Architecture & Free Hosting Guide

ShopSathi AI supports **zero-cost cloud deployment** using **Render Free Web Service** + **Neon Free Managed PostgreSQL**, while keeping **local SQLite (`shopsathi.db`)** as the zero-config default for local development.

---

## 1. Free Hosting Architecture Overview

| Environment | Compute | Database | Persistence & Behavior |
|---|---|---|---|
| **Local Development** | Local Python `uvicorn` (`:8000`) | **SQLite** (`sqlite:///./shopsathi.db`, default when `DATABASE_URL` unset) | File stored locally; git-ignored; `WAL` + `foreign_keys=ON` enabled automatically |
| **Production (Free Tier)** | **Render Free Web Service** (`plan: free`, Docker / Python) | **Neon Free PostgreSQL** (`DATABASE_URL` in Render Environment) | Managed PostgreSQL data survives Render container restarts/redeploys with zero paid disk required |

---

## 2. Database Compatibility (`app/core/database.py`, `app/services/seed_data.py`)

- **Dual-Driver Support**: SQLAlchemy 2.0 + `psycopg[binary]>=3.2.0` works seamlessly with both SQLite and PostgreSQL.
- **URL Normalization**: `normalize_database_url()` rewrites `postgres://` and `postgresql://` cleanly into `postgresql+psycopg://` without logging credentials.
- **Neon SSL & Free-Tier Pooling**: Remote PostgreSQL URLs automatically enforce `sslmode=require` (when omitted) plus `connect_timeout=10`, `pool_pre_ping=True`, `pool_size=5`, `max_overflow=5`, and `pool_recycle=300` to recover cleanly when Neon scales to zero.
- **Idempotent Non-Destructive Startup**: `seed_db()` inspects existing tables using SQLAlchemy `inspect()` (dialect-safe across SQLite & PostgreSQL), applies additive migrations cleanly, preserves existing populated databases regardless of record count, and respects `DISABLE_AUTO_SEED=true`.

---

## 3. Render Free Service Configuration ([`render.yaml`](../render.yaml))

- **Service Name**: `shopsathi-ai-backend` (`type: web`, `runtime: python`, `plan: free`)
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path**: `/health`
- **Docker Alternative**: [`Dockerfile`](../Dockerfile) (`python:3.12-slim`) installs `requirements.txt` (including `psycopg[binary]` wheels) and runs the same Uvicorn entrypoint cleanly.

---

## 4. Production Environment Variables (Names & Guidance Only)

Configure these directly in **Render Dashboard -> Environment** (never commit real secrets):

| Variable Name | Recommended Production Setting |
|---|---|
| `DATABASE_URL` | Private **Neon Free PostgreSQL pooled URI** (`?sslmode=require`) — see [NEON_POSTGRES_SETUP.md](NEON_POSTGRES_SETUP.md) |
| `ENVIRONMENT` | `production` *(enforces strong `JWT_SECRET_KEY` on startup)* |
| `JWT_SECRET_KEY` | Strong random secret `>= 32` characters (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) |
| `ALLOWED_ORIGINS` | `https://shopsathi-ai.onrender.com` *(explicit HTTPS origin)* |
| `KIPPS_WHATSAPP_ENABLED` | `false` *(postponed mocked adapter foundation)* |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` |
| `GEMINI_API_KEY` | *(Optional)* Google AI Studio key; deterministic fallback stays operational when omitted |
| `AI_ENABLED` | `true` |
| `DISABLE_AUTO_SEED` | `false` on first clean Neon init (switches automatically to non-destructive preservation once data exists) |

---

## 5. Free-Tier Limitations & Cold Starts
1. **Render Free Web Service Sleep**: Free web instances spin down after ~15 minutes of inactivity; the first request after idle takes ~20–50 seconds to cold-start.
2. **Neon Free Scale-to-Zero**: Neon compute pauses after ~5 minutes of idle time and wakes automatically on query; `pool_pre_ping=True` prevents stale connection errors.
3. **Never Auto-Migrate Old Ephemeral SQLite Automatically**: Keep old local/legacy SQLite isolated unless explicitly backed up and manually imported under owner supervision.

---

## 6. Database Backup & Recovery
- **Neon PostgreSQL**: See Section 9 of [NEON_POSTGRES_SETUP.md](NEON_POSTGRES_SETUP.md) (`pg_dump` logical export using Neon direct URL + Neon Console instant Branch snapshots).
- **Local SQLite**: Run `sqlite3 shopsathi.db ".backup 'shopsathi-backup.db'"` and verify with `PRAGMA integrity_check;`.

---

## 7. Production Smoke Verification After Deploy
```bash
curl https://<YOUR-RENDER-URL>/health
curl https://<YOUR-RENDER-URL>/products
curl https://<YOUR-RENDER-URL>/ai/status
curl https://<YOUR-RENDER-URL>/payments/mode
curl https://<YOUR-RENDER-URL>/whatsapp/status
```
