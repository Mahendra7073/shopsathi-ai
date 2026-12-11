import math
import uuid
from datetime import datetime
from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, or_
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.core.logging_config import log_api_call
from app.core.security import require_admin, require_permission
from app.models import Customer, DemoPaymentAttempt, InventoryMovement, Order, OrderItem, Payment, Product
from app.services.rbac_service import log_security_event
from app.schemas import (
    AdminCodPaymentUpdateRequest,
    AdminCustomerStatusRequest,
    AdminCustomerSummary,
    AdminDashboardResponse,
    AdminOrderStatusUpdateRequest,
    AdminProductCreateRequest,
    AdminProductUpdateRequest,
    AdminStockUpdateRequest,
    OrderResponse,
    ProductResponse,
)
from app.services.catalog_seed import CATEGORY_METADATA, normalize_category_name
from app.services.ai_insights_service import get_admin_ai_insights
from app.services.whatsapp_service import notify_order_event
from app.services.order_service import (
    ALLOWED_STATUS_TRANSITIONS,
    restore_inventory_for_order,
    serialize_order,
    update_payment_on_cancel,
    utcnow_naive,
)

router = APIRouter(prefix="/admin", tags=["Admin Management"], dependencies=[Depends(require_admin)])

LOW_STOCK_THRESHOLD = 10


def _generate_product_id(db: Session) -> str:
    # Prefer sequential PRD201+ style if numeric IDs exist, fallback to hex
    existing_ids = [r[0] for r in db.query(Product.product_id).all()]
    max_num = 200
    for pid in existing_ids:
        if pid.startswith("PRD") and pid[3:].isdigit():
            max_num = max(max_num, int(pid[3:]))
    candidate = f"PRD{max_num + 1}"
    if not db.query(Product).filter(Product.product_id == candidate).first():
        return candidate
    return f"PRD{uuid.uuid4().hex[:6].upper()}"


def _compute_cod_and_demo_metrics(db: Session) -> Dict[str, object]:
    """Compute separated real COD revenue/counts and non-revenue Demo simulation counts."""
    cod_filter = or_(Order.payment_method == "cod", Order.payment_method.is_(None))
    active_states = Order.status.notin_(["Cancelled", "Returned"])
    cod_orders_count = db.query(Order).filter(cod_filter).count()
    cod_pending_count, cod_pending_amount = (
        db.query(func.count(Order.order_id), func.coalesce(func.sum(Order.amount), 0.0))
        .filter(cod_filter, Order.payment_status == "Pending", active_states)
        .first()
    )
    cod_collected_count, cod_collected_amount = (
        db.query(func.count(Order.order_id), func.coalesce(func.sum(Order.amount), 0.0))
        .filter(cod_filter, Order.payment_status == "Paid", active_states)
        .first()
    )
    demo_attempts_total = db.query(DemoPaymentAttempt).count()
    demo_success_count = db.query(DemoPaymentAttempt).filter(
        DemoPaymentAttempt.simulated_outcome == "DEMO_SUCCESS"
    ).count()
    demo_failed_count = db.query(DemoPaymentAttempt).filter(
        DemoPaymentAttempt.simulated_outcome == "DEMO_FAILED"
    ).count()
    return {
        "cod_filter": cod_filter,
        "cod_orders_count": int(cod_orders_count or 0),
        "cod_pending_count": int(cod_pending_count or 0),
        "cod_pending_amount": round(float(cod_pending_amount or 0.0), 2),
        "cod_collected_count": int(cod_collected_count or 0),
        "cod_collected_amount": round(float(cod_collected_amount or 0.0), 2),
        "demo_attempts_total": int(demo_attempts_total or 0),
        "demo_success_count": int(demo_success_count or 0),
        "demo_failed_count": int(demo_failed_count or 0),
    }


