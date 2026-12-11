# Backend Architecture & API Reference

The ShopSathi backend uses **FastAPI** (`app/main.py`) with **Pydantic v2** schemas and **SQLAlchemy 2.0 ORM**. Every route is mounted both at root (`/...`) and under `/api/...`. Interactive Swagger UI is served at `/docs`.

---

## All `14` Backend API Routers

### 1. Health (`/health`)
- `GET /health` — Service health & timestamp check.

### 2. Auth, Profile & Addresses (`/auth`)
- `POST /auth/register` — Register customer (`bcrypt` hash, always enforces `role="customer"`), returns `HS256` JWT.
- `POST /auth/login` — Authenticate by email or `customer_id` + password, returns JWT.
- `POST /auth/logout` — Revokes token `jti` in `revoked_tokens`.
- `GET /auth/me`, `PATCH /auth/me` — Read/update own profile (`password_hash` never serialized).
- `GET/POST/PUT/DELETE /auth/addresses*` — Indian delivery address CRUD (`6`-digit PIN & `10`-digit phone validation).

### 3. Products & Discovery (`/products`)
- `GET /products`, `GET /products/categories`, `GET /products/catalog` (facets, sort, pagination), `GET/POST /products/search`, `GET /products/{id}`, `GET /products/{id}/related`, `POST /products/{id}/view`.

### 4. Cart (`/cart`)
- `GET /cart`, `POST /cart/items`, `PUT /cart/items/{product_id}`, `DELETE /cart/items/{product_id}`, `DELETE /cart`, `POST /cart/sync`.

### 5. Orders & Payments (`/orders`, `/payments`)
- `POST /orders/checkout` — COD-only atomic checkout (server pricing, `stock >= qty`, `idempotency_key`).
- `POST /orders/payment/verify` — Disabled (`400 Bad Request`; no live gateway connected).
- `GET /payments/mode` — Reports `functional_methods: ["cod"]` and `online_payment_mode: "DEMO_ONLY"`.
- `POST /payments/demo/simulate`, `GET /payments/demo/attempts` — Isolated `DEMO MODE` telemetry (`ConfigDict(extra="forbid")` rejects card/CVV/PIN inputs with `422`).
- `GET /orders`, `GET /orders/{order_id}`, `POST /orders/lookup`, `POST /orders/{order_id}/cancel`, `POST /orders/cancel`.

### 6. Customers, Returns, Refunds, Support & Analytics
- `GET /customers/{id}`, `GET /customers/{id}/orders`
- `GET /orders/{id}/return-eligibility`, `POST /returns`, `GET /orders/{id}/refund`
- `POST /support/tickets`, `GET /support/tickets/{id}`, `POST /support/tickets/{id}/escalate`
- `GET /analytics/summary`

### 7. AI Assistant (`/ai` & `/admin/ai/insights`)
- `GET /ai/status`, `POST /ai/chat`, `POST /ai/recommendations`, `POST /ai/compare`, `GET /ai/trending`, `GET /ai/frequently-bought-together/{id}`, `GET /ai/conversations`, `GET/DELETE /ai/conversations/{id}`, `GET /admin/ai/insights`.

### 8. Admin RBAC (`/admin` — Requires Admin JWT)
- `GET /admin/dashboard`, `GET /admin/payments/overview`, `PATCH /admin/orders/{id}/payment`, `GET/POST/PUT/DELETE /admin/products*`, `PATCH /admin/products/{id}/stock`, `GET/PATCH /admin/orders*`, `GET/PATCH /admin/customers*`.

### 9. WhatsApp / Kipps.AI Foundation (`/whatsapp` — Disabled / Mocked by Default)
- `GET /whatsapp/status`, `GET/POST /whatsapp/webhook`, `GET/PATCH /whatsapp/preferences`, `POST /whatsapp/verify-identity`, `GET /whatsapp/admin/overview`, `POST /whatsapp/admin/messages/{id}/retry`, `POST /whatsapp/admin/notifications/dispatch`.

See complete payload specifications in [`docs/API_REFERENCE.md`](../API_REFERENCE.md).
