from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import Customer, Order
from app.schemas import CustomerResponse, OrderResponse
from app.core.security import require_current_customer
from app.services.order_service import serialize_order

router = APIRouter(prefix="/customers", tags=["Customers"])


@router.get("/{customer_id}", response_model=CustomerResponse, summary="Retrieve customer profile")
def get_customer(
    customer_id: str,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    """Retrieve customer details by ID. Enforces customer isolation."""
    target_cid = customer_id.strip().upper()
    if target_cid != current_customer.customer_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only view your own customer profile.",
        )
    return current_customer


@router.get("/{customer_id}/orders", response_model=List[OrderResponse], summary="Retrieve customer orders")
def get_customer_orders(
    customer_id: str,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    """Retrieve all orders for a customer. Enforces customer isolation."""
    target_cid = customer_id.strip().upper()
    if target_cid != current_customer.customer_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only view orders associated with your account.",
        )

    orders = db.query(Order).filter(Order.customer_id == target_cid).order_by(Order.order_date.desc()).all()
    return [serialize_order(o) for o in orders]
