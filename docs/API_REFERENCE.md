# ShopSathi AI — REST API Reference (Phase 2)

Interactive OpenAPI Swagger documentation is served live at `/docs` and `/redoc`. All routes are also exposed under `/api/*`.

---

## Authentication & Authorization
- **JWT Bearer Token** (`Authorization: Bearer <token>`): Issued by `POST /auth/register` and `POST /auth/login`. Verified with HMAC-SHA256 (`JWT_SECRET_KEY`), expiry (`exp`), DB active check, and server-side revocation (`revoked_tokens`).
- **Role Enforcement**: `Customer.role` is always read from SQLite on every admin request (`CUST102` admin demo account; newly registered users always receive `role="customer"`).
- **Backward Compatibility**: Legacy `X-Customer-ID` header remains supported for existing customer/order/return/refund/support tests and AI assistant calls, while `/admin/*`, `/auth/me`, `/auth/addresses`, and `/auth/logout` strictly require JWT Bearer authentication.

---

## Endpoints Summary

### 1. Auth, Profile & Addresses (`/auth`)
- `POST /auth/register` — Register customer (`name`, `email`, `phone`, `password`), hashes with bcrypt, returns JWT.
- `POST /auth/login` — Authenticate via `identifier` (email or `customer_id`) + `password`, returns JWT.
- `POST /auth/logout` — Revoke current JWT `jti` server-side.
- `GET /auth/me` — Fetch authenticated customer profile (no `password_hash`).
- `PATCH /auth/me` — Update customer `name` / `phone`.
- `GET /auth/addresses` — List saved delivery addresses.
- `POST /auth/addresses` — Create address (validates 6-digit PIN & 10-digit phone).
- `PUT /auth/addresses/{address_id}` — Update address or switch default.
- `DELETE /auth/addresses/{address_id}` — Delete address.

### 2. Catalog & Discovery (`/products`)
- `GET /products` — List active catalog products.
- `GET /products/categories` — 6 categories with active counts & subcategories.
- `GET /products/catalog` — Paginated, faceted, sorted catalog search (`page`, `limit`, `query`, `category`, `subcategory`, `brand`, `min_price`, `max_price`, `min_rating`, `in_stock`, `returnable`, `sort`).
- `GET /products/search` & `POST /products/search` — Multilingual tag/keyword search.
- `GET /products/{product_id}` & `GET /products/{product_id}/related` — Product detail & same-category suggestions.

### 3. Shopping Cart (`/cart`)
- `GET /cart` — Server-calculated subtotal, MRP savings, delivery fee (`Free >= ₹499` else `₹49`), total.
- `POST /cart/items` — Add item with stock validation.
- `PUT /cart/items/{product_id}` — Set exact quantity (`0` deletes; `> stock` returns `400`).
- `DELETE /cart/items/{product_id}` — Remove single item.
- `DELETE /cart` — Clear entire cart.
- `POST /cart/sync` — Merge guest `localStorage` cart into DB cart on login.

### 4. Checkout, Orders & Payments (`/orders` & `/payments`)
- `POST /orders/checkout` — COD-only atomic checkout: validates stock (`stock >= qty`), computes totals on backend, enforces `idempotency_key`, creates `Order` (`status="Confirmed"`, `payment_status="Pending"`) + `OrderItem`s + COD `Payment` row, clears cart. Rejects non-COD real checkouts (`400`).
- `POST /orders/payment/verify` — Disabled (`400 Bad Request`); online payment gateway verification is not active and cannot mark any real order `Paid`.
- `GET /payments/mode` — Reports `functional_methods: ["cod"]`, `online_payment_mode: "DEMO_ONLY"`, and `external_gateway_connected: false`.
- `POST /payments/demo/simulate` — Authenticated educational `DEMO MODE` simulation (`demo_upi`, `demo_card`, `demo_netbanking`; `success` / `failed`). Stores solely in `demo_payment_attempts`, rejects credential fields (`422`), and never modifies real orders/payments.
- `GET /payments/demo/attempts` — Lists authenticated customer's own demo simulation attempts.
- `GET /orders`, `GET /orders/{order_id}`, `POST /orders/lookup` — Customer-isolated order history & tracking.
- `POST /orders/{order_id}/cancel`, `POST /orders/cancel` — Cancels eligible orders and restores product stock atomically.

