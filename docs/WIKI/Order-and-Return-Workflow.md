# Cart, Checkout & Order Lifecycle Workflow

This guide documents end-to-end cart synchronization, atomic checkout, cancellations, returns, and refunds (`app/routers/orders.py`, `app/services/order_service.py`, `app/routers/returns.py`, `app/routers/refunds.py`).

---

## 1. Cart & Pricing Rules
- Guest carts live in `localStorage` and merge automatically into SQLite `cart_items` on login (`POST /cart/sync`).
- Every quantity update validates against live `Product.stock`.
- `calculate_totals()` enforces server-side totals (`Free delivery >= ₹499`, else `₹49` standard fee) and ignores client-supplied prices.

---

## 2. Atomic COD Checkout & Idempotency

```mermaid
flowchart TD
    Req["POST /orders/checkout (COD + idempotency_key)"] --> Idem{"Existing order with\nsame idempotency_key?"}
    Idem -- Yes --> Ret["Return existing Order (no duplicate deduction)"]
    Idem -- No --> Stk{"Product stock >=\nordered qty?"}
    Stk -- No --> Fail["Rollback TX -> HTTP 400 Insufficient Stock"]
    Stk -- Yes --> Tx["Atomic SQLite TX:\n1. Decrement Product.stock\n2. Create Order + OrderItems\n3. Create COD Payment (Pending)\n4. Snapshot shipping_address JSON\n5. Clear cart_items"]
    Tx --> Done["HTTP 201 OrderResponse"]
```

---

## 3. Order Transitions, Cancellation & 7-Day Returns
- **Allowed Status Transitions (`ALLOWED_STATUS_TRANSITIONS`)**: Validates movement across `Pending` / `Order Placed` ➔ `Confirmed` ➔ `Processing` ➔ `Packed` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered`. Terminal states (`Cancelled`, `Returned`) cannot transition further.
- **Cancellation & Stock Restoration**: Customer cancellation (`POST /orders/{id}/cancel`) and Admin cancellation apply only to `CANCELLABLE_STATUSES` (`Pending`, `Order Placed`, `Processing`, `Confirmed`, `Preparing to Ship`, `Packed`). Eligible cancellations restore `Product.stock` atomically via `restore_inventory_for_order()` and update payment status (`Cancelled` / `Refunded`).
- **7-Day Return Policy Guard**: Returns require `status == "Delivered"`, `product.returnable == True`, and delivery within `7` days. Non-returnable hygiene SKUs and expired orders are rejected automatically.
- **Refund Tracking**: `GET /orders/{id}/refund` returns refund status (`Initiated`, `Processing`, `Completed`) and payout dates strictly for the order owner.

![Order History & Tracking](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/07-order-tracking.png)
*Customer Order History & Fulfillment Tracking (`#/orders`).*

**Navigation:** [Home](Home.md) · [COD & Demo Payment](COD-and-Demo-Payment.md) · [Support & Escalation](Support-and-Escalation-Workflow.md)
