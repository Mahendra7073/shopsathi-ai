# ShopSathi AI — Database Schema & Integrity Documentation

**Engine**: SQLite (`shopsathi.db`) via SQLAlchemy 2.0 ORM (`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;`).

---

## Tables Overview (19 Relational Tables)

1. **`products`**
   - `product_id` (PK), `name`, `category`, `subcategory`, `brand`, `price`, `mrp`, `description`, `stock` (>= 0), `returnable`, `rating`, `review_count`, `image_url`, `specifications`, `tags`, `is_featured`, `is_active` (soft deactivation flag).
2. **`customers`**
   - `customer_id` (PK), `name`, `phone`, `email` (indexed), `password_hash` (bcrypt, never serialized in API responses), `role` (`customer` | `admin`), `is_active` (account disable/enable toggle), `created_at`.
3. **`addresses`**
   - `address_id` (PK), `customer_id` (FK -> `customers.customer_id` ON DELETE CASCADE), `label`, `full_name`, `phone`, `address_line1`, `address_line2`, `city`, `state`, `pincode`, `is_default`, `created_at`.
4. **`cart_items`**
   - `id` (PK), `customer_id` (FK -> `customers.customer_id` ON DELETE CASCADE), `product_id` (FK -> `products.product_id` ON DELETE CASCADE), `quantity`, `updated_at`.
   - Unique constraint: `(customer_id, product_id)`.
5. **`orders`**
   - `order_id` (PK), `customer_id` (FK -> `customers.customer_id`), `product_id` (FK -> `products.product_id`), `quantity`, `subtotal`, `discount_amount`, `delivery_fee`, `amount`, `status`, `payment_method`, `payment_status`, `payment_reference`, `shipping_address` (JSON snapshot), `tracking_number`, `courier_name`, `idempotency_key` (indexed for duplicate checkout protection), `order_date`, `expected_delivery`, `delivered_date`, `updated_at`.
   - Indexes: `(customer_id, order_date)`, `(status)`, `ix_orders_payment` (`payment_method`, `payment_status`), `ix_orders_date` (`order_date`).
6. **`order_items`**
   - `id` (PK), `order_id` (FK -> `orders.order_id` ON DELETE CASCADE), `product_id` (FK -> `products.product_id`), `product_name`, `unit_price`, `quantity`, `line_total`.
7. **`payments`**
   - `payment_id` (PK), `order_id` (FK -> `orders.order_id` ON DELETE CASCADE, unique), `customer_id` (FK -> `customers.customer_id`), `provider` (`cod`), `method` (`cod`), `amount`, `currency`, `status` (`Pending`, `Paid`, `Refunded`, `Cancelled`), `transaction_ref`, `gateway_order_id`, `gateway_payment_id`, `created_at`, `updated_at`.
8. **`demo_payment_attempts`**
   - `attempt_id` (PK), `customer_id` (FK -> `customers.customer_id` ON DELETE CASCADE), `channel` (`demo_upi`, `demo_card`, `demo_netbanking`), `simulated_outcome` (`DEMO_SUCCESS`, `DEMO_FAILED`), `amount`, `currency`, `disclaimer`, `created_at`.
   - Isolated strictly from real `payments` and `orders`; stores zero card/CVV/PIN fields.
9. **`revoked_tokens`**
   - `jti` (PK), `revoked_at`, `expires_at` — tracks JWT tokens logged out via `POST /auth/logout`.
10. **`returns`**, **`refunds`**, **`support_tickets`**, **`audit_logs`**
    - Post-purchase returns, refunds, customer support escalations, and immutable audit trail.
    - `support_tickets` indexes: `customer_id`, `status`, `ix_tickets_cust_status` (`customer_id`, `status`), `ix_tickets_category` (`category`).
11. **`ai_conversations`**, **`ai_messages`**, **`product_views`**
    - Phase 3 isolated customer conversation memory (`customer_id` ownership enforced) and product view analytics tracking.
12. **`whatsapp_preferences`**, **`whatsapp_messages`**, **`whatsapp_notification_logs`**
    - Phase 4B future-integration foundation for WhatsApp opt-in/opt-out preferences, inbound/outbound message logging (`ix_wa_msg_dir_created` on `(direction, created_at)`), and notification deduplication (disabled by default via `KIPPS_WHATSAPP_ENABLED=false`).

---

## Schema Migration & Seeding Safety

- `app/services/seed_data.py` runs `Base.metadata.create_all()` followed by `_ensure_column_migrations()` using `PRAGMA table_info(...)` + `ALTER TABLE ... ADD COLUMN` so existing SQLite databases upgrade cleanly without dropping tables or erasing orders/customers.
- Catalog seeding is idempotent: all 100 products (`PRD101`–`PRD200`) and starter demo credentials/addresses are synchronized cleanly across restarts without duplicates.
