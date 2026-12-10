import json
from typing import Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request, status
from fastapi.responses import PlainTextResponse
from pydantic import ValidationError
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.rate_limit import enforce_whatsapp_rate_limit
from app.core.security import require_admin, require_current_customer
from app.models import (
    Customer,
    Order,
    SupportTicket,
    WhatsAppMessage,
    WhatsAppNotificationLog,
)
from app.schemas_whatsapp import (
    WhatsAppAdminNotificationDispatchRequest,
    WhatsAppMessageLogItem,
    WhatsAppPreferenceResponse,
    WhatsAppPreferenceUpdateRequest,
    WhatsAppWebhookInboundRequest,
    WhatsAppWebhookResponse,
)
from app.services.kipps_service import get_whatsapp_adapter
from app.services.whatsapp_service import (
    APPROVED_NOTIFICATION_TEMPLATES,
    get_or_create_preference,
    normalize_phone,
    notify_order_event,
    process_inbound_whatsapp_message,
    retry_outbound_message,
)

router = APIRouter(prefix="/whatsapp", tags=["WhatsApp & Kipps.AI Integration"])


@router.get("/status", summary="Check WhatsApp / Kipps.AI adapter readiness safely")
def get_whatsapp_status():
    return get_whatsapp_adapter().get_connection_status()


@router.get("/webhook", response_class=PlainTextResponse, summary="WhatsApp webhook challenge verification")
def verify_whatsapp_webhook(
    hub_mode: Optional[str] = Query(None, alias="hub.mode"),
    hub_verify_token: Optional[str] = Query(None, alias="hub.verify_token"),
    hub_challenge: Optional[str] = Query(None, alias="hub.challenge"),
):
    adapter = get_whatsapp_adapter()
    if hub_mode == "subscribe" and hasattr(adapter, "verify_hub_token") and adapter.verify_hub_token(hub_verify_token):
        return hub_challenge or "OK"
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Webhook verification failed: invalid hub.verify_token.",
    )


@router.post("/webhook", response_model=WhatsAppWebhookResponse, summary="Receive inbound WhatsApp webhook events")
async def receive_whatsapp_webhook(
    request: Request,
    x_kipps_signature: Optional[str] = Header(None, alias="X-Kipps-Signature"),
    x_webhook_signature: Optional[str] = Header(None, alias="X-Webhook-Signature"),
    x_hub_signature_256: Optional[str] = Header(None, alias="X-Hub-Signature-256"),
    db: Session = Depends(get_db),
):
    raw_body = await request.body()
    sig_header = x_kipps_signature or x_webhook_signature or x_hub_signature_256
    adapter = get_whatsapp_adapter()

    if not adapter.verify_webhook_signature(raw_body, sig_header):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing WhatsApp webhook signature.",
        )

    try:
        payload_dict = json.loads(raw_body.decode("utf-8"))
        payload = WhatsAppWebhookInboundRequest(**payload_dict)
    except (UnicodeDecodeError, json.JSONDecodeError, ValidationError) as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid webhook payload: {exc}",
        )

    norm_phone = normalize_phone(payload.from_phone)
    client_ip = request.client.host if request.client else "unknown"
    enforce_whatsapp_rate_limit(norm_phone or client_ip)

    return process_inbound_whatsapp_message(
        db=db,
        from_phone=payload.from_phone,
        message=payload.message,
        external_message_id=payload.message_id or payload.event_id,
        customer_name=payload.customer_name,
        provider=payload.provider or "kipps_ai",
    )


