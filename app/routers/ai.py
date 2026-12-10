import json
from typing import List, Optional
from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.rate_limit import enforce_ai_rate_limit
from app.core.security import get_current_customer
from app.models import AIConversation, AIMessage, Customer
from app.schemas import (
    AIChatRequest,
    AIChatResponse,
    AICompareRequest,
    AIConversationDetailResponse,
    AIConversationSummary,
    AIRecommendRequest,
    AIStatusResponse,
)
from app.services.ai_assistant_service import build_owner_key, process_chat_turn
from app.services.comparison_service import compare_products
from app.services.gemini_service import get_ai_config
from app.services.recommendation_service import (
    get_frequently_bought_together,
    get_personalized_recommendations,
    get_similar_products,
    get_trending_products,
    recommend_for_query,
)

router = APIRouter(prefix="/ai", tags=["AI Assistant & Intelligence"])


@router.get("/status", response_model=AIStatusResponse, summary="Check server AI & Gemini status safely")
def get_status():
    cfg = get_ai_config()
    return {
        "ai_enabled": cfg["ai_enabled"],
        "gemini_configured": cfg["gemini_configured"],
        "model": cfg["model"],
        "sdk": cfg["sdk"],
    }


@router.post("/chat", response_model=AIChatResponse, summary="Conversational AI Shopping & Support Chat")
def ai_chat(
    payload: AIChatRequest,
    x_ai_session: Optional[str] = Header(None, alias="X-AI-Session"),
    current_customer: Optional[Customer] = Depends(get_current_customer),
    _rate_guard: None = Depends(enforce_ai_rate_limit),
    db: Session = Depends(get_db),
):
    sess = payload.session_id or x_ai_session
    try:
        return process_chat_turn(
            db=db,
            message=payload.message,
            customer=current_customer,
            ai_session_id=sess,
            conversation_id=payload.conversation_id,
            use_gemini=payload.use_gemini,
        )
    except PermissionError as exc:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(exc))
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))


@router.post("/recommendations", summary="DB-grounded product recommendations")
def ai_recommendations(
    payload: AIRecommendRequest,
    current_customer: Optional[Customer] = Depends(get_current_customer),
    _rate_guard: None = Depends(enforce_ai_rate_limit),
    db: Session = Depends(get_db),
):
    mode = (payload.mode or "query").strip().lower()
    if mode == "similar" and payload.product_id:
        items = get_similar_products(db, payload.product_id, limit=payload.limit)
        return {"mode": "similar", "items": items, "signal_summary": f"Products similar to {payload.product_id.upper()}"}

    if mode == "personalized":
        res = get_personalized_recommendations(
            db,
            customer=current_customer,
            wishlist_ids=payload.wishlist_ids,
            limit=payload.limit,
        )
        return {"mode": "personalized", **res}

    if mode == "trending":
        res = get_trending_products(db, limit=payload.limit)
        return {"mode": "trending", **res}

    rec = recommend_for_query(
        db=db,
        query=payload.query or "",
        max_price=payload.max_price,
        min_price=payload.min_price,
        category=payload.category,
        min_rating=payload.min_rating,
        limit=payload.limit,
    )
    return {"mode": mode, **rec}


@router.post("/compare", summary="Compare 2 to 4 real catalog products")
def ai_compare_products(
    payload: AICompareRequest,
    _rate_guard: None = Depends(enforce_ai_rate_limit),
    db: Session = Depends(get_db),
):
    try:
        return compare_products(
            db=db,
            product_ids=payload.product_ids,
            preference=payload.preference,
            language=payload.language,
            use_gemini=payload.use_gemini,
        )
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))
    except LookupError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc))


@router.get("/trending", summary="Get trending catalog products from real orders & views")
def ai_trending(limit: int = Query(6, ge=1, le=20), db: Session = Depends(get_db)):
    return get_trending_products(db, limit=limit)


@router.get("/frequently-bought-together/{product_id}", summary="Co-purchased items from order history")
def ai_fbt(product_id: str, limit: int = Query(4, ge=1, le=10), db: Session = Depends(get_db)):
    return get_frequently_bought_together(db, product_id, limit=limit)


@router.get("/conversations", response_model=List[AIConversationSummary], summary="List caller's isolated AI conversations")
def list_conversations(
    x_ai_session: Optional[str] = Header(None, alias="X-AI-Session"),
    current_customer: Optional[Customer] = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    owner_key = build_owner_key(current_customer, x_ai_session)
    rows = (
        db.query(AIConversation)
        .filter(AIConversation.owner_key == owner_key)
        .order_by(AIConversation.updated_at.desc())
        .limit(20)
        .all()
    )
    return [
        {
            "conversation_id": r.conversation_id,
            "title": r.title,
            "message_count": r.message_count,
            "created_at": r.created_at,
            "updated_at": r.updated_at,
        }
        for r in rows
    ]


@router.get("/conversations/{conversation_id}", response_model=AIConversationDetailResponse, summary="Get conversation history")
def get_conversation(
    conversation_id: str,
    x_ai_session: Optional[str] = Header(None, alias="X-AI-Session"),
    current_customer: Optional[Customer] = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    owner_key = build_owner_key(current_customer, x_ai_session)
    conv = db.query(AIConversation).filter(AIConversation.conversation_id == conversation_id.strip().upper()).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    if conv.owner_key != owner_key:
        raise HTTPException(status_code=403, detail="Access denied. Conversation belongs to another user.")

    msgs = (
        db.query(AIMessage)
        .filter(AIMessage.conversation_id == conv.conversation_id)
        .order_by(AIMessage.id.asc())
        .all()
    )
    return {
        "conversation_id": conv.conversation_id,
        "title": conv.title,
        "messages": [
            {
                "role": m.role,
                "content": m.content,
                "intent": m.intent,
                "language": m.language,
                "created_at": m.created_at,
            }
            for m in msgs
        ],
    }


@router.delete("/conversations/{conversation_id}", summary="Clear / delete caller's conversation")
def delete_conversation(
    conversation_id: str,
    x_ai_session: Optional[str] = Header(None, alias="X-AI-Session"),
    current_customer: Optional[Customer] = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    owner_key = build_owner_key(current_customer, x_ai_session)
    conv = db.query(AIConversation).filter(AIConversation.conversation_id == conversation_id.strip().upper()).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    if conv.owner_key != owner_key:
        raise HTTPException(status_code=403, detail="Access denied. Cannot delete another user's conversation.")

    db.delete(conv)
    db.commit()
    return {"success": True, "conversation_id": conv.conversation_id, "message": "Conversation cleared."}
