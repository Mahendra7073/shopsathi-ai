from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_current_customer
from app.models import Customer, CartItem, Product
from app.schemas import CartResponse, CartItemAddRequest, CartItemUpdateRequest, CartSyncRequest
from app.services.order_service import calculate_totals, utcnow_naive

router = APIRouter(prefix="/cart", tags=["Shopping Cart"])


def _build_cart_response(db: Session, customer_id: str) -> dict:
    rows = (
        db.query(CartItem)
        .filter(CartItem.customer_id == customer_id)
        .order_by(CartItem.id.asc())
        .all()
    )
    items = []
    subtotal = 0.0
    discount_savings = 0.0
    total_units = 0

    for row in rows:
        prod = row.product
        if not prod or not prod.is_active:
            continue
        unit_price = float(prod.price)
        mrp = float(prod.mrp) if prod.mrp else unit_price
        line_total = round(unit_price * row.quantity, 2)
        subtotal += line_total
        if mrp > unit_price:
            discount_savings += (mrp - unit_price) * row.quantity
        total_units += row.quantity
        items.append({
            "product_id": prod.product_id,
            "name": prod.name,
            "brand": prod.brand,
            "category": prod.category,
            "image_url": prod.image_url,
            "unit_price": unit_price,
            "mrp": mrp,
            "quantity": row.quantity,
            "available_stock": int(prod.stock or 0),
            "line_total": line_total,
            "returnable": bool(prod.returnable),
        })

    totals = calculate_totals(subtotal, discount_savings)
    return {
        "items": items,
        "item_count": len(items),
        "total_units": total_units,
        **totals,
        "free_delivery_threshold": 499.0,
    }


def _validate_product_for_cart(db: Session, product_id: str) -> Product:
    pid = product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid).first()
    if not product or not product.is_active:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {pid} not found or currently unavailable.",
        )
    if (product.stock or 0) <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"'{product.name}' is currently out of stock.",
        )
    return product


@router.get("", response_model=CartResponse, summary="Get authenticated user's cart")
def get_cart(
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    return _build_cart_response(db, current_customer.customer_id)


@router.post("/items", response_model=CartResponse, summary="Add product to cart with stock check")
def add_cart_item(
    payload: CartItemAddRequest,
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    product = _validate_product_for_cart(db, payload.product_id)
    existing = (
        db.query(CartItem)
        .filter(
            CartItem.customer_id == current_customer.customer_id,
            CartItem.product_id == product.product_id,
        )
        .first()
    )
    desired_qty = (existing.quantity if existing else 0) + payload.quantity
    if desired_qty > product.stock:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Only {product.stock} unit(s) of '{product.name}' available in stock.",
        )

    now = utcnow_naive()
    if existing:
        existing.quantity = desired_qty
        existing.updated_at = now
    else:
        db.add(
            CartItem(
                customer_id=current_customer.customer_id,
                product_id=product.product_id,
                quantity=payload.quantity,
                updated_at=now,
            )
        )
    db.commit()
    return _build_cart_response(db, current_customer.customer_id)


@router.put("/items/{product_id}", response_model=CartResponse, summary="Set exact quantity for cart item")
def update_cart_item(
    product_id: str,
    payload: CartItemUpdateRequest,
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    existing = (
        db.query(CartItem)
        .filter(
            CartItem.customer_id == current_customer.customer_id,
            CartItem.product_id == pid,
        )
        .first()
    )

    if payload.quantity == 0:
        if existing:
            db.delete(existing)
            db.commit()
        return _build_cart_response(db, current_customer.customer_id)

    product = _validate_product_for_cart(db, pid)
    if payload.quantity > product.stock:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Requested quantity ({payload.quantity}) exceeds available stock ({product.stock}) for '{product.name}'.",
        )

    now = utcnow_naive()
    if existing:
        existing.quantity = payload.quantity
        existing.updated_at = now
    else:
        db.add(
            CartItem(
                customer_id=current_customer.customer_id,
                product_id=pid,
                quantity=payload.quantity,
                updated_at=now,
            )
        )
    db.commit()
    return _build_cart_response(db, current_customer.customer_id)


@router.delete("/items/{product_id}", response_model=CartResponse, summary="Remove item from cart")
def remove_cart_item(
    product_id: str,
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    existing = (
        db.query(CartItem)
        .filter(
            CartItem.customer_id == current_customer.customer_id,
            CartItem.product_id == pid,
        )
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
    return _build_cart_response(db, current_customer.customer_id)


@router.delete("", response_model=CartResponse, summary="Clear entire cart")
def clear_cart(
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    db.query(CartItem).filter(CartItem.customer_id == current_customer.customer_id).delete()
    db.commit()
    return _build_cart_response(db, current_customer.customer_id)


@router.post("/sync", response_model=CartResponse, summary="Merge guest cart items upon login")
def sync_cart(
    payload: CartSyncRequest,
    current_customer: Customer = Depends(require_current_customer),
    db: Session = Depends(get_db),
):
    now = utcnow_naive()
    for item in payload.items:
        pid = item.product_id.strip().upper()
        product = db.query(Product).filter(Product.product_id == pid, Product.is_active == True).first()
        if not product or (product.stock or 0) <= 0:
            continue
        existing = (
            db.query(CartItem)
            .filter(
                CartItem.customer_id == current_customer.customer_id,
                CartItem.product_id == pid,
            )
            .first()
        )
        capped = min(item.quantity, int(product.stock))
        if existing:
            existing.quantity = min(max(existing.quantity, capped), int(product.stock))
            existing.updated_at = now
        else:
            db.add(
                CartItem(
                    customer_id=current_customer.customer_id,
                    product_id=pid,
                    quantity=capped,
                    updated_at=now,
                )
            )
    db.commit()
    return _build_cart_response(db, current_customer.customer_id)
