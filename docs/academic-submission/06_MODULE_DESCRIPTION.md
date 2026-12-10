# 06 — Module-Wise Description

This document explains all **13 implemented software modules** verified across `app/` and `frontend/src/`.

---

## 1. Customer Storefront (`Home.js`, `Header.js`, `Footer.js`)
- **Purpose**: Serves as the primary entry point (`#/`) featuring the ShopSathi AI visual identity (`#2563EB` Primary Blue, `#0F172A` Deep Navy, `#06B6D4` Cyan Accent, `#F8FAFC` background).
- **Sections**: Top utility strip, global search bar, AI launcher shortcut, 6 department category cards, Deal of the Day, Trending Products (live catalog data), Best Sellers (honestly labeled demo picks), Shop-by-Category tabs, AI promo section, Trust strip, and mobile bottom navigation.

---

## 2. Product Catalog (`catalog_seed.py`, `products.py`, `Products.js`, `ProductDetail.js`)
- **Dataset**: Exactly `100` unique seeded products (`PRD101`–`PRD200`) preserving baseline `PRD101`–`PRD106`:
  - `Electronics`: `18` products
  - `Fashion`: `18` products
  - `Footwear`: `16` products
  - `Home & Kitchen`: `16` products
  - `Beauty & Personal Care`: `16` products
  - `Sports & Fitness`: `16` products
- **Features**: Local SVG product and category artwork (`app/static/images/`), MRP vs. selling price discount badges, JSON technical specifications, honest demo rating disclaimers, return policy badge, pincode delivery estimator (demo), and `POST /products/{id}/view` analytics tracking.

---

## 3. Search & Filtering (`GET /products/catalog`, `GET/POST /products/search`)
- **Server-Side Filtering**: Supports pagination (`page`, `limit`), category, subcategory, brand, minimum/maximum price, minimum rating, `in_stock`, and `returnable` flags.
- **Sorting**: Supports `relevance`, `price_asc`, `price_desc`, `rating`, and `newest`.
- **Multilingual Tags**: Indexes common Hindi and Hinglish keywords in product `tags` (e.g., *joota*, *ghadi*, *headphone*) alongside product name, brand, and description.

---

## 4. Cart & Wishlist (`cart.py`, `Cart.js`, `Wishlist.js`, `store/index.js`)
- **Dual-Mode Sync**: Anonymous shoppers store cart and wishlist items in `localStorage`. On login/registration, `POST /cart/sync` merges local cart items into the relational `cart_items` table (`uq_cart_customer_product`).
- **Stock Protection**: Adding or updating quantities validates against current DB stock (`HTTP 400` if requested quantity exceeds stock). Wishlist items support one-click **Move to Cart**.

---

## 5. Authentication & Authorization (`auth.py`, `security.py`, `Login.js`)
- **Registration (`POST /auth/register`)**: Enforces valid name/email/10-digit phone/strong password, hashes password with `bcrypt`, assigns `role="customer"` strictly server-side, and returns a signed `HS256` JWT Bearer token.
- **Login & Logout (`POST /auth/login`, `POST /auth/logout`)**: Accepts email or `customer_id`; verifies active flag (`is_active`) and bcrypt hash; logout records token `jti` into `revoked_tokens`.
- **RBAC (`require_admin`)**: Admin endpoints inspect live DB `role` so spoofed frontend headers or standard customer JWTs receive `HTTP 403 Forbidden`.

---

## 6. Profile & Address Management (`Profile.js`, `/auth/me`, `/auth/addresses`)
- **Profile View & Update**: Authenticated users inspect and edit `name` and `phone` via `GET/PATCH /auth/me`. `password_hash` is never serialized.
- **Address Book**: CRUD endpoints (`/auth/addresses`) store delivery addresses with 6-digit Indian PIN codes, 10-digit phone validation, and `is_default` toggling.

---

## 7. Checkout & Order Management (`orders.py`, `order_service.py`, `Checkout.js`, `Orders.js`, `OrderDetail.js`)
- **Atomic Checkout (`POST /orders/checkout`)**:
  1. Checks `idempotency_key` to prevent duplicate order placement or double stock deduction.
  2. Calculates subtotal, discount savings, delivery fee (`Free >= ₹499`, else `₹49`), and total strictly server-side via `calculate_totals()`.
  3. Performs conditional SQL stock update (`stock >= quantity`) and rolls back cleanly if stock is insufficient.
  4. Snapshots delivery address JSON, creates `Order` + `OrderItem` rows + COD `Payment` row, and clears `cart_items`.
