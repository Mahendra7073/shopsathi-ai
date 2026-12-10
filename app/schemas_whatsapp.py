from datetime import datetime
from typing import Any, Dict, Optional
from pydantic import BaseModel, ConfigDict, Field


class WhatsAppWebhookInboundRequest(BaseModel):
    """Normalized provider-independent inbound WhatsApp message webhook contract."""
    event_id: Optional[str] = Field(None, max_length=120)
    message_id: Optional[str] = Field(None, max_length=120)
    from_phone: str = Field(..., min_length=6, max_length=25)
    message: str = Field(..., min_length=1, max_length=1500)
    customer_name: Optional[str] = Field(None, max_length=120)
    provider: Optional[str] = Field("kipps_ai", max_length=40)
    metadata: Optional[Dict[str, Any]] = None


class WhatsAppWebhookResponse(BaseModel):
    accepted: bool = True
    duplicate: bool = False
    message_id: Optional[str] = None
    inbound_record_id: Optional[int] = None
    outbound_record_id: Optional[int] = None
    phone_number: str
    customer_id: Optional[str] = None
    verified_identity: bool = False
    opted_in: bool = True
    intent: str
    language: str
    reply_text: str
    delivery_status: str
    used_gemini: bool = False
    escalated_ticket_id: Optional[str] = None


class WhatsAppPreferenceResponse(BaseModel):
    phone_number: str
    customer_id: Optional[str] = None
    opted_in: bool
    verified_identity: bool
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class WhatsAppPreferenceUpdateRequest(BaseModel):
    opted_in: Optional[bool] = None
    phone_number: Optional[str] = Field(None, min_length=6, max_length=25)
    verify_ownership: Optional[bool] = None


class WhatsAppAdminNotificationDispatchRequest(BaseModel):
    order_id: str
    event_type: str = Field(
        ...,
        description="order_placed | order_confirmed | order_shipped | order_delivered | cod_collected | return_approved | return_rejected | refund_processed",
    )
    reason: Optional[str] = None


class WhatsAppMessageLogItem(BaseModel):
    id: int
    external_message_id: Optional[str] = None
    direction: str
    phone_number: str
    customer_id: Optional[str] = None
    provider: str
    message_type: str
    template_name: Optional[str] = None
    event_type: Optional[str] = None
    body: str
    intent: Optional[str] = None
    language: Optional[str] = None
    delivery_status: str
    retry_count: int = 0
    error_message: Optional[str] = None
    escalated_ticket_id: Optional[str] = None
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
