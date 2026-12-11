import json
import re
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from sqlalchemy.orm import Session

from app.core.logging_config import log_api_call
from app.models import (
    Customer,
    Order,
    Refund,
    ReturnRequest,
    SupportTicket,
    WhatsAppMessage,
    WhatsAppNotificationLog,
    WhatsAppPreference,
)
from app.services.ai_assistant_service import (
    detect_language,
    process_chat_turn,
)


def _extract_order_id(text: str) -> Optional[str]:
    match = re.search(r"\b(ORD[0-9][A-Z0-9]*)\b", text or "", re.IGNORECASE)
    return match.group(1).upper() if match else None
from app.services.kipps_service import get_whatsapp_adapter
from app.services.order_service import (
    CANCELLABLE_STATUSES,
    restore_inventory_for_order,
    update_payment_on_cancel,
)

APPROVED_NOTIFICATION_TEMPLATES: Dict[str, str] = {
    "order_placed": "shopsathi_order_placed",
    "order_confirmed": "shopsathi_order_confirmed",
    "order_shipped": "shopsathi_order_shipped",
    "order_delivered": "shopsathi_order_delivered",
    "cod_collected": "shopsathi_cod_collected",
    "return_approved": "shopsathi_return_approved",
    "return_rejected": "shopsathi_return_rejected",
    "refund_processed": "shopsathi_refund_processed",
}


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def normalize_phone(raw_phone: Optional[str]) -> str:
    digits = re.sub(r"\D", "", str(raw_phone or ""))
    if len(digits) >= 10:
        return digits[-10:]
    return digits


def _find_customer_by_phone(db: Session, norm_phone: str) -> Optional[Customer]:
    if not norm_phone:
        return None
    candidates = (
        db.query(Customer)
        .filter(Customer.customer_id != "CUST105", Customer.is_active == True)
        .all()
    )
    for c in candidates:
        if normalize_phone(c.phone) == norm_phone:
            return c
    return None


def get_or_create_preference(
    db: Session,
    phone_number: str,
    customer: Optional[Customer] = None,
) -> WhatsAppPreference:
    norm = normalize_phone(phone_number)
    pref = db.query(WhatsAppPreference).filter(WhatsAppPreference.phone_number == norm).first()
    if not pref:
        pref = WhatsAppPreference(
            phone_number=norm,
            customer_id=customer.customer_id if customer else None,
            opted_in=True,
            verified_identity=False,
            pending_action_json=None,
            updated_at=_utcnow_naive(),
        )
        db.add(pref)
        db.flush()
    elif customer and not pref.customer_id:
        pref.customer_id = customer.customer_id
        pref.updated_at = _utcnow_naive()
    return pref


def _dispatch_outbound_record(
    db: Session,
    phone_number: str,
    body: str,
    customer_id: Optional[str] = None,
    intent: Optional[str] = None,
    language: str = "en",
    message_type: str = "text",
    template_name: Optional[str] = None,
    event_type: Optional[str] = None,
    escalated_ticket_id: Optional[str] = None,
    template_params: Optional[Dict[str, Any]] = None,
) -> WhatsAppMessage:
    adapter = get_whatsapp_adapter()
    send_res = adapter.send_message(
        to_phone=phone_number,
        body=body,
        message_type=message_type,
        template_name=template_name,
        template_params=template_params,
    )
    now = _utcnow_naive()
    row = WhatsAppMessage(
        external_message_id=send_res.get("external_message_id") or f"WA-OUT-{uuid.uuid4().hex[:10].upper()}",
        direction="outbound",
        phone_number=phone_number,
        customer_id=customer_id,
        provider="kipps_ai",
        message_type=message_type,
        template_name=template_name,
        event_type=event_type or "customer_reply",
        body=body,
        intent=intent,
        language=language,
        delivery_status=send_res.get("delivery_status") or "mocked_not_configured",
        retry_count=0,
        error_message=send_res.get("error"),
        escalated_ticket_id=escalated_ticket_id,
        created_at=now,
        updated_at=now,
    )
    db.add(row)
    db.flush()
    return row