@router.get("/dashboard", response_model=AdminDashboardResponse, summary="Live Admin Dashboard Metrics")
def get_admin_dashboard(
    low_stock_threshold: int = Query(LOW_STOCK_THRESHOLD, ge=1, le=100),
    _actor: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    total_products = db.query(Product).count()
    active_products = db.query(Product).filter(Product.is_active == True).count()
    total_customers = db.query(Customer).filter(Customer.customer_id != "CUST105").count()
    active_customers = db.query(Customer).filter(Customer.customer_id != "CUST105", Customer.is_active == True).count()

    total_orders = db.query(Order).count()
    revenue_val = (
        db.query(func.coalesce(func.sum(Order.amount), 0.0))
        .filter(Order.status.notin_(["Cancelled", "Returned"]))
        .scalar()
        or 0.0
    )

    pending_statuses = ["Pending", "Order Placed", "Confirmed", "Processing", "Preparing to Ship", "Packed"]
    pending_orders = db.query(Order).filter(Order.status.in_(pending_statuses)).count()
    delivered_orders = db.query(Order).filter(Order.status == "Delivered").count()
    cancelled_orders = db.query(Order).filter(Order.status == "Cancelled").count()

    low_stock_query = (
        db.query(Product)
        .filter(Product.is_active == True, Product.stock <= low_stock_threshold)
        .order_by(Product.stock.asc(), Product.product_id.asc())
    )
    low_stock_count = low_stock_query.count()
    low_stock_products = low_stock_query.limit(20).all()

    status_rows = db.query(Order.status, func.count(Order.order_id)).group_by(Order.status).all()
    status_breakdown: Dict[str, int] = {str(st): int(cnt) for st, cnt in status_rows}

    recent_orders_rows = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product))
        .order_by(Order.order_date.desc())
        .limit(8)
        .all()
    )
    recent_orders = [serialize_order(o) for o in recent_orders_rows]
    pay_metrics = _compute_cod_and_demo_metrics(db)

    return {
        "total_products": total_products,
        "active_products": active_products,
        "total_customers": total_customers,
        "active_customers": active_customers,
        "total_orders": total_orders,
        "total_revenue": round(float(revenue_val), 2),
        "cod_orders_count": pay_metrics["cod_orders_count"],
        "cod_pending_count": pay_metrics["cod_pending_count"],
        "cod_pending_amount": pay_metrics["cod_pending_amount"],
        "cod_collected_count": pay_metrics["cod_collected_count"],
        "cod_collected_amount": pay_metrics["cod_collected_amount"],
        "demo_attempts_total": pay_metrics["demo_attempts_total"],
        "demo_success_count": pay_metrics["demo_success_count"],
        "demo_failed_count": pay_metrics["demo_failed_count"],
        "pending_orders": pending_orders,
        "delivered_orders": delivered_orders,
        "cancelled_orders": cancelled_orders,
        "low_stock_threshold": low_stock_threshold,
        "low_stock_count": low_stock_count,
        "low_stock_products": low_stock_products,
        "status_breakdown": status_breakdown,
        "recent_orders": recent_orders,
    }


@router.get("/categories", summary="List categories and product counts for admin")
def admin_list_categories(db: Session = Depends(get_db)):
    rows = db.query(Product.category, func.count(Product.product_id)).group_by(Product.category).all()
    count_map = {cat: cnt for cat, cnt in rows}
    categories = []
    seen = set()
    for meta in CATEGORY_METADATA:
        name = meta["name"]
        seen.add(name)
        categories.append({
            "name": name,
            "display_name": meta["display_name"],
            "slug": meta["slug"],
            "count": int(count_map.get(name, 0)),
        })
    for cat, cnt in count_map.items():
        if cat not in seen:
            categories.append({"name": cat, "display_name": cat, "slug": cat.lower().replace(" ", "-"), "count": int(cnt)})
    return categories


@router.get("/products", summary="Admin paginated product listing with low-stock and search filters")
def admin_list_products(
    query: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    low_stock_only: bool = Query(False),
    include_inactive: bool = Query(True),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=200),
    _actor: Customer = Depends(require_permission("products.view")),
    db: Session = Depends(get_db),
):
    q = db.query(Product)
    if not include_inactive:
        q = q.filter(Product.is_active == True)
    norm_cat = normalize_category_name(category)
    if norm_cat:
        q = q.filter(Product.category.ilike(f"%{norm_cat}%"))
    if low_stock_only:
        q = q.filter(Product.stock <= LOW_STOCK_THRESHOLD)
    if query and query.strip():
        kw = f"%{query.strip()}%"
        q = q.filter(
            or_(
                Product.product_id.ilike(kw),
                Product.name.ilike(kw),
                Product.brand.ilike(kw),
                Product.category.ilike(kw),
                Product.subcategory.ilike(kw),
            )
        )

    q = q.order_by(Product.product_id.asc())
    total = q.count()
    total_pages = max(1, math.ceil(total / limit))
    safe_page = min(page, total_pages)
    items = q.offset((safe_page - 1) * limit).limit(limit).all()

    return {
        "items": [ProductResponse.model_validate(i) for i in items],
        "total": total,
        "page": safe_page,
        "limit": limit,
        "total_pages": total_pages,
    }


