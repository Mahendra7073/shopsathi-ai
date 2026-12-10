import json
import time
import urllib.parse
import uuid
from datetime import timedelta
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query, Security
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.logging_config import log_api_call
from app.core.security import verify_api_key, require_current_customer
from app.models import Address, CartItem, Customer, Order, OrderItem, Payment, Product
from app.schemas import (
    CheckoutRequest,
    OrderCancelRequest,
    OrderCancelResponse,
    OrderLookupRequest,
    OrderResponse,
    PaymentVerifyRequest,
)
from app.services.order_service import (
    CANCELLABLE_STATUSES,
    calculate_totals,
    restore_inventory_for_order,
    serialize_order,
    update_payment_on_cancel,
    utcnow_naive,
)
from app.services.payment_service import (
    SUPPORTED_PAYMENT_METHODS,
    build_payment_model,
    initiate_payment,
    verify_razorpay_signature,
)

router = APIRouter(prefix="/orders", tags=["Orders"])


def _generate_order_id(db: Session) -> str:
    while True:
        candidate = f"ORD{uuid.uuid4().hex[:6].upper()}"
        if not db.query(Order).filter(Order.order_id == candidate).first():
            return candidate


@router.get("", response_model=List[OrderResponse], summary="List all orders")
def list_orders(
    customer_id: Optional[str] = None,
    order_id: Optional[str] = Query(None, description="Optional order ID filter e.g. ORD1001"),
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    """
    Retrieve list of orders for the authenticated customer.
    Enforces customer order isolation.
    """
    if customer_id and customer_id.strip():
        req_cid = customer_id.strip().upper()
        if req_cid != current_customer.customer_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. You can only view orders associated with your account.",
            )

    query = db.query(Order).filter(Order.customer_id == current_customer.customer_id)
    if order_id and order_id.strip():
        target_oid = order_id.strip().upper()
        query = query.filter(Order.order_id == target_oid)

    orders = query.order_by(Order.order_date.desc()).all()
    return [serialize_order(o) for o in orders]