def _check_order_return_eligibility_text(db: Session, order: Order, lang: str) -> str:
    existing_ret = db.query(ReturnRequest).filter(ReturnRequest.order_id == order.order_id).first()
    if existing_ret:
        return (
            f"Order {order.order_id} already has return request {existing_ret.return_id} "
            f"(status: {existing_ret.status})."
        )
    if order.product and not order.product.returnable:
        return (
            f"Order {order.order_id} ({order.product.name}) is non-returnable per hygiene & safety policy."
        )
    if order.status != "Delivered" or not order.delivered_date:
        return f"Order {order.order_id} is '{order.status}'. Only delivered orders are eligible for return."

    days = (_utcnow_naive() - order.delivered_date).days
    if days > 7:
        return (
            f"Order {order.order_id} was delivered {days} days ago, outside the 7-day return window."
        )
    if lang == "hinglish":
        return f"Order {order.order_id} return ke liye eligible hai (delivered {days} din pehle, 7-day window ke andar)."
    return f"Order {order.order_id} is eligible for return (delivered {days} day(s) ago, within 7-day return window)."


def _verification_required_reply(lang: str) -> str:
    if lang == "hi":
        return (
            "ऑर्डर विवरण या बदलाव से पहले आपकी पहचान सत्यापित करना आवश्यक है। "
            "कृपया अपने रजिस्टर्ड ईमेल या कस्टमर ID के साथ 'VERIFY <email/customer_id>' भेजें "
            "या वेबसाइट प्रोफ़ाइल (#/profile) से WhatsApp लिंक करें।"
        )
    if lang == "hinglish":
        return (
            "Order details ya sensitive action se pehle verification zaroori hai. "
            "Kripya 'VERIFY <registered email ya customer ID>' bhejein ya ShopSathi Profile (#/profile) se WhatsApp link karein."
        )
    return (
        "Identity verification is required before viewing orders or performing order actions. "
        "Please reply with 'VERIFY <your registered email or customer ID>' or link WhatsApp from your ShopSathi Profile (#/profile)."
    )