- **Tracking & Cancellation**: Customers view 6-step delivery timelines, cancel pre-shipped orders (`CANCELLABLE_STATUSES`), trigger automatic inventory restoration (`restore_inventory_for_order`), check 7-day return eligibility, check refunds, and escalate support tickets (`returns.py`, `refunds.py`, `support.py`).

---

## 8. Cash on Delivery (COD) Payment (`payment_service.py`, `orders.py`, `admin.py`)
- **Status:** **Active & Fully Functional**.
- Creates an `Order` (`payment_method="cod"`, `payment_status="Pending"`, `payment_reference="COD-{order_id}"`) paired with a `payments` row (`provider="cod"`, `status="Pending"`).
- Admins mark COD collected (`Paid`) or reset (`Pending`) via `PATCH /admin/orders/{order_id}/payment` (blocked on `Cancelled`/`Returned` orders and recorded in `audit_logs`), or auto-settle on `Delivered`.

---

## 9. Demo Online Payment Simulator (`payments.py`, `Checkout.js`)
- **Status:** **DEMO MODE ONLY (No Real Transactions / No External Gateway)**.
- Allows interactive simulation of `demo_upi`, `demo_card`, or `demo_netbanking` (`DEMO_SUCCESS` / `DEMO_FAILED`) via `POST /payments/demo/simulate`.
- Uses `ConfigDict(extra="forbid")` to reject any card number, CVV, or UPI PIN fields (`422`), stores entries strictly in `demo_payment_attempts`, returns `is_real_payment: false`, never creates `Payment` records, and never marks any order `Paid`. Legacy `POST /orders/payment/verify` is disabled (`400 Bad Request`).

---

## 10. Gemini Smart Shopping & Voice Assistant (`ai.py`, `gemini_service.py`, `recommendation_service.py`, `comparison_service.py`, `ai_assistant_service.py`, `AiLauncher.js`)
- **Google Gemini Integration**: Server-side calls via official `google-genai` (`gemini-3.5-flash-lite`), bounded by `AI_TIMEOUT_SECONDS=12` and rate-limited by `enforce_ai_rate_limit` (`30/min`).
- **Database Grounding**: Only recommends active DB products (`PRD101`–`PRD200`), computes real spec comparisons (`"Not specified"` for missing attributes), persists customer-isolated conversations (`ai_conversations` / `ai_messages` with `403` cross-user guard), and gracefully uses English/Hindi/Hinglish fallback rules when unconfigured or offline.
- **Voice Companion**: Browser W3C Web Speech API with live transcript display, spoken ID formatting, and microphone mutex protection.

---

## 11. Admin Dashboard (`admin.py`, `ai_insights_service.py`, `AdminDashboard.js`)
- Protected by `require_admin` at `#/admin`.
- Tabs: **Overview KPIs** (real DB revenue, orders, low-stock count), **Products & Stock CRUD**, **Orders & Courier Fulfillment**, **Payments & Demo Telemetry** (Real COD pending/collected vs. isolated Demo counters + one-click Collect COD), **Customers** (account active toggle & order history), **AI Business Insights** (`Most Purchased`, `Most Viewed`, `Category Demand`, `7d`/`30d` trends + optional Gemini executive summary), and **WhatsApp Support Monitor**.

---

## 12. Inventory Management (`order_service.py`, `admin.py`)
- Enforces `stock >= 0` everywhere: cart updates cap against stock, conditional SQL checkout updates prevent overselling, eligible customer/admin cancellations restore quantities atomically (`restore_inventory_for_order`), and admins manage stock counts directly (`PATCH /admin/products/{id}/stock`) with low-stock alerts (`stock <= 10`).

---

## 13. WhatsApp / Kipps.AI Foundation (`whatsapp.py`, `kipps_service.py`, `whatsapp_service.py`, `schemas_whatsapp.py`)
- **Status:** **Postponed / Disabled by Default (`KIPPS_WHATSAPP_ENABLED=false`)**.
- Preserves verified adapter architecture (`mocked_adapter_foundation`), HMAC-SHA256 webhook signature validation, unique `external_message_id` replay deduplication, customer identity ownership checks, `STOP`/`START` opt-out preferences (`whatsapp_preferences`), notification deduplication (`whatsapp_notification_logs`), and Admin retry UI (`GET /whatsapp/admin/overview`). No external WhatsApp messages are dispatched without official Kipps.AI credentials.