@router.post("/checkout", response_model=OrderResponse, status_code=status.HTTP_201_CREATED, summary="Validate cart/stock & place order atomically")
def checkout_order(
    payload: CheckoutRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    """
    Places a real database order using server-calculated pricing and atomic inventory deduction.
    - Prevents duplicate submissions via idempotency_key.
    - Never trusts client prices or roles.
    - Enforces atomic conditional stock decrement so overselling / negative stock cannot happen.
    """
    start_time = time.time()

    clean_idem = payload.idempotency_key.strip() if payload.idempotency_key else None
    if clean_idem:
        existing_order = (
            db.query(Order)
            .filter(
                Order.customer_id == current_customer.customer_id,
                Order.idempotency_key == clean_idem,
            )
            .first()
        )
        if existing_order:
            return serialize_order(existing_order)

    method = (payload.payment_method or "cod").strip().lower()
    if method not in SUPPORTED_PAYMENT_METHODS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported payment method '{payload.payment_method}'. Use cod, upi, card, or razorpay.",
        )

    address_dict = None
    if payload.address_id:
        addr = db.query(Address).filter(Address.address_id == payload.address_id.strip().upper()).first()
        if not addr:
            raise HTTPException(status_code=404, detail="Selected shipping address not found.")
        if addr.customer_id != current_customer.customer_id:
            raise HTTPException(status_code=403, detail="Access denied to selected address.")
        address_dict = {
            "address_id": addr.address_id,
            "label": addr.label,
            "full_name": addr.full_name,
            "phone": addr.phone,
            "address_line1": addr.address_line1,
            "address_line2": addr.address_line2,
            "city": addr.city,
            "state": addr.state,
            "pincode": addr.pincode,
        }
    elif payload.shipping_address:
        sa = payload.shipping_address
        address_dict = {
            "full_name": sa.full_name.strip(),
            "phone": sa.phone,
            "email": sa.email or current_customer.email,
            "address_line1": sa.address_line1.strip(),
            "address_line2": sa.address_line2.strip() if sa.address_line2 else None,
            "city": sa.city.strip(),
            "state": sa.state.strip(),
            "pincode": sa.pincode,
        }
    else:
        default_addr = (
            db.query(Address)
            .filter(Address.customer_id == current_customer.customer_id)
            .order_by(Address.is_default.desc(), Address.created_at.desc())
            .first()
        )
        if not default_addr:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Please provide a delivery address or select a saved address.",
            )
        address_dict = {
            "address_id": default_addr.address_id,
            "label": default_addr.label,
            "full_name": default_addr.full_name,
            "phone": default_addr.phone,
            "address_line1": default_addr.address_line1,
            "address_line2": default_addr.address_line2,
            "city": default_addr.city,
            "state": default_addr.state,
            "pincode": default_addr.pincode,
        }

    requested_lines: List[tuple[str, int]] = []
    used_backend_cart = False
    if payload.items and len(payload.items) > 0:
        merged = {}
        for line in payload.items:
            pid = line.product_id.strip().upper()
            merged[pid] = merged.get(pid, 0) + int(line.quantity)
        requested_lines = list(merged.items())
    else:
        cart_rows = (
            db.query(CartItem)
            .filter(CartItem.customer_id == current_customer.customer_id)
            .order_by(CartItem.id.asc())
            .all()
        )
        if not cart_rows:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Your shopping cart is empty. Add items before checking out.",
            )
        requested_lines = [(row.product_id, row.quantity) for row in cart_rows]
        used_backend_cart = True

    if not requested_lines:
        raise HTTPException(status_code=400, detail="No valid items found for checkout.")

    try:
        subtotal = 0.0
        discount_savings = 0.0
        total_units = 0
        validated_items = []

        for pid, qty in requested_lines:
            if qty <= 0:
                raise HTTPException(status_code=400, detail=f"Invalid quantity for {pid}.")
            prod = db.query(Product).filter(Product.product_id == pid).first()
            if not prod or not prod.is_active:
                raise HTTPException(status_code=404, detail=f"Product {pid} not found or unavailable.")

            res = db.execute(
                text(
                    "UPDATE products SET stock = stock - :qty "
                    "WHERE product_id = :pid AND is_active = 1 AND stock >= :qty"
                ),
                {"qty": qty, "pid": pid},
            )
            if res.rowcount != 1:
                db.rollback()
                current_stock = int(prod.stock or 0)
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Insufficient stock for '{prod.name}'. Requested {qty}, available {current_stock}.",
                )

            unit_price = float(prod.price)
            mrp = float(prod.mrp) if prod.mrp else unit_price
            line_total = round(unit_price * qty, 2)
            subtotal += line_total
            if mrp > unit_price:
                discount_savings += (mrp - unit_price) * qty
            total_units += qty
            validated_items.append({
                "product_id": prod.product_id,
                "product_name": prod.name,
                "unit_price": unit_price,
                "quantity": qty,
                "line_total": line_total,
            })

        totals = calculate_totals(subtotal, discount_savings)
        order_id = _generate_order_id(db)
        now = utcnow_naive()
        pay_init = initiate_payment(order_id, current_customer.customer_id, totals["total"], method)
        eta_date = (now + timedelta(days=4)).strftime("%d %b %Y")
        initial_status = "Confirmed" if method == "cod" else "Pending"

        new_order = Order(
            order_id=order_id,
            customer_id=current_customer.customer_id,
            product_id=validated_items[0]["product_id"],
            quantity=total_units,
            subtotal=totals["subtotal"],
            discount_amount=totals["discount_savings"],
            delivery_fee=totals["delivery_fee"],
            amount=totals["total"],
            status=initial_status,
            payment_method=pay_init["method"],
            payment_status=pay_init["status"],
            payment_reference=pay_init["transaction_ref"],
            shipping_address=json.dumps(address_dict),
            tracking_number=None,
            courier_name=None,
            idempotency_key=clean_idem,
            order_date=now,
            expected_delivery=f"Estimated delivery by {eta_date}",
            delivered_date=None,
            updated_at=now,
        )
        db.add(new_order)
        db.flush()

        for vi in validated_items:
            db.add(
                OrderItem(
                    order_id=order_id,
                    product_id=vi["product_id"],
                    product_name=vi["product_name"],
                    unit_price=vi["unit_price"],
                    quantity=vi["quantity"],
                    line_total=vi["line_total"],
                )
            )

        payment_row = build_payment_model(order_id, current_customer.customer_id, totals["total"], pay_init)
        db.add(payment_row)

        if used_backend_cart or not payload.items:
            db.query(CartItem).filter(CartItem.customer_id == current_customer.customer_id).delete()
        else:
            ordered_pids = [pid for pid, _ in requested_lines]
            db.query(CartItem).filter(
                CartItem.customer_id == current_customer.customer_id,
                CartItem.product_id.in_(ordered_pids),
            ).delete(synchronize_session=False)

        db.commit()
        db.refresh(new_order)

        response_data = serialize_order(new_order)
        log_api_call(
            db=db,
            function_called="checkout_order",
            customer_id=current_customer.customer_id,
            intent="Order Checkout",
            api_result={"order_id": order_id, "amount": totals["total"], "items": len(validated_items)},
            success=True,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        return response_data

    except HTTPException:
        db.rollback()
        raise
    except Exception as exc:
        db.rollback()
        log_api_call(
            db=db,
            function_called="checkout_order",
            customer_id=current_customer.customer_id,
            intent="Order Checkout",
            api_result={"error": str(exc)},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Checkout failed safely without modifying inventory or orders.",
        )


@router.post("/payment/verify", summary="Verify Razorpay payment signature for a pending order")
def verify_payment(
    payload: PaymentVerifyRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    """
    Gateway signature verification interface for Razorpay.
    Never marks a payment 'Paid' without a valid HMAC-SHA256 signature verified against RAZORPAY_KEY_SECRET.
    """
    order = db.query(Order).filter(Order.order_id == payload.order_id.strip().upper()).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")
    if order.customer_id != current_customer.customer_id:
        raise HTTPException(status_code=403, detail="Access denied.")

    if not verify_razorpay_signature(
        payload.gateway_order_id,
        payload.gateway_payment_id,
        payload.gateway_signature,
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Payment verification failed: invalid gateway signature or RAZORPAY_KEY_SECRET not configured.",
        )

    now = utcnow_naive()
    order.payment_status = "Paid"
    order.payment_reference = payload.gateway_payment_id
    if order.status == "Pending":
        order.status = "Confirmed"
    order.updated_at = now

    payment = db.query(Payment).filter(Payment.order_id == order.order_id).first()
    if payment:
        payment.status = "Paid"
        payment.gateway_order_id = payload.gateway_order_id
        payment.gateway_payment_id = payload.gateway_payment_id
        payment.transaction_ref = payload.gateway_payment_id
        payment.updated_at = now

    db.commit()
    return {"success": True, "order_id": order.order_id, "payment_status": "Paid"}


@router.get("/{order_id}", response_model=OrderResponse, summary="Retrieve order status (check_order_status)")
def get_order_status(
    order_id: str,
    order_id_query: Optional[str] = Query(None, alias="order_id", description="Optional query parameter fallback for order_id"),
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    """
    Retrieve real-time status and shipping details for an order.
    Enforces customer order isolation (403 if order belongs to another customer).
    """
    start_time = time.time()

    decoded_path = urllib.parse.unquote(order_id).strip()
    if (decoded_path.startswith("{") and decoded_path.endswith("}")) or not decoded_path:
        if order_id_query and order_id_query.strip():
            effective_order_id = urllib.parse.unquote(order_id_query).strip().upper()
        else:
            effective_order_id = decoded_path.upper()
    else:
        effective_order_id = decoded_path.upper()

    order = db.query(Order).filter(Order.order_id == effective_order_id).first()

    if not order:
        log_api_call(
            db=db,
            function_called="check_order_status",
            intent="Order Tracking",
            api_result={"error": f"Order {effective_order_id} not found"},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Order {effective_order_id} not found. Please verify the order ID.",
        )

    if order.customer_id != current_customer.customer_id:
        log_api_call(
            db=db,
            function_called="check_order_status",
            customer_id=current_customer.customer_id,
            intent="Order Tracking",
            api_result={"error": f"Access denied for order {effective_order_id}"},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only view orders associated with your account.",
        )

    response_data = serialize_order(order)
    log_api_call(
        db=db,
        function_called="check_order_status",
        customer_id=order.customer_id,
        intent="Order Tracking",
        api_result={"order_id": order.order_id, "status": order.status},
        success=True,
        response_time_ms=(time.time() - start_time) * 1000,
    )
    return response_data


@router.post("/lookup", response_model=OrderResponse, summary="Lookup order status via JSON body (check_order_status_post)")
def lookup_order_status(
    payload: OrderLookupRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    order_id_clean = payload.order_id.strip().upper()
    return get_order_status(order_id=order_id_clean, db=db, current_customer=current_customer, api_key=api_key)


@router.post("/{order_id}/cancel", response_model=OrderCancelResponse, summary="Cancel eligible order (cancel_order)")
def cancel_order(
    order_id: str,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    """
    Cancel an order if eligible and restore reserved product inventory atomically.
    Enforces customer order isolation.
    """
    start_time = time.time()
    order = db.query(Order).filter(Order.order_id == order_id.strip().upper()).first()

    if not order:
        log_api_call(
            db=db,
            function_called="cancel_order",
            intent="Order Cancellation",
            api_result={"error": f"Order {order_id} not found"},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Order {order_id} not found.",
        )

    if order.customer_id != current_customer.customer_id:
        log_api_call(
            db=db,
            function_called="cancel_order",
            customer_id=current_customer.customer_id,
            intent="Order Cancellation",
            api_result={"error": f"Access denied for order {order_id}"},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only cancel orders associated with your account.",
        )

    if order.status == "Cancelled":
        return {
            "success": True,
            "order_id": order.order_id,
            "status": "Cancelled",
            "message": f"Order {order.order_id} is already cancelled.",
        }

    if order.status not in CANCELLABLE_STATUSES:
        log_api_call(
            db=db,
            function_called="cancel_order",
            customer_id=order.customer_id,
            intent="Order Cancellation",
            api_result={"error": f"Cannot cancel order in state '{order.status}'"},
            success=False,
            response_time_ms=(time.time() - start_time) * 1000,
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Order {order.order_id} cannot be cancelled because it is currently in state '{order.status}'.",
        )

    restore_inventory_for_order(db, order)
    update_payment_on_cancel(db, order)
    order.status = "Cancelled"
    order.expected_delivery = "Order cancelled by customer"
    order.updated_at = utcnow_naive()
    db.commit()

    res = {
        "success": True,
        "order_id": order.order_id,
        "status": "Cancelled",
        "message": f"Order {order.order_id} has been successfully cancelled. Any charged amount will be refunded within 3-5 business days.",
    }

    log_api_call(
        db=db,
        function_called="cancel_order",
        customer_id=order.customer_id,
        intent="Order Cancellation",
        api_result=res,
        success=True,
        response_time_ms=(time.time() - start_time) * 1000,
    )
    return res


@router.post("/cancel", response_model=OrderCancelResponse, summary="Cancel order via JSON body (cancel_order_post)")
def cancel_order_post(
    payload: OrderCancelRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
    api_key: str = Security(verify_api_key),
):
    order_id_clean = payload.order_id.strip().upper()
    return cancel_order(order_id=order_id_clean, db=db, current_customer=current_customer, api_key=api_key)
