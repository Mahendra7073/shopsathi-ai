from typing import List

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.logging_config import log_api_call
from app.core.security import require_current_customer
from app.models import Customer, DemoPaymentAttempt
from app.schemas import DemoPaymentAttemptResponse, DemoPaymentSimulateRequest
from app.services.payment_service import DEMO_DISCLAIMER, create_demo_payment_attempt

router = APIRouter(prefix="/payments", tags=["Payments (COD & Demo Mode)"])


@router.get("/mode", summary="Check active payment methods and Demo Mode status")
def get_payment_mode_info():
    return {
        "functional_methods": ["cod"],
        "cod_enabled": True,
        "online_payment_mode": "DEMO_ONLY",
        "external_gateway_connected": False,
        "deferred_gateways": ["razorpay", "stripe", "paytm"],
        "disclaimer": DEMO_DISCLAIMER,
    }


@router.post(
    "/demo/simulate",
    response_model=DemoPaymentAttemptResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Simulate an educational DEMO MODE online payment attempt (no real charge)",
)
def simulate_demo_online_payment(
    payload: DemoPaymentSimulateRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    """
    Educational DEMO MODE simulation only.
    - Stores record strictly inside isolated `demo_payment_attempts` table.
    - Never creates a real `payments` transaction.
    - Never marks any actual order as Paid.
    - Never accepts or stores card numbers, CVVs, UPI PINs, or bank credentials.
    """
    try:
        attempt = create_demo_payment_attempt(
            customer_id=current_customer.customer_id,
            channel=payload.channel,
            outcome=payload.outcome,
            amount=payload.amount,
        )
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))

    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    log_api_call(
        db=db,
        function_called="simulate_demo_online_payment",
        customer_id=current_customer.customer_id,
        intent="Demo Payment Simulation",
        api_result={
            "attempt_id": attempt.attempt_id,
            "simulated_outcome": attempt.simulated_outcome,
            "channel": attempt.channel,
            "is_real_payment": False,
        },
        success=True,
        response_time_ms=0.0,
    )

    return {
        "attempt_id": attempt.attempt_id,
        "mode": "DEMO_MODE",
        "is_real_payment": False,
        "order_marked_paid": False,
        "customer_id": attempt.customer_id,
        "channel": attempt.channel,
        "simulated_outcome": attempt.simulated_outcome,
        "amount": float(attempt.amount),
        "currency": attempt.currency,
        "disclaimer": attempt.disclaimer,
        "created_at": attempt.created_at,
    }


@router.get(
    "/demo/attempts",
    response_model=List[DemoPaymentAttemptResponse],
    summary="List authenticated customer's own DEMO MODE payment attempts",
)
def list_my_demo_payment_attempts(
    limit: int = Query(15, ge=1, le=50),
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    rows = (
        db.query(DemoPaymentAttempt)
        .filter(DemoPaymentAttempt.customer_id == current_customer.customer_id)
        .order_by(DemoPaymentAttempt.created_at.desc())
        .limit(limit)
        .all()
    )
    return [
        {
            "attempt_id": r.attempt_id,
            "mode": "DEMO_MODE",
            "is_real_payment": False,
            "order_marked_paid": False,
            "customer_id": r.customer_id,
            "channel": r.channel,
            "simulated_outcome": r.simulated_outcome,
            "amount": float(r.amount),
            "currency": r.currency,
            "disclaimer": r.disclaimer,
            "created_at": r.created_at,
        }
        for r in rows
    ]