@router.post("/products", response_model=ProductResponse, status_code=status.HTTP_201_CREATED, summary="Create a new product")
def admin_create_product(
    payload: AdminProductCreateRequest,
    current_admin: Customer = Depends(require_permission("products.create")),
    db: Session = Depends(get_db),
):
    pid = payload.product_id.strip().upper() if payload.product_id else _generate_product_id(db)
    if db.query(Product).filter(Product.product_id == pid).first():
        raise HTTPException(status_code=409, detail=f"Product ID {pid} already exists.")

    mrp_val = float(payload.mrp) if payload.mrp is not None else float(payload.price)
    if mrp_val < payload.price:
        raise HTTPException(status_code=400, detail="MRP must be greater than or equal to selling price.")

    norm_cat = normalize_category_name(payload.category) or payload.category.strip()
    product = Product(
        product_id=pid,
        name=payload.name.strip(),
        category=norm_cat,
        subcategory=payload.subcategory.strip() if payload.subcategory else None,
        brand=(payload.brand or "ShopSathi").strip(),
        price=round(float(payload.price), 2),
        mrp=round(mrp_val, 2),
        description=payload.description or "",
        stock=int(payload.stock),
        returnable=bool(payload.returnable),
        rating=4.4,
        review_count=0,
        image_url=payload.image_url or "/static/images/fallback-product.svg",
        specifications=payload.specifications or "{}",
        tags=payload.tags or "",
        cost_price=round(float(payload.cost_price), 2) if payload.cost_price is not None else None,
        reorder_level=int(payload.reorder_level if payload.reorder_level is not None else 10),
        sku=payload.sku.strip() if payload.sku else None,
        is_featured=bool(payload.is_featured),
        is_active=bool(payload.is_active),
    )
    db.add(product)
    db.flush()
    if int(payload.stock) > 0:
        db.add(
            InventoryMovement(
                movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
                product_id=product.product_id,
                change_qty=int(payload.stock),
                previous_stock=0,
                new_stock=int(payload.stock),
                reason="initial_stock",
                note="Initial product creation",
                actor_id=current_admin.customer_id,
                created_at=utcnow_naive(),
            )
        )
    log_security_event(db, current_admin, "product_created", "Products", "Product", product.product_id, {"name": product.name})
    db.commit()
    db.refresh(product)
    return product


