import hashlib
import hmac
import os
import uuid
from datetime import datetime, timezone
from typing import Dict, Optional

from app.models import Payment


SUPPORTED_PAYMENT_METHODS = {"cod", "razorpay", "upi", "card"}


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def initiate_payment(
    order_id: str,
    customer_id: str,
    amount: float,
    payment_method: str,
) -> Dict[str, Optional[str]]:
    """
    Safe payment initiation abstraction.
    - 'cod': Cash on Delivery, creates Pending COD record payable upon delivery.
    - 'upi'/'card'/'razorpay': creates Pending gateway intent requiring verified webhook/signature
      confirmation before payment_status can transition to Paid.
    Never stores raw card numbers, CVVs, or sensitive credentials.
    """
    method = (payment_method or "cod").strip().lower()
    if method not in SUPPORTED_PAYMENT_METHODS:
        raise ValueError(f"Unsupported payment method '{payment_method}'. Allowed: cod, upi, card, razorpay.")

    payment_id = f"PAY{uuid.uuid4().hex[:8].upper()}"
    if method == "cod":
        tx_ref = f"COD-{order_id}"
        return {
            "payment_id": payment_id,
            "provider": "cod",
            "method": "cod",
            "status": "Pending",
            "transaction_ref": tx_ref,
            "gateway_order_id": None,
            "gateway_payment_id": None,
            "message": "Cash on Delivery selected. Pay ₹{:.2f} at delivery.".format(amount),
        }

    # Razorpay-ready pending gateway initiation (cannot be auto-marked Paid without verification)
    gw_order_id = f"rzp_pending_{uuid.uuid4().hex[:12]}"
    return {
        "payment_id": payment_id,
        "provider": "razorpay",
        "method": method,
        "status": "Pending",
        "transaction_ref": gw_order_id,
        "gateway_order_id": gw_order_id,
        "gateway_payment_id": None,
        "message": (
            "Online payment initiated in Pending state. Live Razorpay verification requires "
            "configured RAZORPAY_KEY_SECRET webhook/signature confirmation."
        ),
    }


def verify_razorpay_signature(
    gateway_order_id: str,
    gateway_payment_id: str,
    gateway_signature: str,
) -> bool:
    """
    Verifies HMAC-SHA256 Razorpay payment signature when RAZORPAY_KEY_SECRET is configured.
    Always returns False if secret is unconfigured so unverified online payments cannot spoof Paid status.
    """
    secret = os.getenv("RAZORPAY_KEY_SECRET", "").strip()
    if not secret or not gateway_order_id or not gateway_payment_id or not gateway_signature:
        return False

    payload = f"{gateway_order_id}|{gateway_payment_id}".encode("utf-8")
    expected = hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, gateway_signature.strip())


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
        provider=init_data["provider"] or "cod",
        method=init_data["method"] or "cod",
        amount=amount,
        currency="INR",
        status=init_data["status"] or "Pending",
        transaction_ref=init_data.get("transaction_ref"),
        gateway_order_id=init_data.get("gateway_order_id"),
        gateway_payment_id=init_data.get("gateway_payment_id"),
        created_at=now,
        updated_at=now,
    )
