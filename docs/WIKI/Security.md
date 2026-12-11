# Authentication, Authorization & Security Architecture

ShopSathi AI enforces layered server-side security across authentication, authorization, payments, inputs, and secret hygiene.

---

## Core Security Controls (`app/core/security.py`, `app/core/rate_limit.py`)

1. **Password Hashing (`bcrypt`)**: Passwords submitted to `/auth/register` are salted and hashed with `bcrypt` (`rounds=10`) and never returned in JSON responses.
2. **Stateless JWT + DB Revocation**: `POST /auth/login` and `/auth/register` issue `HS256` JWT Bearer tokens carrying `sub`, `role`, `jti`, `iat`, and `exp`. `POST /auth/logout` writes `jti` into `revoked_tokens` to invalidate sessions server-side immediately.
3. **Granular RBAC & Anti-Self-Escalation (`require_admin`, `require_permission`)**: Protected routes under `/admin/*` and `/analytics/summary` enforce DB-verified permissions (`15` roles, `31` permissions, `15` predefined employee accounts) on active staff/admin accounts (`Super Admin` requires `role_super_admin`; `Admin` `ADM102` never receives Super Admin overrides). Self-privilege escalation, downgrading the last active `Super Admin`, deactivated staff (`staff.status == "inactive"`), and `X-Customer-ID` header auth in `ENVIRONMENT=production` are strictly blocked (`401`/`403`).
4. **Static Console Restriction & Security Headers**: `/static/index.html` and `/static/app.js` require admin JWT in dev and are disabled (`404`) in `ENVIRONMENT=production`, while `/static/images/*` remains public. HTTP responses enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: no-store` on sensitive endpoints. CSV exports sanitize formula characters (`=`, `+`, `-`, `@`).
5. **Customer Data Isolation (`401` / `403`)**: Unauthenticated users and guest sessions (`CUST105`) are blocked from private endpoints (`401`). Cross-customer access to orders, addresses, returns, refunds, tickets, and AI conversations returns `HTTP 403 Forbidden`. Employee accounts can shop on the storefront cleanly without exposing any admin privilege on customer endpoints.
6. **Rate Limiting**: `enforce_login_rate_limit()`, `enforce_ai_rate_limit()`, and WhatsApp webhook limiters use thread-safe sliding `60`-second windows (`LOGIN_RATE_LIMIT_PER_MINUTE=15`, `AI_RATE_LIMIT_PER_MINUTE=30`, `WHATSAPP_RATE_LIMIT_PER_MINUTE=30`), returning `HTTP 429`.
7. **Zero Exposed Secrets & Safe Errors**: `JWT_SECRET_KEY` and `GEMINI_API_KEY` reside strictly in git-ignored `.env` (`ENVIRONMENT=production` fails fast if `JWT_SECRET_KEY` is missing). A global exception handler hides stack traces behind clean `HTTP 500` JSON, and frontend rendering sanitizes strings via `frontend/src/utils/html.js`.
8. **Webhook Signature Verification**: Incoming `/whatsapp/webhook` requests require valid HMAC-SHA256 signatures when enabled, rejecting invalid payloads (`401`) and ignoring duplicate message replays.

![Security Audit Logs](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/22-audit-logs.png)
*Centralized immutable Security Audit Logs (`#/admin` -> Security Audit Logs).*

![Security Posture](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/23-security-posture.png)
*Super-Admin-only Security Posture & runtime configuration overview.*

**Navigation:** [Home](Home.md) · [Backend API](Backend-API.md) · [Admin & RBAC](Admin-Dashboard-and-Inventory.md)