def process_inbound_whatsapp_message(
    db: Session,
    from_phone: str,
    message: str,
    external_message_id: Optional[str] = None,
    customer_name: Optional[str] = None,
    provider: str = "kipps_ai",
) -> Dict[str, Any]:
    norm_phone = normalize_phone(from_phone)
    clean_msg = (message or "").strip()
    ext_id = (external_message_id or "").strip() or None

    # Idempotency: prevent duplicate processing on webhook replay
    if ext_id:
        existing = (
            db.query(WhatsAppMessage)
            .filter(WhatsAppMessage.external_message_id == ext_id, WhatsAppMessage.direction == "inbound")
            .first()
        )
        if existing:
            return {
                "accepted": True,
                "duplicate": True,
                "message_id": ext_id,
                "inbound_record_id": existing.id,
                "outbound_record_id": None,
                "phone_number": norm_phone,
                "customer_id": existing.customer_id,
                "verified_identity": False,
                "opted_in": True,
                "intent": existing.intent or "duplicate_ignored",
                "language": existing.language or "en",
                "reply_text": "Duplicate webhook event ignored safely (already processed).",
                "delivery_status": existing.delivery_status,
                "used_gemini": False,
                "escalated_ticket_id": existing.escalated_ticket_id,
            }

    matched_customer = _find_customer_by_phone(db, norm_phone)
    pref = get_or_create_preference(db, norm_phone, customer=matched_customer)
    lang = detect_language(clean_msg)
    lower = clean_msg.lower()

    inbound_row = WhatsAppMessage(
        external_message_id=ext_id or f"WA-IN-{uuid.uuid4().hex[:10].upper()}",
        direction="inbound",
        phone_number=norm_phone,
        customer_id=matched_customer.customer_id if matched_customer else None,
        provider=provider or "kipps_ai",
        message_type="text",
        event_type="inbound_message",
        body=clean_msg,
        language=lang,
        delivery_status="received",
        created_at=_utcnow_naive(),
        updated_at=_utcnow_naive(),
    )
    db.add(inbound_row)
    db.flush()

    reply_text = ""
    intent = "ai_chat"
    used_gemini = False
    escalated_ticket_id = None

    # 1. Opt-out / Opt-in handling
    if lower in ("stop", "unsubscribe", "optout", "opt out", "opt-out"):
        pref.opted_in = False
        pref.pending_action_json = None
        pref.updated_at = _utcnow_naive()
        intent = "opt_out"
        reply_text = (
            "You have been unsubscribed from ShopSathi WhatsApp order notifications. "
            "Reply START anytime to opt back in."
        )
    elif lower in ("start", "subscribe", "optin", "opt in", "opt-in"):
        pref.opted_in = True
        pref.updated_at = _utcnow_naive()
        intent = "opt_in"
        reply_text = "Welcome back! WhatsApp order notifications are now enabled for your number."

    # 2. Identity Verification command ("VERIFY <email/CUSTxxx>")
    elif re.match(r"^verify\s+(.+)$", clean_msg, re.IGNORECASE):
        token = re.match(r"^verify\s+(.+)$", clean_msg, re.IGNORECASE).group(1).strip().lower()
        intent = "verify_identity"
        if matched_customer and token in (
            matched_customer.customer_id.lower(),
            matched_customer.email.lower(),
        ):
            pref.customer_id = matched_customer.customer_id
            pref.verified_identity = True
            pref.updated_at = _utcnow_naive()
            reply_text = (
                f"Identity verified for {matched_customer.name} ({matched_customer.customer_id}). "
                "You can now track your orders, check returns/refunds, or request support here."
            )
        else:
            reply_text = (
                "Verification failed. Make sure your WhatsApp number matches your ShopSathi account "
                "and provide your exact registered email or Customer ID."
            )

    # 3. Confirmed sensitive cancellation step ("CONFIRM CANCEL ORDxxxx")
    elif re.match(r"^confirm\s+cancel\s+(ORD[A-Z0-9]+)$", clean_msg, re.IGNORECASE):
        target_oid = re.match(r"^confirm\s+cancel\s+(ORD[A-Z0-9]+)$", clean_msg, re.IGNORECASE).group(1).upper()
        intent = "confirm_cancel"
        if not (matched_customer and pref.verified_identity):
            intent = "auth_required"
            reply_text = _verification_required_reply(lang)
        else:
            pending = {}
            if pref.pending_action_json:
                try:
                    pending = json.loads(pref.pending_action_json)
                except Exception:
                    pending = {}
            if pending.get("action") != "cancel_order" or pending.get("order_id") != target_oid:
                reply_text = (
                    f"No pending cancellation confirmation found for {target_oid}. "
                    f"First ask 'Cancel my order {target_oid}' to check eligibility."
                )
            else:
                order = db.query(Order).filter(Order.order_id == target_oid).first()
                if not order or order.customer_id != matched_customer.customer_id:
                    intent = "ownership_blocked"
                    reply_text = "Access denied. You can only cancel orders belonging to your account."
                elif order.status not in CANCELLABLE_STATUSES:
                    reply_text = f"Order {order.order_id} is currently '{order.status}' and cannot be cancelled."
                else:
                    restore_inventory_for_order(db, order)
                    update_payment_on_cancel(db, order)
                    order.status = "Cancelled"
                    order.expected_delivery = "Order cancelled via verified WhatsApp confirmation"
                    order.updated_at = _utcnow_naive()
                    pref.pending_action_json = None
                    reply_text = (
                        f"Order {order.order_id} has been cancelled and reserved inventory restored. "
                        f"Payment status: {order.payment_status}."
                    )

    # 4. Human Support Escalation ("talk to customer support", "human agent", etc.)
    elif any(k in lower for k in ("customer support", "human", "agent", "representative", "talk to support", "escalate")):
        intent = "human_escalation"
        if not (matched_customer and pref.verified_identity):
            reply_text = (
                "I'd love to connect you with a human support specialist. "
                + _verification_required_reply(lang)
            )
        else:
            order_id = _extract_order_id(clean_msg)
            attached_oid = None
            if order_id:
                ord_obj = db.query(Order).filter(Order.order_id == order_id).first()
                if ord_obj and ord_obj.customer_id == matched_customer.customer_id:
                    attached_oid = ord_obj.order_id
            ticket = SupportTicket(
                ticket_id=f"TKT{uuid.uuid4().hex[:6].upper()}",
                customer_id=matched_customer.customer_id,
                order_id=attached_oid,
                category="WhatsApp Support",
                priority="High",
                description=f"[WhatsApp] {clean_msg}",
                status="Escalated",
                assigned_to="Tier 2 Human Support Manager",
                reason_for_escalation="Customer requested human support via WhatsApp",
                escalated_at=_utcnow_naive(),
                created_at=_utcnow_naive(),
            )
            db.add(ticket)
            db.flush()
            escalated_ticket_id = ticket.ticket_id
            reply_text = (
                f"Created and escalated support ticket {ticket.ticket_id} to our human support team. "
                "A specialist will review your case shortly."
            )

    # 5. Order / Cancellation / Return / Refund queries (strict verification + ownership check)
    elif any(
        k in lower
        for k in (
            "order", "track", "where is my", "cancel", "return", "refund", "status", "kaha", "radd", "wapas", "paise", "ऑर्डर",
        )
    ):
        if not (matched_customer and pref.verified_identity):
            intent = "auth_required"
            reply_text = _verification_required_reply(lang)
        else:
            target_oid = _extract_order_id(clean_msg)
            if not target_oid:
                # Look up latest order for this verified customer if asking generically
                latest = (
                    db.query(Order)
                    .filter(Order.customer_id == matched_customer.customer_id)
                    .order_by(Order.order_date.desc())
                    .first()
                )
                if not latest:
                    intent = "no_orders"
                    reply_text = "No orders were found on your ShopSathi account yet."
                else:
                    target_oid = latest.order_id

            if target_oid:
                order = db.query(Order).filter(Order.order_id == target_oid).first()
                if not order:
                    intent = "order_not_found"
                    reply_text = f"Order {target_oid} was not found."
                elif order.customer_id != matched_customer.customer_id:
                    intent = "ownership_blocked"
                    reply_text = "Access denied. You can only check orders belonging to your verified account."
                elif any(k in lower for k in ("cancel", "radd")):
                    intent = "cancel_eligibility"
                    if order.status == "Cancelled":
                        reply_text = f"Order {order.order_id} is already cancelled."
                    elif order.status in CANCELLABLE_STATUSES:
                        pref.pending_action_json = json.dumps({"action": "cancel_order", "order_id": order.order_id})
                        pref.updated_at = _utcnow_naive()
                        reply_text = (
                            f"Order {order.order_id} is '{order.status}' and eligible for cancellation. "
                            f"To prevent accidental changes, reply exactly: CONFIRM CANCEL {order.order_id}"
                        )
                    else:
                        reply_text = (
                            f"Order {order.order_id} cannot be cancelled because it is '{order.status}'."
                        )
                elif any(k in lower for k in ("return", "wapas", "replace")):
                    intent = "return_eligibility"
                    reply_text = _check_order_return_eligibility_text(db, order, lang)
                elif any(k in lower for k in ("refund", "paise")):
                    intent = "refund_status"
                    refund = db.query(Refund).filter(Refund.order_id == order.order_id).first()
                    if not refund:
                        reply_text = f"No refund record exists yet for order {order.order_id} (Payment status: {order.payment_status})."
                    else:
                        reply_text = (
                            f"Refund {refund.refund_id} for {order.order_id}: {refund.status} — "
                            f"₹{float(refund.amount):,.0f} (Expected: {refund.expected_date or '3-5 business days'})."
                        )
                else:
                    intent = "order_tracking"
                    track_part = (
                        f" Tracking: {order.courier_name or 'Courier'} #{order.tracking_number}."
                        if order.tracking_number
                        else ""
                    )
                    reply_text = (
                        f"Order {order.order_id}: {order.status} | Total: ₹{float(order.amount):,.0f} "
                        f"({(order.payment_method or 'cod').upper()} - {order.payment_status}). "
                        f"{order.expected_delivery or ''}{track_part}"
                    ).strip()

    # 6. Product discovery, comparisons, greetings, FAQs via Phase 3 Gemini + DB grounded assistant
    else:
        chat_customer = matched_customer if pref.verified_identity else None
        ai_res = process_chat_turn(
            db=db,
            message=clean_msg,
            customer=chat_customer,
            ai_session_id=f"wa-{norm_phone}",
            conversation_id=None,
            use_gemini=True,
        )
        intent = ai_res["intent"]
        lang = ai_res["language"]
        used_gemini = bool(ai_res.get("used_gemini"))
        reply_text = ai_res["reply"]
        if ai_res.get("products"):
            top_lines = [
                f"• {p['name']} ({p['product_id']}) — ₹{int(p['price']):,} | Stock: {p['stock']}"
                for p in ai_res["products"][:3]
            ]
            if not any(p["product_id"] in reply_text for p in ai_res["products"][:3]):
                reply_text = f"{reply_text}\n" + "\n".join(top_lines)

    inbound_row.intent = intent
    inbound_row.language = lang
    inbound_row.escalated_ticket_id = escalated_ticket_id

    outbound_row = _dispatch_outbound_record(
        db=db,
        phone_number=norm_phone,
        body=reply_text,
        customer_id=matched_customer.customer_id if matched_customer else None,
        intent=intent,
        language=lang,
        message_type="text",
        event_type="customer_reply",
        escalated_ticket_id=escalated_ticket_id,
    )
    inbound_row.delivery_status = "processed"
    db.commit()

    log_api_call(
        db=db,
        function_called="whatsapp_inbound_webhook",
        customer_id=matched_customer.customer_id if matched_customer else None,
        intent=intent,
        api_result={
            "phone": norm_phone[-4:].rjust(10, "*"),
            "delivery_status": outbound_row.delivery_status,
            "used_gemini": used_gemini,
        },
        success=True,
        escalation=bool(escalated_ticket_id),
        response_time_ms=0.0,
    )

    return {
        "accepted": True,
        "duplicate": False,
        "message_id": inbound_row.external_message_id,
        "inbound_record_id": inbound_row.id,
        "outbound_record_id": outbound_row.id,
        "phone_number": norm_phone,
        "customer_id": matched_customer.customer_id if matched_customer else None,
        "verified_identity": bool(pref.verified_identity),
        "opted_in": bool(pref.opted_in),
        "intent": intent,
        "language": lang,
        "reply_text": reply_text,
        "delivery_status": outbound_row.delivery_status,
        "used_gemini": used_gemini,
        "escalated_ticket_id": escalated_ticket_id,
    }


