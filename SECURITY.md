# Security Policy

## Scope & Security Design

**ShopSathi AI** enforces defense-in-depth protections across authentication, authorization, inventory consistency, and secret management:

- **Password Security**: User passwords are hashed exclusively with `bcrypt` (`rounds=10`) and never serialized in API responses.
- **Token Management**: Authenticated sessions use `HS256` JWT Bearer tokens with unique `jti` identifiers tracked in `revoked_tokens` on logout.
- **Role-Based Access Control (RBAC)**: Admin routes (`/admin/*`, `/whatsapp/admin/*`) enforce `require_admin`, checking `Customer.role == "admin"` directly from SQLite on every request rather than trusting frontend headers or client claims.
- **Customer Data Isolation**: Orders, addresses, cart items, returns, refunds, support tickets, and AI conversation sessions enforce strict ownership verification (`HTTP 401` / `HTTP 403`).
- **Checkout & Inventory Integrity**: Pricing, delivery fees, and conditional stock decrements are computed strictly server-side with `idempotency_key` deduplication.
- **Payment Boundaries**: Online Payment operates solely as `DEMO MODE` (`/payments/demo/simulate`), rejects sensitive card/CVV/PIN inputs (`HTTP 422`), and never modifies real order payment status.
- **Secret Protection**: `GEMINI_API_KEY`, `JWT_SECRET_KEY`, and future webhook secrets are loaded exclusively from server-side environment variables and ignored by `.gitignore`.

---

## Supported Versions

Security maintenance currently applies to the active development branch:

| Branch / Release | Supported |
|---|---|
| `phase4-payments-whatsapp` | Yes |
| Earlier snapshot branches (`phase3-ai-intelligence`, `main`) | Superseded |

---

## Reporting a Vulnerability

If you discover a security vulnerability, credential exposure risk, or authorization bypass in ShopSathi AI:

1. **Do not** open a public GitHub issue containing exploit details, credentials, or sensitive payloads.
2. Contact the repository maintainers privately via GitHub (`https://github.com/Mahendra7073/shopsathi-ai` repository security advisory / direct maintainer contact).
3. Include a clear description of the affected endpoint or component, reproduction steps using non-sensitive test data, and potential impact.

Maintainers will acknowledge reports promptly, validate the issue in a local test environment, and coordinate a documented fix before public disclosure.