@router.get("/preferences", response_model=WhatsAppPreferenceResponse, summary="Get customer's WhatsApp opt-in & verification status")
def get_my_whatsapp_preferences(
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    norm = normalize_phone(current_customer.phone)
    if not norm:
        raise HTTPException(status_code=400, detail="Your account does not have a valid phone number configured.")
    pref = get_or_create_preference(db, norm, customer=current_customer)
    db.commit()
    db.refresh(pref)
    return pref


@router.patch("/preferences", response_model=WhatsAppPreferenceResponse, summary="Update WhatsApp opt-in or verify phone ownership")
def update_my_whatsapp_preferences(
    payload: WhatsAppPreferenceUpdateRequest,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    target_phone = normalize_phone(payload.phone_number or current_customer.phone)
    registered_phone = normalize_phone(current_customer.phone)
    if not target_phone or target_phone != registered_phone:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only manage WhatsApp preferences for the mobile number registered on your account.",
        )

    pref = get_or_create_preference(db, target_phone, customer=current_customer)
    if payload.opted_in is not None:
        pref.opted_in = bool(payload.opted_in)
    if payload.verify_ownership is True:
        pref.verified_identity = True
        pref.customer_id = current_customer.customer_id
    db.commit()
    db.refresh(pref)
    return pref


@router.post("/verify-identity", response_model=WhatsAppPreferenceResponse, summary="Verify authenticated customer's phone for WhatsApp order access")
def verify_whatsapp_identity(
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(require_current_customer),
):
    norm = normalize_phone(current_customer.phone)
    if not norm:
        raise HTTPException(status_code=400, detail="Valid mobile number required on account.")
    pref = get_or_create_preference(db, norm, customer=current_customer)
    pref.verified_identity = True
    pref.customer_id = current_customer.customer_id
    db.commit()
    db.refresh(pref)
    return pref


@router.get("/admin/overview", summary="Admin WhatsApp Support & Notification Telemetry", dependencies=[Depends(require_admin)])
def admin_whatsapp_overview(db: Session = Depends(get_db)):
    conn = get_whatsapp_adapter().get_connection_status()

    inbound_count = db.query(WhatsAppMessage).filter(WhatsAppMessage.direction == "inbound").count()
    outbound_count = db.query(WhatsAppMessage).filter(WhatsAppMessage.direction == "outbound").count()
    sent_count = db.query(WhatsAppMessage).filter(
        WhatsAppMessage.direction == "outbound", WhatsAppMessage.delivery_status == "sent"
    ).count()
    failed_count = db.query(WhatsAppMessage).filter(
        WhatsAppMessage.direction == "outbound",
        WhatsAppMessage.delivery_status.in_(["failed", "mocked_not_configured"]),
    ).count()

    escalated_tickets = (
        db.query(SupportTicket)
        .filter(SupportTicket.category == "WhatsApp Support")
        .order_by(SupportTicket.created_at.desc())
        .limit(15)
        .all()
    )

    recent_messages = (
        db.query(WhatsAppMessage)
        .order_by(WhatsAppMessage.created_at.desc(), WhatsAppMessage.id.desc())
        .limit(30)
        .all()
    )

    recent_notifications = (
        db.query(WhatsAppNotificationLog)
        .order_by(WhatsAppNotificationLog.created_at.desc(), WhatsAppNotificationLog.id.desc())
        .limit(20)
        .all()
    )

    status_rows = (
        db.query(WhatsAppMessage.delivery_status, func.count(WhatsAppMessage.id))
        .filter(WhatsAppMessage.direction == "outbound")
        .group_by(WhatsAppMessage.delivery_status)
        .all()
    )

    # Summarize recent WhatsApp conversations grouped by phone_number
    conv_rows = (
        db.query(
            WhatsAppMessage.phone_number,
            func.max(WhatsAppMessage.customer_id),
            func.count(WhatsAppMessage.id),
            func.max(WhatsAppMessage.created_at),
        )
        .group_by(WhatsAppMessage.phone_number)
        .order_by(func.max(WhatsAppMessage.created_at).desc())
        .limit(15)
        .all()
    )

    return {
        "connection": conn,
        "metrics": {
            "inbound_count": inbound_count,
            "outbound_count": outbound_count,
            "sent_count": sent_count,
            "failed_or_mocked_count": failed_count,
            "escalations_count": len(escalated_tickets),
            "notifications_count": db.query(WhatsAppNotificationLog).count(),
            "delivery_breakdown": {str(st): int(cnt) for st, cnt in status_rows},
        },
        "approved_templates": [
            {"event": evt, "template_name": tpl}
            for evt, tpl in APPROVED_NOTIFICATION_TEMPLATES.items()
        ],
        "conversations": [
            {
                "phone_number": row[0],
                "customer_id": row[1],
                "message_count": int(row[2]),
                "last_activity": row[3],
            }
            for row in conv_rows
        ],
        "recent_messages": [WhatsAppMessageLogItem.model_validate(m).model_dump() for m in recent_messages],
        "notifications": [
            {
                "id": n.id,
                "idempotency_key": n.idempotency_key,
                "order_id": n.order_id,
                "customer_id": n.customer_id,
                "event_type": n.event_type,
                "template_name": n.template_name,
                "status": n.status,
                "detail": n.detail,
                "created_at": n.created_at,
            }
            for n in recent_notifications
        ],
        "escalations": [
            {
                "ticket_id": t.ticket_id,
                "customer_id": t.customer_id,
                "order_id": t.order_id,
                "status": t.status,
                "priority": t.priority,
                "description": t.description,
                "created_at": t.created_at,
            }
            for t in escalated_tickets
        ],
    }


@router.post("/admin/messages/{message_id}/retry", response_model=WhatsAppMessageLogItem, summary="Retry failed outbound WhatsApp message", dependencies=[Depends(require_admin)])
def admin_retry_whatsapp_message(message_id: int, db: Session = Depends(get_db)):
    try:
        return retry_outbound_message(db, message_id)
    except LookupError as exc:
        raise HTTPException(status_code=404, detail=str(exc))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@router.post("/admin/notifications/dispatch", summary="Dispatch verified order/return/refund WhatsApp notification", dependencies=[Depends(require_admin)])
def admin_dispatch_whatsapp_notification(
    payload: WhatsAppAdminNotificationDispatchRequest,
    db: Session = Depends(get_db),
):
    oid = payload.order_id.strip().upper()
    order = db.query(Order).filter(Order.order_id == oid).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")
    try:
        return notify_order_event(db, order, payload.event_type.strip().lower(), reason=payload.reason)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
