# ShopSathi AI — Payment Architecture: COD + Online Payment DEMO MODE

## Business Policy Summary

1. **Cash on Delivery (COD) is the ONLY currently functional real payment method.**
2. **Online Payment is strictly a `DEMO MODE` educational simulation.**
3. **No external payment gateway** (Razorpay, Stripe, Paytm, or live UPI/bank processor) is connected at this stage.
4. Real online payment gateway integration is **deferred** to a future production milestone.

---

## 1. Cash on Delivery (COD) Lifecycle

- **Checkout (`POST /orders/checkout` with `payment_method: "cod"`)**:
  - Validates authentication, delivery address, server-side totals, and `idempotency_key`.
  - Atomically deducts inventory (`WHERE stock >= quantity`) inside a DB transaction.
  - Creates `Order` (`status="Confirmed"`, `payment_method="cod"`, `payment_status="Pending"`, `payment_reference="COD-{order_id}"`) and matching `Payment` row (`provider="cod"`, `status="Pending"`).
- **Customer Visibility**:
  - Order Confirmation (`#/order-confirmation/:id`), My Orders (`#/orders`), and Order Detail (`#/orders/:id`) display **COD • Payment Pending (Pay on Delivery)** until collected, then **COD • Collected (Paid)**.
- **Authorized Admin COD Collection (`PATCH /admin/orders/{order_id}/payment`)**:
  - Restricted to admin JWT accounts (`require_admin`).
  - Allows marking active COD orders as `"Paid"` (Collected) or resetting to `"Pending"` (blocked on `Cancelled` / `Returned` / `Return Requested` orders), logging every update to `audit_logs`.
  - Marking an order `Delivered` via `PATCH /admin/orders/{order_id}/status` also settles COD payment status to `Paid`.
- **Cancellation & Returns**:
  - Cancelling an eligible COD order restores inventory idempotently and updates payment status to `Cancelled`.

---

## 2. Online Payment (`DEMO MODE ONLY`)

- **Checkout UI (`#/checkout`)**:
  - Displays a prominent **`DEMO MODE`** badge and explicit explanation that **no real money is charged** and **no order is marked Paid**.
  - Collects **zero** card numbers, CVVs, UPI PINs, or bank credentials.
  - Lets users test `UPI (Demo)`, `Card (Demo)`, or `NetBanking (Demo)` by clicking **Simulate Success (Demo)** or **Simulate Failure (Demo)**, plus a one-click option to **Switch to COD to Place Real Order**.
- **Backend Simulation API (`POST /payments/demo/simulate`)**:
  - Uses `ConfigDict(extra="forbid")` to reject any sensitive credential fields (`422`) if submitted.
  - Saves an isolated `DemoPaymentAttempt` record inside `demo_payment_attempts` (`DEMO_SUCCESS` or `DEMO_FAILED`).
  - Returns `is_real_payment: false`, `order_marked_paid: false`, and never touches `orders` or `payments`.
- **Legacy Verification Endpoint (`POST /orders/payment/verify`)**:
  - Intentionally disabled (`400 Bad Request`) so spoofed online verification calls can never mark any real order `Paid`.

---

## 3. Admin Payments & Demo Telemetry Separation

- **`GET /admin/dashboard`** and **`GET /admin/payments/overview`** track **Real COD Collections** (`cod_orders_count`, `cod_pending_count`, `cod_pending_amount`, `cod_collected_count`, `cod_collected_amount`) completely separate from **Demo Online Attempts** (`demo_attempts_total`, `demo_success_count`, `demo_failed_count`).
- Demo simulation amounts are **never** included in real collected COD revenue or order revenue totals.