@router.put("/products/{product_id}", response_model=ProductResponse, summary="Update product details")
def admin_update_product(
    product_id: str,
    payload: AdminProductUpdateRequest,
    current_admin: Customer = Depends(require_permission("products.edit")),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {pid} not found.")

    next_price = payload.price if payload.price is not None else product.price
    next_mrp = payload.mrp if payload.mrp is not None else (product.mrp or next_price)
    if next_mrp < next_price:
        raise HTTPException(status_code=400, detail="MRP must be greater than or equal to selling price.")

    if payload.name is not None:
        product.name = payload.name.strip()
    if payload.category is not None:
        product.category = normalize_category_name(payload.category) or payload.category.strip()
    if payload.subcategory is not None:
        product.subcategory = payload.subcategory.strip()
    if payload.brand is not None:
        product.brand = payload.brand.strip()
    if payload.price is not None:
        product.price = round(float(payload.price), 2)
    if payload.mrp is not None:
        product.mrp = round(float(payload.mrp), 2)
    if payload.description is not None:
        product.description = payload.description
    if payload.stock is not None and int(payload.stock) != int(product.stock or 0):
        prev_stk = int(product.stock or 0)
        new_stk = int(payload.stock)
        product.stock = new_stk
        db.add(
            InventoryMovement(
                movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
                product_id=product.product_id,
                change_qty=new_stk - prev_stk,
                previous_stock=prev_stk,
                new_stock=new_stk,
                reason="manual_adjustment",
                note="Updated via product edit",
                actor_id=current_admin.customer_id,
                created_at=utcnow_naive(),
            )
        )
    if payload.returnable is not None:
        product.returnable = payload.returnable
    if payload.image_url is not None:
        product.image_url = payload.image_url
    if payload.specifications is not None:
        product.specifications = payload.specifications
    if payload.tags is not None:
        product.tags = payload.tags
    if payload.cost_price is not None:
        product.cost_price = round(float(payload.cost_price), 2)
    if payload.reorder_level is not None:
        product.reorder_level = int(payload.reorder_level)
    if payload.sku is not None:
        product.sku = payload.sku.strip() or None
    if payload.is_featured is not None:
        product.is_featured = payload.is_featured
    if payload.is_active is not None:
        product.is_active = payload.is_active

    log_security_event(db, current_admin, "product_updated", "Products", "Product", product.product_id)
    db.commit()
    db.refresh(product)
    return product


@router.patch("/products/{product_id}/stock", response_model=ProductResponse, summary="Quick update product inventory stock")
def admin_update_stock(
    product_id: str,
    payload: AdminStockUpdateRequest,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {pid} not found.")
    prev_stk = int(product.stock or 0)
    new_stk = int(payload.stock)
    product.stock = new_stk
    if new_stk != prev_stk:
        db.add(
            InventoryMovement(
                movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
                product_id=product.product_id,
                change_qty=new_stk - prev_stk,
                previous_stock=prev_stk,
                new_stock=new_stk,
                reason="manual_adjustment",
                note="Quick stock update",
                actor_id=current_admin.customer_id,
                created_at=utcnow_naive(),
            )
        )
    log_security_event(db, current_admin, "stock_adjusted", "Inventory", "Product", product.product_id, {"from": prev_stk, "to": new_stk})
    db.commit()
    db.refresh(product)
    return product


@router.delete("/products/{product_id}", summary="Deactivate or safely delete a product")
def admin_delete_or_deactivate_product(
    product_id: str,
    hard_delete: bool = Query(False),
    current_admin: Customer = Depends(require_permission("products.delete")),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {pid} not found.")

    has_orders = (
        db.query(Order).filter(Order.product_id == pid).first() is not None
        or db.query(OrderItem).filter(OrderItem.product_id == pid).first() is not None
    )

    if hard_delete and not has_orders:
        db.delete(product)
        db.commit()
        return {"success": True, "action": "deleted", "product_id": pid, "message": f"Product {pid} permanently deleted."}

    product.is_active = False
    db.commit()
    return {
        "success": True,
        "action": "deactivated",
        "product_id": pid,
        "message": f"Product {pid} deactivated safely (order history preserved).",
    }


@router.get("/orders", summary="Admin order listing with search, status, payment & date filters")
def admin_list_orders(
    query: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    payment_method: Optional[str] = Query(None),
    payment_status: Optional[str] = Query(None),
    date_from: Optional[str] = Query(None, description="YYYY-MM-DD"),
    date_to: Optional[str] = Query(None, description="YYYY-MM-DD"),
    page: int = Query(1, ge=1),
    limit: int = Query(15, ge=1, le=100),
    _actor: Customer = Depends(require_permission("orders.view")),
    db: Session = Depends(get_db),
):
    q = db.query(Order).join(Customer, Order.customer_id == Customer.customer_id)

    if status_filter and status_filter.strip() and status_filter.strip().upper() != "ALL":
        q = q.filter(Order.status == status_filter.strip())

    if payment_method and payment_method.strip() and payment_method.strip().upper() != "ALL":
        pm = payment_method.strip().lower()
        if pm == "cod":
            q = q.filter(or_(Order.payment_method == "cod", Order.payment_method.is_(None)))
        else:
            q = q.filter(Order.payment_method == pm)

    if payment_status and payment_status.strip() and payment_status.strip().upper() != "ALL":
        q = q.filter(Order.payment_status == payment_status.strip())

    if date_from and date_from.strip():
        try:
            dt_from = datetime.strptime(date_from.strip(), "%Y-%m-%d")
            q = q.filter(Order.order_date >= dt_from)
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid date_from format. Use YYYY-MM-DD.")

    if date_to and date_to.strip():
        try:
            dt_to = datetime.strptime(date_to.strip(), "%Y-%m-%d").replace(hour=23, minute=59, second=59)
            q = q.filter(Order.order_date <= dt_to)
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid date_to format. Use YYYY-MM-DD.")

    if query and query.strip():
        kw = f"%{query.strip()}%"
        q = q.filter(
            or_(
                Order.order_id.ilike(kw),
                Order.customer_id.ilike(kw),
                Customer.name.ilike(kw),
                Customer.email.ilike(kw),
                Order.tracking_number.ilike(kw),
            )
        )

    q = q.order_by(Order.order_date.desc())
    total = q.count()
    total_pages = max(1, math.ceil(total / limit))
    safe_page = min(page, total_pages)
    orders = (
        q.options(joinedload(Order.items), joinedload(Order.product))
        .offset((safe_page - 1) * limit)
        .limit(limit)
        .all()
    )

    return {
        "items": [serialize_order(o) for o in orders],
        "total": total,
        "page": safe_page,
        "limit": limit,
        "total_pages": total_pages,
    }


@router.patch("/orders/{order_id}/status", response_model=OrderResponse, summary="Update order status & tracking details")
def admin_update_order_status(
    order_id: str,
    payload: AdminOrderStatusUpdateRequest,
    current_admin: Customer = Depends(require_permission("orders.edit")),
    db: Session = Depends(get_db),
):
    oid = order_id.strip().upper()
    order = db.query(Order).filter(Order.order_id == oid).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")

    target_status = payload.status.strip()
    current_status = order.status

    if target_status != current_status:
        allowed = ALLOWED_STATUS_TRANSITIONS.get(current_status, set())
        if target_status not in allowed:
            allowed_str = ", ".join(sorted(allowed)) if allowed else "none (terminal state)"
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status transition from '{current_status}' to '{target_status}'. Allowed next statuses: {allowed_str}.",
            )

        if target_status == "Cancelled":
            restore_inventory_for_order(db, order)
            update_payment_on_cancel(db, order)
            order.expected_delivery = "Cancelled by administrator"
        elif target_status == "Delivered":
            now = utcnow_naive()
            order.delivered_date = now
            order.expected_delivery = f"Delivered on {now.strftime('%d %b %Y')}"
            if (order.payment_method or "cod").lower() == "cod":
                _sync_cod_payment_record(db, order, "Paid", now)

        order.status = target_status

    if payload.tracking_number is not None:
        order.tracking_number = payload.tracking_number.strip() or None
    if payload.courier_name is not None:
        order.courier_name = payload.courier_name.strip() or None
    if payload.expected_delivery is not None and payload.expected_delivery.strip():
        order.expected_delivery = payload.expected_delivery.strip()

    order.updated_at = utcnow_naive()
    log_security_event(
        db,
        current_admin,
        "order_status_updated",
        "Orders",
        "Order",
        order.order_id,
        {"from": current_status, "to": target_status},
    )
    db.commit()
    db.refresh(order)

    try:
        if target_status != current_status:
            if target_status == "Confirmed":
                notify_order_event(db, order, "order_confirmed")
            elif target_status == "Shipped":
                notify_order_event(db, order, "order_shipped")
            elif target_status == "Delivered":
                notify_order_event(db, order, "order_delivered")
                if (order.payment_method or "cod") == "cod":
                    notify_order_event(db, order, "cod_collected")
    except Exception:
        pass

    return serialize_order(order)


@router.get("/customers", response_model=List[AdminCustomerSummary], summary="List all customers with order metrics")
def admin_list_customers(
    query: Optional[str] = Query(None),
    _actor: Customer = Depends(require_permission("customers.view")),
    db: Session = Depends(get_db),
):
    q = db.query(Customer).filter(Customer.customer_id != "CUST105")
    if query and query.strip():
        kw = f"%{query.strip()}%"
        q = q.filter(
            or_(
                Customer.customer_id.ilike(kw),
                Customer.name.ilike(kw),
                Customer.email.ilike(kw),
                Customer.phone.ilike(kw),
            )
        )

    customers = q.options(joinedload(Customer.orders)).order_by(Customer.customer_id.asc()).all()
    summaries = []
    for cust in customers:
        orders = cust.orders or []
        non_cancelled = [o for o in orders if o.status not in ("Cancelled", "Returned")]
        total_spent = round(sum(float(o.amount or 0.0) for o in non_cancelled), 2)
        summaries.append({
            "customer_id": cust.customer_id,
            "name": cust.name,
            "email": cust.email,
            "phone": cust.phone,
            "role": cust.role or "customer",
            "is_active": bool(cust.is_active),
            "order_count": len(orders),
            "total_spent": total_spent,
            "created_at": cust.created_at,
        })
    return summaries


@router.get("/customers/{customer_id}/orders", response_model=List[OrderResponse], summary="View any customer's order history")
def admin_get_customer_orders(
    customer_id: str,
    _actor: Customer = Depends(require_permission("customers.view")),
    db: Session = Depends(get_db),
):
    cid = customer_id.strip().upper()
    cust = db.query(Customer).filter(Customer.customer_id == cid).first()
    if not cust:
        raise HTTPException(status_code=404, detail=f"Customer {cid} not found.")
    orders = db.query(Order).filter(Order.customer_id == cid).order_by(Order.order_date.desc()).all()
    return [serialize_order(o) for o in orders]


@router.patch("/customers/{customer_id}/status", summary="Activate or disable customer account")
def admin_toggle_customer_status(
    customer_id: str,
    payload: AdminCustomerStatusRequest,
    current_admin: Customer = Depends(require_permission("customers.edit")),
    db: Session = Depends(get_db),
):
    cid = customer_id.strip().upper()
    if cid == current_admin.customer_id and not payload.is_active:
        raise HTTPException(status_code=400, detail="You cannot deactivate your own admin account.")

    cust = db.query(Customer).filter(Customer.customer_id == cid).first()
    if not cust:
        raise HTTPException(status_code=404, detail=f"Customer {cid} not found.")

    cust.is_active = bool(payload.is_active)
    db.commit()
    return {
        "success": True,
        "customer_id": cust.customer_id,
        "is_active": cust.is_active,
        "message": f"Account {cust.customer_id} is now {'active' if cust.is_active else 'disabled'}.",
    }


def _sync_cod_payment_record(db: Session, order: Order, target_pay: str, now) -> Payment:
    """Safely updates or creates exactly one COD Payment record within the caller's transaction."""
    order.payment_status = target_pay
    if not order.payment_reference:
        order.payment_reference = f"COD-{order.order_id}"
    order.updated_at = now

    payment = db.query(Payment).filter(Payment.order_id == order.order_id).first()
    if payment:
        payment.status = target_pay
        if not payment.transaction_ref:
            payment.transaction_ref = order.payment_reference
        payment.updated_at = now
        return payment

    payment = Payment(
        payment_id=f"PAY{uuid.uuid4().hex[:8].upper()}",
        order_id=order.order_id,
        customer_id=order.customer_id,
        provider="cod",
        method="cod",
        amount=float(order.amount),
        currency="INR",
        status=target_pay,
        transaction_ref=order.payment_reference,
        created_at=now,
        updated_at=now,
    )
    db.add(payment)
    db.flush()
    return payment


@router.patch("/orders/{order_id}/payment", response_model=OrderResponse, summary="Mark COD payment Pending or Collected (Paid)")
def admin_update_cod_payment(
    order_id: str,
    payload: AdminCodPaymentUpdateRequest,
    current_admin: Customer = Depends(require_permission("orders.refund")),
    db: Session = Depends(get_db),
):
    """
    Authorized admin COD collection workflow.
    Only Cash on Delivery ('cod') non-cancelled/non-returned orders can be marked Paid (Collected).
    """
    oid = order_id.strip().upper()
    order = db.query(Order).filter(Order.order_id == oid).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")

    if (order.payment_method or "cod").lower() != "cod":
        raise HTTPException(
            status_code=400,
            detail="Only Cash on Delivery (COD) orders can be collected via this workflow.",
        )

    if order.status in ("Cancelled", "Returned", "Return Requested"):
        raise HTTPException(
            status_code=400,
            detail=f"Cannot update COD collection status while order is in state '{order.status}'.",
        )

    target_pay = payload.payment_status.strip().capitalize()
    if target_pay not in ("Pending", "Paid"):
        raise HTTPException(
            status_code=400,
            detail="Allowed COD payment statuses are 'Pending' or 'Paid' (Collected).",
        )

    now = utcnow_naive()
    _sync_cod_payment_record(db, order, target_pay, now)

    db.commit()
    db.refresh(order)

    if target_pay == "Paid":
        try:
            notify_order_event(db, order, "cod_collected")
        except Exception:
            pass

    log_api_call(
        db=db,
        function_called="admin_update_cod_payment",
        customer_id=current_admin.customer_id,
        intent="Admin COD Collection",
        api_result={
            "order_id": order.order_id,
            "payment_status": target_pay,
            "note": payload.note,
        },
        success=True,
        response_time_ms=0.0,
    )
    return serialize_order(order)


@router.get("/payments/overview", summary="Separated Real COD Payments vs Demo Online Attempts Telemetry")
def admin_payments_overview(
    _actor: Customer = Depends(require_permission("finance.view")),
    db: Session = Depends(get_db),
):
    pay_metrics = _compute_cod_and_demo_metrics(db)
    cod_filter = pay_metrics["cod_filter"]
    cod_pending_orders = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product))
        .filter(cod_filter, Order.payment_status == "Pending", Order.status.notin_(["Cancelled", "Returned"]))
        .order_by(Order.order_date.desc())
        .limit(10)
        .all()
    )
    cod_collected_orders = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product))
        .filter(cod_filter, Order.payment_status == "Paid", Order.status.notin_(["Cancelled", "Returned"]))
        .order_by(Order.order_date.desc())
        .limit(10)
        .all()
    )
    cod_cancelled_count = db.query(Order).filter(
        cod_filter, Order.status.in_(["Cancelled", "Returned"])
    ).count()

    demo_rows = (
        db.query(DemoPaymentAttempt)
        .order_by(DemoPaymentAttempt.created_at.desc())
        .limit(25)
        .all()
    )

    return {
        "real_cod": {
            "active_payment_method": "cod",
            "cod_orders_count": pay_metrics["cod_orders_count"],
            "cod_pending_count": pay_metrics["cod_pending_count"],
            "cod_pending_amount": pay_metrics["cod_pending_amount"],
            "cod_collected_count": pay_metrics["cod_collected_count"],
            "cod_collected_amount": pay_metrics["cod_collected_amount"],
            "cod_cancelled_returned_count": cod_cancelled_count,
            "recent_cod_orders": [serialize_order(o) for o in (cod_pending_orders + cod_collected_orders)[:12]],
        },
        "demo_online": {
            "mode": "DEMO_ONLY",
            "excluded_from_revenue": True,
            "external_gateway_connected": False,
            "total_attempts": pay_metrics["demo_attempts_total"],
            "success_count": pay_metrics["demo_success_count"],
            "failed_count": pay_metrics["demo_failed_count"],
            "recent_attempts": [
                {
                    "attempt_id": r.attempt_id,
                    "customer_id": r.customer_id,
                    "channel": r.channel,
                    "simulated_outcome": r.simulated_outcome,
                    "amount": float(r.amount),
                    "is_real_payment": False,
                    "disclaimer": r.disclaimer,
                    "created_at": r.created_at,
                }
                for r in demo_rows
            ],
        },
    }


@router.get("/ai/insights", summary="Admin AI Business & Catalog Insights")
def admin_ai_insights(
    use_gemini: bool = Query(True),
    _actor: Customer = Depends(require_permission("ai_ops.view")),
    db: Session = Depends(get_db),
):
    """Returns real DB-backed analytics (purchases, views, category demand, trends) + optional Gemini summary."""
    return get_admin_ai_insights(db, use_gemini=use_gemini)
