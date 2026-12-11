# Database Schema & Entity Relationship Diagram

ShopSathi AI persists data via **SQLAlchemy 2.0 ORM** (`34` PostgreSQL/SQLite-compatible relational tables across core e-commerce, RBAC, ERP inventory, finance, HRMS, notifications/approvals, and audit logging) with SQLite WAL defaults locally and SSL pooling on Neon PostgreSQL in production.

---

## Entity Relationship Diagram (`erDiagram`)

```mermaid
erDiagram
    PRODUCTS ||--o{ ORDER_ITEMS : "ordered in"
    PRODUCTS ||--o{ ORDERS : "primary SKU"
    PRODUCTS ||--o{ CART_ITEMS : "in cart"
    PRODUCTS ||--o{ PRODUCT_VIEWS : "viewed"

    CUSTOMERS ||--o{ ADDRESSES : "saves"
    CUSTOMERS ||--o{ CART_ITEMS : "owns"
    CUSTOMERS ||--o{ ORDERS : "places"
    CUSTOMERS ||--o{ PAYMENTS : "associated"
    CUSTOMERS ||--o{ DEMO_PAYMENT_ATTEMPTS : "simulates"
    CUSTOMERS ||--o{ SUPPORT_TICKETS : "submits"
    CUSTOMERS ||--o{ WHATSAPP_PREFERENCES : "sets"
    CUSTOMERS ||--o{ WHATSAPP_MESSAGES : "exchanges"

    ORDERS ||--|{ ORDER_ITEMS : "contains"
    ORDERS ||--o| PAYMENTS : "settled via"
    ORDERS ||--o| RETURNS : "eligible"
    ORDERS ||--o| REFUNDS : "triggers"
    ORDERS ||--o{ SUPPORT_TICKETS : "references"

    AI_CONVERSATIONS ||--o{ AI_MESSAGES : "stores"
    WHATSAPP_MESSAGES ||--o{ WHATSAPP_NOTIFICATION_LOGS : "logged in"
```

---

## All `19` Relational Tables (`app/models.py`)

- **Catalog & Analytics**: `products` (`PRD101`–`PRD200`), `product_views`
- **Identity, Auth & Addresses**: `customers` (`password_hash`, `role`, `is_active`), `staff_members` (`username`, `employee_code`, `position`, `last_login_at`, `role_id`, `status`), `addresses` (`CASCADE`), `revoked_tokens` (`jti`)
- **Cart, Checkout & Orders**: `cart_items` (unique `(customer_id, product_id)`), `orders` (`subtotal`, `delivery_fee`, `amount`, `shipping_address`, `tracking_number`, `idempotency_key`), `order_items` (`CASCADE`)
- **Payments & Demo Isolation**: `payments` (COD real records only), `demo_payment_attempts` (isolated `DEMO_SUCCESS` / `DEMO_FAILED` records)
- **Post-Purchase Support**: `returns`, `refunds`, `support_tickets`, `audit_logs`
- **AI Memory**: `ai_conversations` (`owner_key` isolation), `ai_messages` (`CASCADE`)
- **WhatsApp Future Foundation**: `whatsapp_preferences`, `whatsapp_messages` (`external_message_id` unique replay guard), `whatsapp_notification_logs` (`idempotency_key` unique)

## Performance Indexes & Safe Migrations
- Indexed columns on `orders`: `ix_orders_customer_date`, `ix_orders_status`, `ix_orders_payment` (`payment_method`, `payment_status`), `ix_orders_date` (`order_date`).
- Indexed columns on `support_tickets`: `ix_tickets_cust_status`, `ix_tickets_category`.
- Indexed columns on `whatsapp_messages`: `ix_wa_msg_dir_created`.
- Schema upgrades execute safely via `_ensure_column_migrations()` (`ALTER TABLE` + `CREATE INDEX IF NOT EXISTS`) without resetting existing orders or customer accounts.

See full column definitions in [`docs/DATABASE.md`](../DATABASE.md) and [`04_DATABASE_DESIGN.md`](../academic-submission/04_DATABASE_DESIGN.md).
