# Admin Dashboard & Inventory Management

The Admin Control Center (`#/admin`, [`AdminDashboard.js`](../../frontend/src/pages/AdminDashboard.js)) empowers authorized administrators (`Customer.role == "admin"`, verified on every request by `require_admin`) to monitor operations and enforce inventory consistency.

---

## Dashboard Tabs & Capabilities (`app/routers/admin.py`)
1. **Overview KPIs (`GET /admin/dashboard`)**: Displays live SQLite revenue, total/pending/delivered orders, active SKU counts, registered customers, and low-stock alerts (`stock <= 10`).
2. **Product & Inventory Management**: Create (`POST /admin/products`), edit (`PUT /admin/products/{id}`), soft-deactivate (`DELETE /admin/products/{id}`), filter/search, and adjust stock counts (`PATCH /admin/products/{id}/stock`). Stock is constrained (`>= 0`) and atomically deducted/restored across checkout & cancellation.
3. **Order Fulfillment (`GET /admin/orders`, `PATCH /admin/orders/{id}/status`)**: Search by order ID/customer/tracking, filter by status/payment/date, assign courier + tracking number, and advance allowed lifecycle states (`ALLOWED_STATUS_TRANSITIONS`).
4. **Payments & Demo Telemetry (`GET /admin/payments/overview`, `PATCH /admin/orders/{id}/payment`)**: Separated view of **Real COD Pending/Collected** orders vs. **Demo Online Attempts** (`demo_payment_attempts`), plus one-click COD collection controls logged to `audit_logs`.
5. **Customer Management (`GET /admin/customers`, `PATCH /admin/customers/{id}/status`)**: View customer accounts, inspect order histories, and enable/disable accounts safely.
6. **AI Business Insights (`GET /admin/ai/insights`)**: Aggregated **Most Purchased**, **Most Viewed**, **Category Demand**, 7-day/30-day revenue trends, and optional Gemini summary.
7. **WhatsApp Monitor (`GET /whatsapp/admin/overview`)**: Displays `mocked_adapter_foundation` status (`KIPPS_WHATSAPP_ENABLED=false`), message logs, retry buttons, and template logs.
