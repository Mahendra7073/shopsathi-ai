# COD & Online Payment `DEMO MODE` Architecture

ShopSathi AI maintains strict separation between real retail accounting (**Cash on Delivery**) and non-monetary educational payment demonstrations (**Online Payment `DEMO MODE`**).

---

## 1. Cash on Delivery (`cod` — Sole Functional Real Payment Method)
- Selected cleanly on `#/checkout` and accepted by `POST /orders/checkout`.
- `payment_service.initiate_payment()` accepts only `SUPPORTED_REAL_PAYMENT_METHODS = {"cod"}`, generating `payment_reference="COD-{order_id}"`, `status="Pending"`, and a matching row in `payments`.
- Authorized Admins collect COD payments via `PATCH /admin/orders/{order_id}/payment` (`Paid`) or when transitioning orders to `Delivered`. Cancelled orders restore inventory and mark payment `Cancelled`.

---

## 2. Online Payment (`DEMO MODE ONLY`)
- **Zero Real Charges & Zero Sensitive Inputs**: `#/checkout` shows a prominent `DEMO MODE` notice and allows simulating `demo_upi`, `demo_card`, or `demo_netbanking` (`DEMO_SUCCESS` / `DEMO_FAILED`).
- **Strict Pydantic Isolation (`POST /payments/demo/simulate`)**: Uses `ConfigDict(extra="forbid")` to reject unexpected credential fields (`card_number`, `cvv`, `upi_pin` ➔ `HTTP 422`), writes only to `demo_payment_attempts`, and returns `is_real_payment: false`.
- **Anti-Spoofing Guard**: Legacy `POST /orders/payment/verify` is intentionally disabled (`HTTP 400`) so simulated online outcomes can never mark a real `Order` as `Paid`.
- **Admin Telemetry Separation**: `GET /admin/payments/overview` reports Real COD totals separately from Demo Online simulation attempts.

![Checkout COD vs Demo Mode](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/06-checkout.png)
*Secure Checkout (`#/checkout`) separating active Cash on Delivery from the educational `DEMO MODE` online simulator.*

See also [`docs/PAYMENTS_COD_DEMO.md`](../PAYMENTS_COD_DEMO.md). **Navigation:** [Home](Home.md) · [Order Workflow](Order-and-Return-Workflow.md) · [Admin & RBAC](Admin-Dashboard-and-Inventory.md)