### 5. Admin Management (`/admin` — Requires Admin JWT)
- `GET /admin/dashboard` — Live DB revenue, COD Pending vs COD Collected counts/amounts, isolated Demo telemetry counts (`demo_attempts_total`, `demo_success_count`, `demo_failed_count`), product/customer/order counts, and low-stock alerts.
- `GET /admin/payments/overview` — Dedicated separated reconciliation view for Real COD vs Demo Online Simulation telemetry.
- `PATCH /admin/orders/{order_id}/payment` — Authorized admin COD collection control (`Pending` or `Paid` Collected; blocked on cancelled/returned orders).
- `GET /admin/products`, `POST /admin/products`, `PUT /admin/products/{product_id}`, `PATCH /admin/products/{product_id}/stock`, `DELETE /admin/products/{product_id}`.
- `GET /admin/categories` — Category summary counts.
- `GET /admin/orders` — Search by ID/customer/tracking, filter by order status, `payment_method`, `payment_status`, and date range.
- `PATCH /admin/orders/{order_id}/status` — Strict transition validation (`ALLOWED_STATUS_TRANSITIONS`), courier/tracking update, auto-restores stock on admin cancel, marks COD Paid on Delivered.
- `GET /admin/customers`, `GET /admin/customers/{customer_id}/orders`, `PATCH /admin/customers/{customer_id}/status` (enable/disable accounts).

### 6. Returns, Refunds, Support & Analytics
- `GET /orders/{order_id}/return-eligibility`, `POST /orders/return-eligibility`, `POST /returns`
- `GET /orders/{order_id}/refund`, `POST /orders/refund-status`
- `POST /support/tickets`, `GET /support/tickets/{ticket_id}`, `POST /support/tickets/status`, `POST /support/tickets/{ticket_id}/escalate`, `POST /support/tickets/escalate`
- `GET /analytics/summary`, `GET /health`


### 7. Phase 3 AI Intelligence & Recommendations (`/ai` & `/products/{id}/view`)
- `GET /ai/status` — Safe config summary (`ai_enabled`, `gemini_configured`, `model`, `sdk`).
- `POST /ai/chat` — Grounded multilingual shopping, follow-up memory, comparison & isolated order support (rate-limited).
- `POST /ai/recommendations` — `query`, `similar`, `personalized`, `budget`, and `trending` modes grounded strictly in SQLite.
- `POST /ai/compare` — Side-by-side comparison across 2–4 `product_id`s with `"Not specified"` safe missing specs.
- `GET /ai/trending` & `GET /ai/frequently-bought-together/{product_id}` — Real purchase/view trending and co-purchase history.
- `GET /ai/conversations`, `GET /ai/conversations/{conversation_id}`, `DELETE /ai/conversations/{conversation_id}` — Isolated user sessions (`403` cross-user protection).
- `POST /products/{product_id}/view` — Records genuine product view events.
- `GET /admin/ai/insights` — Admin-only (`require_admin`) real order/view/category/trend analytics + optional Gemini summary.

### 8. Phase 4B WhatsApp & Kipps.AI Integration Foundation (`/whatsapp`)
*(Disabled / mocked by default via `KIPPS_WHATSAPP_ENABLED=false`; see [WHATSAPP_API_REFERENCE.md](./WHATSAPP_API_REFERENCE.md) for payloads & templates)*
- `GET /whatsapp/status` — Safe adapter status (`enabled`, `live_configured`, `mode`).
- `GET /whatsapp/webhook` & `POST /whatsapp/webhook` — Hub verification challenge & HMAC-SHA256 signed inbound receiver with replay deduplication and rate limiting.
- `GET /whatsapp/preferences`, `PATCH /whatsapp/preferences`, `POST /whatsapp/verify-identity` — Authenticated customer opt-in/opt-out & ownership verification.
- `GET /whatsapp/admin/overview`, `POST /whatsapp/admin/messages/{message_id}/retry`, `POST /whatsapp/admin/notifications/dispatch` — Admin-only monitoring, retry, and verified notification dispatch.
