import json
from datetime import datetime, timezone
from typing import Dict, List, Optional, Set
from sqlalchemy.orm import Session
from app.models import Order, OrderItem, Product, Payment


FREE_DELIVERY_THRESHOLD = 499.0
STANDARD_DELIVERY_FEE = 49.0

CANCELLABLE_STATUSES: Set[str] = {
    "Pending",
    "Order Placed",
    "Processing",
    "Confirmed",
    "Preparing to Ship",
    "Packed",
}

ALLOWED_STATUS_TRANSITIONS: Dict[str, Set[str]] = {
    "Pending": {"Confirmed", "Processing", "Cancelled"},
    "Order Placed": {"Confirmed", "Processing", "Cancelled"},
    "Confirmed": {"Processing", "Packed", "Shipped", "Cancelled"},
    "Processing": {"Confirmed", "Packed", "Shipped", "Cancelled"},
    "Preparing to Ship": {"Packed", "Shipped", "Cancelled"},
    "Packed": {"Shipped", "Out for Delivery", "Cancelled"},
    "Shipped": {"Out for Delivery", "Delivered"},
    "Out for Delivery": {"Delivered"},
    "Delivered": {"Return Requested", "Returned"},
    "Return Requested": {"Returned"},
    "Cancelled": set(),
    "Returned": set(),
}


def utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def calculate_totals(subtotal: float, discount_savings: float = 0.0) -> Dict[str, float]:
    """Server-side price & shipping calculator (never trusts client amounts)."""
    clean_subtotal = round(max(0.0, float(subtotal)), 2)
    delivery_fee = 0.0 if clean_subtotal >= FREE_DELIVERY_THRESHOLD or clean_subtotal == 0 else STANDARD_DELIVERY_FEE
    total = round(clean_subtotal + delivery_fee, 2)
    return {
        "subtotal": clean_subtotal,
        "discount_savings": round(max(0.0, float(discount_savings)), 2),
        "delivery_fee": delivery_fee,
        "total": total,
    }


def serialize_order(order: Order) -> dict:
    """Uniformly serializes an Order with backward-compatible primary fields + Phase 2 items & shipping."""
    parsed_address = None
    if order.shipping_address:
        try:
            parsed_address = json.loads(order.shipping_address)
        except Exception:
            parsed_address = {"raw": order.shipping_address}

    items_list: List[dict] = []
    if order.items:
        for it in order.items:
            items_list.append({
                "product_id": it.product_id,
                "product_name": it.product_name,
                "unit_price": it.unit_price,
                "quantity": it.quantity,
                "line_total": it.line_total,
            })
    else:
        # Backward compatibility for seeded/legacy single-product orders
        unit_price = round(float(order.amount) / max(1, int(order.quantity or 1)), 2)
        items_list.append({
            "product_id": order.product_id,
            "product_name": order.product.name if order.product else "Unknown Product",
            "unit_price": unit_price,
            "quantity": order.quantity or 1,
            "line_total": float(order.amount),
        })

    primary_name = (
        items_list[0]["product_name"]
        if len(items_list) == 1
        else f"{items_list[0]['product_name']} (+{len(items_list) - 1} more)"
    )

    return {
        "order_id": order.order_id,
        "status": order.status,
        "expected_delivery": order.expected_delivery,
        "tracking_available": order.status != "Cancelled",
        "product_name": primary_name if order.items else (order.product.name if order.product else "Unknown Product"),
        "product_id": order.product_id,
        "quantity": order.quantity,
        "customer_id": order.customer_id,
        "subtotal": order.subtotal if order.subtotal is not None else float(order.amount),
        "discount_amount": order.discount_amount or 0.0,
        "delivery_fee": order.delivery_fee or 0.0,
        "amount": float(order.amount),
        "payment_method": order.payment_method or "cod",
        "payment_status": order.payment_status or "Pending",
        "payment_reference": order.payment_reference,
        "shipping_address": parsed_address,
        "tracking_number": order.tracking_number,
        "courier_name": order.courier_name,
        "items": items_list,
        "order_date": order.order_date,
        "delivered_date": order.delivered_date,
    }


def restore_inventory_for_order(db: Session, order: Order) -> None:
    """Restores product stock when an eligible order transitions to Cancelled."""
    if order.items:
        for item in order.items:
            prod = db.query(Product).filter(Product.product_id == item.product_id).first()
            if prod:
                prod.stock = int(prod.stock or 0) + int(item.quantity or 0)
    else:
        prod = db.query(Product).filter(Product.product_id == order.product_id).first()
        if prod:
            prod.stock = int(prod.stock or 0) + int(order.quantity or 1)


def update_payment_on_cancel(db: Session, order: Order) -> None:
    now = utcnow_naive()
    new_pay_status = "Refunded" if (order.payment_status or "").lower() == "paid" else "Cancelled"
    order.payment_status = new_pay_status
    payment = db.query(Payment).filter(Payment.order_id == order.order_id).first()
    if payment:
        payment.status = new_pay_status
        payment.updated_at = now
