# 04 — Database Design (`shopsathi.db`)

**ORM:** SQLAlchemy 2.0 Declarative Models ([app/models.py](../../app/models.py))
**Engine:** SQLite (`PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA foreign_keys=ON;`)
**Total Relational Tables:** **19 Tables**

---

## 1. Entity Relationship (ER) Diagram

```mermaid
erDiagram
    PRODUCTS ||--o{ ORDER_ITEMS : "ordered in"
    PRODUCTS ||--o{ ORDERS : "legacy primary FK"
    PRODUCTS ||--o{ CART_ITEMS : "added to"
    PRODUCTS ||--o{ PRODUCT_VIEWS : "viewed"

    CUSTOMERS ||--o{ ADDRESSES : "owns"
    CUSTOMERS ||--o{ CART_ITEMS : "maintains"
    CUSTOMERS ||--o{ ORDERS : "places"
    CUSTOMERS ||--o{ PAYMENTS : "associated with"
    CUSTOMERS ||--o{ DEMO_PAYMENT_ATTEMPTS : "simulates"
    CUSTOMERS ||--o{ SUPPORT_TICKETS : "raises"
    CUSTOMERS ||--o{ WHATSAPP_PREFERENCES : "configures"
    CUSTOMERS ||--o{ WHATSAPP_MESSAGES : "exchanges"

    ORDERS ||--|{ ORDER_ITEMS : "contains"
    ORDERS ||--o| PAYMENTS : "settled via"
    ORDERS ||--o| RETURNS : "eligible for"
    ORDERS ||--o| REFUNDS : "triggers"
    ORDERS ||--o{ SUPPORT_TICKETS : "referenced by"

    AI_CONVERSATIONS ||--o{ AI_MESSAGES : "stores"
    WHATSAPP_MESSAGES ||--o{ WHATSAPP_NOTIFICATION_LOGS : "logged by"
```

---

## 2. Complete Table Catalog (`19` Relational Tables)

| # | Table Name | Purpose | Primary Key | Key Columns & Foreign Keys |
|---:|---|---|---|---|
| 1 | `products` | 100-SKU retail catalog + admin-created products | `product_id` (String) | `name`, `category`, `subcategory`, `brand`, `price`, `mrp`, `stock`, `returnable`, `rating`, `review_count`, `image_url`, `specifications`, `tags`, `is_featured`, `is_active` |
| 2 | `customers` | Customer & Admin identity accounts | `customer_id` (String) | `name`, `phone`, `email` (indexed), `password_hash` (bcrypt, never serialized), `role` (`customer`/`admin`), `is_active`, `created_at` |
| 3 | `addresses` | Customer saved delivery addresses | `address_id` (String) | `customer_id` (FK -> `customers.customer_id` ON DELETE CASCADE), `label`, `full_name`, `phone`, `address_line1`, `city`, `state`, `pincode`, `is_default` |
| 4 | `cart_items` | Server-persisted shopping cart rows | `id` (Int) | `customer_id` (FK CASCADE), `product_id` (FK CASCADE), `quantity`, `updated_at`; unique constraint `uq_cart_customer_product` |
| 5 | `orders` | Core order lifecycle, totals, shipping & tracking | `order_id` (String) | `customer_id` (FK), `product_id` (FK), `subtotal`, `discount_amount`, `delivery_fee`, `amount`, `status`, `payment_method`, `payment_status`, `payment_reference`, `shipping_address`, `tracking_number`, `courier_name`, `idempotency_key` |
| 6 | `order_items` | Line-item snapshots per multi-item order | `id` (Int) | `order_id` (FK -> `orders.order_id` ON DELETE CASCADE), `product_id` (FK), `product_name`, `unit_price`, `quantity`, `line_total` |
| 7 | `payments` | Real payment ledger (COD orders only) | `payment_id` (String) | `order_id` (FK CASCADE, unique), `customer_id` (FK), `provider` (`cod`), `method` (`cod`), `amount`, `currency`, `status` (`Pending`/`Paid`/`Refunded`/`Cancelled`), `transaction_ref` |
| 8 | `demo_payment_attempts` | Isolated educational Online Payment `DEMO MODE` telemetry | `attempt_id` (String) | `customer_id` (FK CASCADE), `channel` (`demo_upi`/`demo_card`/`demo_netbanking`), `simulated_outcome` (`DEMO_SUCCESS`/`DEMO_FAILED`), `amount`, `disclaimer` |
| 9 | `revoked_tokens` | Logged-out JWT ID blacklist (`jti`) | `jti` (String) | `revoked_at`, `expires_at` |
| 10 | `returns` | Customer return requests | `return_id` (String) | `order_id` (FK -> `orders.order_id`, unique), `reason`, `status`, `created_at` |
| 11 | `refunds` | Refund payout tracking records | `refund_id` (String) | `order_id` (FK -> `orders.order_id`, unique), `amount`, `status`, `initiated_at`, `expected_date` |
| 12 | `support_tickets` | Customer complaints & Tier-2 human escalations | `ticket_id` (String) | `customer_id` (FK), `order_id` (FK nullable), `category`, `priority`, `description`, `status`, `assigned_to`, `reason_for_escalation`, `escalated_at` |
| 13 | `audit_logs` | Request, intent, escalation & latency audit trail | `id` (Int) | `request_id`, `customer_id`, `intent`, `function_called`, `api_result`, `success`, `escalation`, `response_time_ms`, `timestamp` |
| 14 | `ai_conversations` | Customer-isolated AI chat sessions | `conversation_id` (String) | `owner_key` (`CUST...` or `ANON:...`), `customer_id`, `title`, `context_json`, `message_count`, `updated_at` |
| 15 | `ai_messages` | Turn-by-turn user/assistant chat messages | `id` (Int) | `conversation_id` (FK -> `ai_conversations.conversation_id` ON DELETE CASCADE), `role`, `content`, `intent`, `language`, `metadata_json` |
| 16 | `product_views` | Real catalog product view events for AI analytics | `id` (Int) | `product_id` (FK CASCADE), `customer_id`, `viewed_at` |
| 17 | `whatsapp_preferences` | Customer WhatsApp opt-in & ownership verification flags | `phone_number` (String) | `customer_id` (FK CASCADE, nullable), `opted_in`, `verified_identity`, `pending_action_json` |
| 18 | `whatsapp_messages` | Inbound/outbound WhatsApp log & replay guard | `id` (Int) | `external_message_id` (unique), `direction`, `phone_number`, `customer_id` (FK SET NULL), `message_type`, `delivery_status`, `retry_count`, `escalated_ticket_id` |
| 19 | `whatsapp_notification_logs` | Deduplicated event notification ledger | `id` (Int) | `idempotency_key` (unique), `order_id`, `customer_id`, `event_type`, `template_name`, `status`, `message_id` (FK SET NULL) |

