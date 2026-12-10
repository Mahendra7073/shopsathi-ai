import uuid
from datetime import datetime, timezone
from typing import Dict, Optional

from app.models import DemoPaymentAttempt, Payment


SUPPORTED_REAL_PAYMENT_METHODS = {"cod"}
SUPPORTED_DEMO_CHANNELS = {"demo_upi", "demo_card", "demo_netbanking"}
DEMO_DISCLAIMER = "DEMO MODE ONLY — No real money was charged and no order was marked Paid."


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def initiate_payment(
    order_id: str,
    customer_id: str,
    amount: float,
    payment_method: str,
) -> Dict[str, Optional[str]]:
    """
    Initiates payment tracking for real order checkout.
    Only Cash on Delivery ('cod') is currently supported for real order placement.
    Online payment is strictly DEMO MODE (/payments/demo/simulate) and never creates
    real Payment transactions or marks orders Paid.
    """
    method = (payment_method or "cod").strip().lower()
    if method not in SUPPORTED_REAL_PAYMENT_METHODS:
        raise ValueError(
            f"Payment method '{payment_method}' is not enabled for real orders. "
            "Cash on Delivery ('cod') is the only currently functional payment method; "
            "online payment is DEMO MODE only and no real payment gateway is connected."
        )

    payment_id = f"PAY{uuid.uuid4().hex[:8].upper()}"
    tx_ref = f"COD-{order_id}"
    return {
        "payment_id": payment_id,
        "provider": "cod",
        "method": "cod",
        "status": "Pending",
        "transaction_ref": tx_ref,
        "gateway_order_id": None,
        "gateway_payment_id": None,
        "message": f"Cash on Delivery confirmed. ₹{amount:.2f} pending collection on delivery.",
    }


def build_payment_model(
    order_id: str,
    customer_id: str,
    amount: float,
    init_data: Dict[str, Optional[str]],
) -> Payment:
    now = _utcnow_naive()
    return Payment(
        payment_id=init_data["payment_id"],
        order_id=order_id,
        customer_id=customer_id,
        provider="cod",
        method="cod",
        amount=amount,
        currency="INR",
        status=init_data.get("status") or "Pending",
        transaction_ref=init_data.get("transaction_ref"),
        gateway_order_id=None,
        gateway_payment_id=None,
        created_at=now,
        updated_at=now,
    )


def create_demo_payment_attempt(
    customer_id: str,
    channel: str,
    outcome: str,
    amount: float,
) -> DemoPaymentAttempt:
    """
    Creates an isolated DEMO MODE simulation entry.
    Never modifies real orders or real payments and never accepts card/CVV/PIN fields.
    """
    clean_channel = (channel or "demo_upi").strip().lower()
    if clean_channel not in SUPPORTED_DEMO_CHANNELS:
        raise ValueError("Unsupported demo channel. Allowed: demo_upi, demo_card, demo_netbanking.")

    clean_outcome = (outcome or "success").strip().lower()
    if clean_outcome not in ("success", "failed"):
        raise ValueError("Simulated outcome must be 'success' or 'failed'.")

    mapped_outcome = "DEMO_SUCCESS" if clean_outcome == "success" else "DEMO_FAILED"
    return DemoPaymentAttempt(
        attempt_id=f"DEMO{uuid.uuid4().hex[:8].upper()}",
        customer_id=customer_id,
        channel=clean_channel,
        simulated_outcome=mapped_outcome,
        amount=round(float(amount), 2),
        currency="INR",
        disclaimer=DEMO_DISCLAIMER,
        created_at=_utcnow_naive(),
    )
