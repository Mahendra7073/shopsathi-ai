# Getting Started & Local Development Guide

## Prerequisites
- **Python**: `3.11` or `3.12`
- **Node.js**: `v18+` or `v20+`
- **Git**

---

## 1. Clone & Set Up Backend Environment

```bash
git clone https://github.com/Mahendra7073/shopsathi-ai.git
cd shopsathi-ai
git checkout main

python -m venv venv
# Windows PowerShell: .\venv\Scripts\Activate.ps1
# macOS / Linux:      source venv/bin/activate

pip install -r requirements.txt
```

## 2. Configure `.env` Safely

```bash
cp .env.example .env
```
- Keep `.env` local only (`.gitignore` excludes `.env`, `.env.*`, and `*.db`).
- Leave `GEMINI_API_KEY=` blank to run deterministic DB-grounded fallback mode, or supply a Google AI Studio key alongside `GEMINI_MODEL=gemini-3.5-flash-lite`.
- Leave `KIPPS_WHATSAPP_ENABLED=false` (postponed mocked WhatsApp foundation).

## 3. Build Frontend SPA & Start Backend

```bash
cd frontend
npm install
npm run build
cd ..

python -m uvicorn app.main:app --reload --port 8000
```
On first run, `seed_db()` initializes `shopsathi.db` with `34` tables, `100` products (`PRD101`–`PRD200`), `5` customer profiles, `15` predefined employee accounts (`SA101`–`BA115`), `15` RBAC roles, `31` permissions, `52` orders, and `52` COD `Payment` records without overwriting existing accounts on restarts.

- **Storefront SPA**: http://localhost:8000/app/
- **Admin Portal**: http://localhost:8000/app/#/admin
- **Swagger API Docs**: http://localhost:8000/docs
- **Health Probe**: http://localhost:8000/health

*(Optional Vite hot-reload server: run `cd frontend && npm run dev` on port `5173` alongside Uvicorn.)*
