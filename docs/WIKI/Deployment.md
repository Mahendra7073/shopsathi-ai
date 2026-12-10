# Deployment Architecture Guide

ShopSathi AI includes deployment manifests ([`Dockerfile`](../../Dockerfile), [`Procfile`](../../Procfile), [`render.yaml`](../../render.yaml)) engineered for containerized or Python WSGI/ASGI hosting.

---

## 1. Static Frontend + FastAPI Single-Service Hosting
Building the frontend (`cd frontend && npm install && npm run build`) outputs optimized static files into `frontend/dist/`. FastAPI automatically mounts `/assets/` and serves the complete SPA at `/app/`, allowing single-process deployment under Uvicorn without needing a separate Node frontend server in production.

## 2. Render Persistent Disk & Blueprint Manifest (`render.yaml` & `Procfile`)

SQLite requires persistent storage across Render redeploys:
- [`render.yaml`](../../render.yaml) configures `plan: starter` (paid plan required; Render free tier does **not** support persistent disks) with `disk.mountPath: /var/data` (`sizeGB: 1`) and `DATABASE_URL=sqlite:////var/data/shopsathi.db`.
- `app/core/database.py` automatically creates missing SQLite parent directories (`ensure_sqlite_directory()`), applies `WAL` + `foreign_keys=ON` + `busy_timeout=5000`, and `seed_db()` preserves existing populated databases across restarts.

```bash
# Build step
pip install -r requirements.txt

# Start step
python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Required Production Environment Variables
- `ENVIRONMENT=production`
- `JWT_SECRET_KEY=<strong-random-secret-at-least-32-chars>` (startup fails fast with `RuntimeError` if omitted or placeholder)
- `ALLOWED_ORIGINS=https://your-domain.example` (wildcard `*` disables `allow_credentials` and logs a production warning)
- `DATABASE_URL=sqlite:////var/data/shopsathi.db` *(matching Render Persistent Disk mount `/var/data`, or managed PostgreSQL URI)*
- `GEMINI_API_KEY=<optional-google-ai-studio-key>` (never commit to Git; deterministic fallback runs cleanly when empty)
- `GEMINI_MODEL=gemini-3.5-flash-lite`
- `KIPPS_WHATSAPP_ENABLED=false` (keep disabled unless official Kipps.AI credentials are provisioned)

## 3. Docker Containerization (`Dockerfile`)

```bash
docker build -t shopsathi-ai .
docker run -p 8000:8000 --env-file .env shopsathi-ai
```

> **Persistence Warning:** Free-tier container platforms without persistent disks wipe container-local `shopsathi.db` across restarts (`seed_db()` re-creates baseline demo records). Mount a persistent volume or switch `DATABASE_URL` to PostgreSQL for durable production data. See also [`docs/DEPLOYMENT.md`](../DEPLOYMENT.md).