def _build_notification_body(order: Order, event_type: str, reason: Optional[str] = None) -> str:
    oid = order.order_id
    amt = int(round(float(order.amount or 0)))
    if event_type == "order_placed":
        return f"ShopSathi AI: Your order {oid} (₹{amt:,}, COD) has been placed."
    if event_type == "order_confirmed":
        return f"ShopSathi AI: Order {oid} (₹{amt:,}) is confirmed! Pay ₹{amt:,} on delivery ({order.expected_delivery or '3-5 days'})."
    if event_type == "order_shipped":
        trk = f" Tracking: {order.courier_name or 'Courier'} #{order.tracking_number}." if order.tracking_number else ""
        return f"ShopSathi AI: Great news! Order {oid} has shipped.{trk}"
    if event_type == "order_delivered":
        return f"ShopSathi AI: Order {oid} has been delivered. Thank you for shopping with ShopSathi!"
    if event_type == "cod_collected":
        return f"ShopSathi AI: Cash on Delivery payment of ₹{amt:,} for order {oid} has been collected."
    if event_type == "return_approved":
        return f"ShopSathi AI: Your return request for order {oid} has been approved. Pickup details will follow."
    if event_type == "return_rejected":
        note = f" Reason: {reason}." if reason else ""
        return f"ShopSathi AI: Return request for order {oid} was rejected.{note}"
    if event_type == "refund_processed":
        return f"ShopSathi AI: Refund for order {oid} (₹{amt:,}) has been processed."
    raise ValueError(f"Unsupported notification event_type '{event_type}'.")