---

## 3. Composite & Performance Indexes

In addition to primary-key and foreign-key indexes, [app/models.py](../../app/models.py) defines targeted performance indexes (also applied safely by `_ensure_column_migrations()`):
- `orders`: `ix_orders_customer_date` (`customer_id`, `order_date`), `ix_orders_status` (`status`), `ix_orders_payment` (`payment_method`, `payment_status`), `ix_orders_date` (`order_date`)
- `support_tickets`: `ix_tickets_cust_status` (`customer_id`, `status`), `ix_tickets_category` (`category`)
- `whatsapp_messages`: `ix_wa_msg_dir_created` (`direction`, `created_at`)

---

## 4. Database Initialization & Idempotent Seeding

Database initialization executes automatically on FastAPI startup via `seed_db()` in [app/services/seed_data.py](../../app/services/seed_data.py) or manually via:

```powershell
python -c "from app.services.seed_data import seed_db; seed_db()"
```

**Seeded Baseline Data (Idempotent — safe across repeated runs):**
- **`100` Products (`PRD101`–`PRD200`)** via `get_100_catalog_products()` across `6` categories (`Electronics`: `18`, `Fashion`: `18`, `Footwear`: `16`, `Home & Kitchen`: `16`, `Beauty & Personal Care`: `16`, `Sports & Fitness`: `16`).
- **`5` Demo Profiles**: `CUST101` (Mahendra Gurjar — customer), `CUST102` (Admin — role `admin`), `CUST103` (customer), `CUST104` (Kailash — customer), `CUST105` (Guest browse).
- **`52` Pre-Seeded Orders** across order lifecycle states (`Processing`, `Confirmed`, `Packed`, `Shipped`, `Out for Delivery`, `Delivered`, `Cancelled`), plus sample `3` returns, `3` refunds, `3` support tickets, and initial customer shipping addresses (`ADDR101` etc.).
- Existing databases are never wiped on startup: `_ensure_column_migrations()` adds missing columns/indexes safely while preserving existing orders and user accounts.
