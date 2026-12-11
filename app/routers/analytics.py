from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.core.security import require_permission
from app.models import AuditLog, Customer, ReturnRequest, Refund, Order
from app.schemas import AnalyticsSummaryResponse
from app.services.rbac_service import resolve_staff_access

router = APIRouter(prefix="/analytics", tags=["Analytics & Observability"])


@router.get(
    "/summary",
    response_model=AnalyticsSummaryResponse,
    summary="Retrieve real-time observability & AI analytics metrics (Audit permission required)",
)
def get_analytics_summary(
    db: Session = Depends(get_db),
    current_actor: Customer = Depends(require_permission("audit_logs.view")),
):
    """
    Get aggregated system performance metrics, resolution vs escalation stats, and recent execution logs.
    Restricted to staff roles carrying the granular `audit_logs.view` permission.
    """
    access = resolve_staff_access(db, current_actor)
    include_customer_id = bool(access.get("is_super_admin"))

    total_requests = db.query(AuditLog).count()
    escalated_count = db.query(AuditLog).filter(AuditLog.escalation == True).count()
    resolved_by_ai = max(0, total_requests - escalated_count)

    returns_created = db.query(ReturnRequest).count()
    refunds_checked = db.query(Refund).count()
    cancellations = db.query(Order).filter(Order.status == "Cancelled").count()

    avg_time = db.query(func.avg(AuditLog.response_time_ms)).scalar() or 0.0

    recent_logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(15).all()

    formatted_logs = []
    for log in recent_logs:
        cid_val = log.customer_id if include_customer_id else (f"{log.customer_id[:4]}***" if log.customer_id else None)
        formatted_logs.append({
            "id": log.id,
            "request_id": log.request_id,
            "customer_id": cid_val,
            "intent": log.intent,
            "function_called": log.function_called,
            "success": log.success,
            "escalation": log.escalation,
            "response_time_ms": log.response_time_ms,
            "timestamp": log.timestamp.isoformat() if log.timestamp else None
        })

    return {
        "total_requests": total_requests,
        "resolved_by_ai": resolved_by_ai,
        "escalated_to_human": escalated_count,
        "returns_created": returns_created,
        "refunds_checked": refunds_checked,
        "cancellations": cancellations,
        "avg_response_time_ms": round(float(avg_time), 2),
        "recent_logs": formatted_logs
    }