def notify_order_event(
    db: Session,
    order: Order,
    event_type: str,
    reason: Optional[str] = None,
    idempotency_suffix: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Sends an idempotent, opt-in-checked WhatsApp notification for a verified order/return/refund transition.
    Never triggers for DEMO MODE online payments.
    """
    if event_type not in APPROVED_NOTIFICATION_TEMPLATES:
        raise ValueError(f"Unsupported notification event '{event_type}'.")

    template_name = APPROVED_NOTIFICATION_TEMPLATES[event_type]
    idem_key = f"{event_type}:{order.order_id}" + (f":{idempotency_suffix}" if idempotency_suffix else "")
    existing = (
        db.query(WhatsAppNotificationLog)
        .filter(WhatsAppNotificationLog.idempotency_key == idem_key)
        .first()
    )
    if existing:
        return {"sent": False, "duplicate": True, "status": existing.status, "idempotency_key": idem_key}

    cust = db.query(Customer).filter(Customer.customer_id == order.customer_id).first()
    phone = normalize_phone(cust.phone if cust else "")
    if not phone:
        log = WhatsAppNotificationLog(
            idempotency_key=idem_key,
            order_id=order.order_id,
            customer_id=order.customer_id,
            phone_number=None,
            event_type=event_type,
            template_name=template_name,
            status="skipped_no_phone",
            detail="Customer record has no valid phone number.",
            created_at=_utcnow_naive(),
        )
        db.add(log)
        db.commit()
        return {"sent": False, "duplicate": False, "status": "skipped_no_phone", "idempotency_key": idem_key}

    pref = db.query(WhatsAppPreference).filter(WhatsAppPreference.phone_number == phone).first()
    if pref and not pref.opted_in:
        log = WhatsAppNotificationLog(
            idempotency_key=idem_key,
            order_id=order.order_id,
            customer_id=order.customer_id,
            phone_number=phone,
            event_type=event_type,
            template_name=template_name,
            status="skipped_no_opt_in",
            detail="Customer opted out of WhatsApp notifications.",
            created_at=_utcnow_naive(),
        )
        db.add(log)
        db.commit()
        return {"sent": False, "duplicate": False, "status": "skipped_no_opt_in", "idempotency_key": idem_key}

    body = _build_notification_body(order, event_type, reason=reason)
    msg_row = _dispatch_outbound_record(
        db=db,
        phone_number=phone,
        body=body,
        customer_id=order.customer_id,
        intent=event_type,
        language="en",
        message_type="template",
        template_name=template_name,
        event_type=event_type,
        template_params={"order_id": order.order_id, "amount": float(order.amount or 0)},
    )
    notif_log = WhatsAppNotificationLog(
        idempotency_key=idem_key,
        order_id=order.order_id,
        customer_id=order.customer_id,
        phone_number=phone,
        event_type=event_type,
        template_name=template_name,
        status=msg_row.delivery_status,
        message_id=msg_row.id,
        detail=msg_row.error_message,
        created_at=_utcnow_naive(),
    )
    db.add(notif_log)
    db.commit()
    return {
        "sent": msg_row.delivery_status == "sent",
        "duplicate": False,
        "status": msg_row.delivery_status,
        "message_id": msg_row.id,
        "idempotency_key": idem_key,
    }


def retry_outbound_message(db: Session, message_id: int) -> WhatsAppMessage:
    msg = db.query(WhatsAppMessage).filter(WhatsAppMessage.id == message_id).first()
    if not msg:
        raise LookupError(f"WhatsApp message #{message_id} not found.")
    if msg.direction != "outbound":
        raise ValueError("Only outbound WhatsApp messages can be retried.")

    adapter = get_whatsapp_adapter()
    send_res = adapter.send_message(
        to_phone=msg.phone_number,
        body=msg.body,
        message_type=msg.message_type,
        template_name=msg.template_name,
    )
    msg.retry_count = int(msg.retry_count or 0) + 1
    msg.delivery_status = send_res.get("delivery_status") or "failed"
    msg.error_message = send_res.get("error")
    if send_res.get("external_message_id"):
        msg.external_message_id = send_res["external_message_id"]
    msg.updated_at = _utcnow_naive()

    # Sync notification log status if linked
    notif = db.query(WhatsAppNotificationLog).filter(WhatsAppNotificationLog.message_id == msg.id).first()
    if notif:
        notif.status = msg.delivery_status
        notif.detail = msg.error_message

    db.commit()
    db.refresh(msg)
    return msg
