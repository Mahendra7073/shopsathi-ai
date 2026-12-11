from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, ConfigDict, field_validator


# --- Product Schemas ---
class ProductBase(BaseModel):
    product_id: str
    name: str
    category: str
    price: float
    description: Optional[str] = None
    stock: int
    returnable: bool
    subcategory: Optional[str] = None
    brand: Optional[str] = None
    mrp: Optional[float] = None
    rating: Optional[float] = 4.4
    review_count: Optional[int] = 0
    image_url: Optional[str] = None
    specifications: Optional[str] = None
    tags: Optional[str] = None
    cost_price: Optional[float] = None
    reorder_level: Optional[int] = 10
    sku: Optional[str] = None
    is_featured: Optional[bool] = False
    is_active: Optional[bool] = True


class ProductResponse(ProductBase):
    model_config = ConfigDict(from_attributes=True)


class CategorySummary(BaseModel):
    name: str
    display_name: str
    slug: str
    count: int
    image_url: str
    subcategories: List[str] = []


class ProductCatalogResponse(BaseModel):
    items: List[ProductResponse]
    total: int
    page: int
    limit: int
    total_pages: int
    categories: List[str] = []
    subcategories: List[str] = []
    brands: List[str] = []
    min_available_price: float = 0.0
    max_available_price: float = 0.0


class ProductSearchRequest(BaseModel):
    query: str = Field(..., description="Search query string e.g. wireless headphones, shirts")
    max_price: Optional[float] = Field(None, description="Optional maximum price budget")
    min_price: Optional[float] = Field(None, description="Optional minimum price budget")
    category: Optional[str] = Field(None, description="Optional product category filter")
    subcategory: Optional[str] = Field(None, description="Optional subcategory filter")
    brand: Optional[str] = Field(None, description="Optional brand filter")


# --- Customer & Auth Schemas ---
class CustomerBase(BaseModel):
    customer_id: str
    name: str
    phone: str
    email: str


class CustomerResponse(CustomerBase):
    role: str = "customer"
    is_active: bool = True
    created_at: Optional[datetime] = None
    staff_id: Optional[str] = None
    username: Optional[str] = None
    employee_id: Optional[str] = None
    position: Optional[str] = None
    staff_role: Optional[str] = None
    staff_role_name: Optional[str] = None
    is_super_admin: bool = False
    last_login_at: Optional[datetime] = None
    permissions: List[str] = []

    model_config = ConfigDict(from_attributes=True)


class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    phone: str = Field(..., min_length=10, max_length=15)
    password: str = Field(..., min_length=6, max_length=72)

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        clean = v.strip().lower()
        if "@" not in clean or "." not in clean.split("@")[-1]:
            raise ValueError("Please provide a valid email address.")
        return clean

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        if len(digits) < 10:
            raise ValueError("Phone number must contain at least 10 digits.")
        return digits[-10:]


class LoginRequest(BaseModel):
    identifier: str = Field(..., min_length=3, description="Username, email address, Employee ID (e.g. SA101), or Customer ID (e.g. CUST101)")
    password: str = Field(..., min_length=1, max_length=72)


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in_seconds: int
    customer: CustomerResponse


class ProfileUpdateRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    phone: Optional[str] = Field(None, min_length=10, max_length=15)

    @field_validator("phone")
    @classmethod
    def validate_phone_optional(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return None
        digits = "".join(ch for ch in v if ch.isdigit())
        if len(digits) < 10:
            raise ValueError("Phone number must contain at least 10 digits.")
        return digits[-10:]


# --- Address Schemas ---
class AddressCreateRequest(BaseModel):
    label: str = Field("Home", max_length=30)
    full_name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=15)
    address_line1: str = Field(..., min_length=5, max_length=250)
    address_line2: Optional[str] = Field(None, max_length=250)
    city: str = Field(..., min_length=2, max_length=80)
    state: str = Field("Rajasthan", min_length=2, max_length=80)
    pincode: str = Field(..., min_length=6, max_length=6)
    is_default: bool = False

    @field_validator("pincode")
    @classmethod
    def validate_pincode(cls, v: str) -> str:
        clean = v.strip()
        if not clean.isdigit() or len(clean) != 6:
            raise ValueError("PIN code must be a valid 6-digit Indian postal code.")
        return clean


class AddressUpdateRequest(BaseModel):
    label: Optional[str] = Field(None, max_length=30)
    full_name: Optional[str] = Field(None, min_length=2, max_length=100)
    phone: Optional[str] = Field(None, min_length=10, max_length=15)
    address_line1: Optional[str] = Field(None, min_length=5, max_length=250)
    address_line2: Optional[str] = Field(None, max_length=250)
    city: Optional[str] = Field(None, min_length=2, max_length=80)
    state: Optional[str] = Field(None, min_length=2, max_length=80)
    pincode: Optional[str] = Field(None, min_length=6, max_length=6)
    is_default: Optional[bool] = None

    @field_validator("pincode")
    @classmethod
    def validate_pincode_optional(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return None
        clean = v.strip()
        if not clean.isdigit() or len(clean) != 6:
            raise ValueError("PIN code must be a valid 6-digit Indian postal code.")
        return clean


class AddressResponse(BaseModel):
    address_id: str
    customer_id: str
    label: str
    full_name: str
    phone: str
    address_line1: str
    address_line2: Optional[str] = None
    city: str
    state: str
    pincode: str
    is_default: bool
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


# --- Cart Schemas ---
class CartItemAddRequest(BaseModel):
    product_id: str
    quantity: int = Field(1, ge=1, le=50)


class CartItemUpdateRequest(BaseModel):
    quantity: int = Field(..., ge=0, le=50)


class CartSyncRequest(BaseModel):
    items: List[CartItemAddRequest] = []


class CartItemResponse(BaseModel):
    product_id: str
    name: str
    brand: Optional[str] = None
    category: str
    image_url: Optional[str] = None
    unit_price: float
    mrp: Optional[float] = None
    quantity: int
    available_stock: int
    line_total: float
    returnable: bool = True


class CartResponse(BaseModel):
    items: List[CartItemResponse]
    item_count: int
    total_units: int
    subtotal: float
    discount_savings: float
    delivery_fee: float
    total: float
    free_delivery_threshold: float = 499.0


# --- Order & Checkout Schemas ---
class CheckoutAddressInput(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=15)
    email: Optional[str] = None
    address_line1: str = Field(..., min_length=5, max_length=250)
    address_line2: Optional[str] = None
    city: str = Field(..., min_length=2, max_length=80)
    state: str = Field("Rajasthan", min_length=2, max_length=80)
    pincode: str = Field(..., min_length=6, max_length=6)

    @field_validator("pincode")
    @classmethod
    def validate_pin(cls, v: str) -> str:
        clean = v.strip()
        if not clean.isdigit() or len(clean) != 6:
            raise ValueError("PIN code must be a valid 6-digit postal code.")
        return clean

    @field_validator("phone")
    @classmethod
    def validate_phone_num(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        if len(digits) < 10:
            raise ValueError("Phone number must contain at least 10 digits.")
        return digits[-10:]


class CheckoutRequest(BaseModel):
    address_id: Optional[str] = None
    shipping_address: Optional[CheckoutAddressInput] = None
    payment_method: str = Field("cod", description="cod (only functional real checkout method)")
    idempotency_key: Optional[str] = Field(None, min_length=6, max_length=100)
    items: Optional[List[CartItemAddRequest]] = None


class OrderItemResponse(BaseModel):
    product_id: str
    product_name: str
    unit_price: float
    quantity: int
    line_total: float

    model_config = ConfigDict(from_attributes=True)


class OrderResponse(BaseModel):
    order_id: str
    status: str
    expected_delivery: Optional[str] = None
    tracking_available: bool = True
    product_name: str
    product_id: str
    quantity: int
    customer_id: str
    subtotal: Optional[float] = None
    discount_amount: Optional[float] = 0.0
    delivery_fee: Optional[float] = 0.0
    amount: float
    payment_method: Optional[str] = "cod"
    payment_status: Optional[str] = "Pending"
    payment_reference: Optional[str] = None
    shipping_address: Optional[Dict[str, Any]] = None
    tracking_number: Optional[str] = None
    courier_name: Optional[str] = None
    items: List[OrderItemResponse] = []
    order_date: datetime
    delivered_date: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class OrderLookupRequest(BaseModel):
    order_id: str = Field(..., description="Order ID to lookup e.g. ORD1002")


class OrderCancelRequest(BaseModel):
    order_id: str = Field(..., description="Order ID to cancel e.g. ORD1005")


class OrderCancelResponse(BaseModel):
    success: bool = True
    order_id: str
    status: str
    message: str


class PaymentVerifyRequest(BaseModel):
    order_id: str
    gateway_order_id: str
    gateway_payment_id: str
    gateway_signature: str


# --- Returns & Refunds ---
class ReturnEligibilityRequest(BaseModel):
    order_id: str = Field(..., description="Order ID to check return eligibility e.g. ORD1003")


class ReturnEligibilityResponse(BaseModel):
    order_id: str
    eligible: bool
    reason: str
    days_since_delivery: Optional[int] = None
    returnable_policy: bool


class CreateReturnRequest(BaseModel):
    order_id: str = Field(..., description="Order ID to be returned e.g. ORD1003")
    reason: str = Field(..., description="Reason for return request")


class ReturnResponse(BaseModel):
    success: bool = True
    return_id: str
    order_id: str
    reason: str
    status: str
    created_at: datetime
    message: str

    model_config = ConfigDict(from_attributes=True)


class RefundStatusRequest(BaseModel):
    order_id: str = Field(..., description="Order ID to check refund status e.g. ORD1004")


class RefundResponse(BaseModel):
    order_id: str
    refund_status: str
    amount: float
    expected_date: Optional[str] = None
    refund_id: str
    initiated_at: datetime
    message: str

    model_config = ConfigDict(from_attributes=True)


# --- Support Ticket Schemas ---
class CreateSupportTicketRequest(BaseModel):
    customer_id: str = Field(..., description="Customer ID creating the ticket e.g. CUST101")
    description: str = Field(..., description="Detailed issue description")
    subject: Optional[str] = Field(None, description="Ticket subject e.g. Issue with order ORD1001")
    category: Optional[str] = Field(None, description="Issue category e.g. Payment Issue, Shipping Delay, Return Dispute")
    priority: Optional[str] = Field("Medium", description="Ticket priority: Low, Medium, High, Critical")
    order_id: Optional[str] = Field(None, description="Associated Order ID if applicable")


class SupportTicketResponse(BaseModel):
    success: bool = True
    ticket_id: str
    customer_id: str
    subject: Optional[str] = None
    category: str
    priority: str
    description: str
    status: str
    assigned_to: str
    order_id: Optional[str] = None
    reason_for_escalation: Optional[str] = None
    escalated_at: Optional[datetime] = None
    created_at: datetime
    message: str

    model_config = ConfigDict(from_attributes=True)


class EscalateTicketRequest(BaseModel):
    reason: Optional[str] = Field("Escalated by AI Agent due to unresolved complex issue", description="Reason for escalating to human agent")


class EscalateTicketPostRequest(BaseModel):
    ticket_id: str = Field(..., description="Ticket ID to escalate e.g. TKT9001")
    reason: Optional[str] = Field("Escalated by AI Agent due to unresolved complex issue", description="Reason for escalating to human agent")


class TicketStatusPostRequest(BaseModel):
    ticket_id: str = Field(..., description="Ticket ID to look up e.g. TKT6CBDC8")


# --- Observability / Analytics Schemas ---
class AnalyticsSummaryResponse(BaseModel):
    total_requests: int
    resolved_by_ai: int
    escalated_to_human: int
    returns_created: int
    refunds_checked: int
    cancellations: int
    avg_response_time_ms: float
    recent_logs: List[dict]


class DemoPaymentSimulateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    channel: str = Field("demo_upi", description="demo_upi | demo_card | demo_netbanking")
    outcome: str = Field("success", description="success | failed")
    amount: float = Field(..., gt=0, le=500000)


class DemoPaymentAttemptResponse(BaseModel):
    attempt_id: str
    mode: str = "DEMO_MODE"
    is_real_payment: bool = False
    order_marked_paid: bool = False
    customer_id: str
    channel: str
    simulated_outcome: str
    amount: float
    currency: str = "INR"
    disclaimer: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class AdminCodPaymentUpdateRequest(BaseModel):
    payment_status: str = Field(..., description="Pending | Paid")
    note: Optional[str] = Field(None, max_length=200)


# --- Admin Schemas ---
class AdminDashboardResponse(BaseModel):
    total_products: int
    active_products: int
    total_customers: int
    active_customers: int
    total_orders: int
    total_revenue: float
    cod_orders_count: int = 0
    cod_pending_count: int = 0
    cod_pending_amount: float = 0.0
    cod_collected_count: int = 0
    cod_collected_amount: float = 0.0
    demo_attempts_total: int = 0
    demo_success_count: int = 0
    demo_failed_count: int = 0
    pending_orders: int
    delivered_orders: int
    cancelled_orders: int
    low_stock_threshold: int
    low_stock_count: int
    low_stock_products: List[ProductResponse]
    status_breakdown: Dict[str, int]
    recent_orders: List[OrderResponse]


class AdminProductCreateRequest(BaseModel):
    product_id: Optional[str] = None
    name: str = Field(..., min_length=2, max_length=200)
    category: str = Field(..., min_length=2, max_length=80)
    subcategory: Optional[str] = Field(None, max_length=80)
    brand: Optional[str] = Field("ShopSathi", max_length=80)
    price: float = Field(..., gt=0)
    mrp: Optional[float] = Field(None, gt=0)
    description: Optional[str] = ""
    stock: int = Field(..., ge=0)
    returnable: bool = True
    image_url: Optional[str] = None
    specifications: Optional[str] = None
    tags: Optional[str] = None
    cost_price: Optional[float] = Field(None, ge=0)
    reorder_level: Optional[int] = Field(10, ge=0)
    sku: Optional[str] = Field(None, max_length=64)
    is_featured: bool = False
    is_active: bool = True


class AdminProductUpdateRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=200)
    category: Optional[str] = Field(None, min_length=2, max_length=80)
    subcategory: Optional[str] = Field(None, max_length=80)
    brand: Optional[str] = Field(None, max_length=80)
    price: Optional[float] = Field(None, gt=0)
    mrp: Optional[float] = Field(None, gt=0)
    description: Optional[str] = None
    stock: Optional[int] = Field(None, ge=0)
    returnable: Optional[bool] = None
    image_url: Optional[str] = None
    specifications: Optional[str] = None
    tags: Optional[str] = None
    cost_price: Optional[float] = Field(None, ge=0)
    reorder_level: Optional[int] = Field(None, ge=0)
    sku: Optional[str] = Field(None, max_length=64)
    is_featured: Optional[bool] = None
    is_active: Optional[bool] = None


class AdminStockUpdateRequest(BaseModel):
    stock: int = Field(..., ge=0)


class AdminOrderStatusUpdateRequest(BaseModel):
    status: str
    tracking_number: Optional[str] = None
    courier_name: Optional[str] = None
    expected_delivery: Optional[str] = None


class AdminCustomerSummary(BaseModel):
    customer_id: str
    name: str
    email: str
    phone: str
    role: str
    is_active: bool
    order_count: int
    total_spent: float
    created_at: Optional[datetime] = None


class AdminCustomerStatusRequest(BaseModel):
    is_active: bool


# --- Phase 3 AI & Recommendation Schemas ---
class AIChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    conversation_id: Optional[str] = None
    session_id: Optional[str] = None
    use_gemini: bool = True


class AIRecommendedProduct(BaseModel):
    product_id: str
    name: str
    brand: Optional[str] = None
    category: str
    subcategory: Optional[str] = None
    price: float
    mrp: float
    discount_percent: int = 0
    rating: float = 4.4
    review_count: int = 0
    stock: int = 0
    returnable: bool = True
    image_url: Optional[str] = None
    reason: Optional[str] = None


class AIChatResponse(BaseModel):
    conversation_id: str
    reply: str
    intent: str
    language: str
    used_gemini: bool
    fallback_used: bool
    fallback_reason: Optional[str] = None
    model: str
    products: List[AIRecommendedProduct] = []
    comparison: Optional[Dict[str, Any]] = None
    actions: List[Dict[str, str]] = []
    follow_up_question: Optional[str] = None


class AIRecommendRequest(BaseModel):
    mode: str = Field("query", description="query | similar | personalized | budget | trending")
    query: Optional[str] = ""
    product_id: Optional[str] = None
    category: Optional[str] = None
    min_price: Optional[float] = Field(None, ge=0)
    max_price: Optional[float] = Field(None, ge=0)
    min_rating: Optional[float] = Field(None, ge=0, le=5)
    wishlist_ids: List[str] = []
    limit: int = Field(6, ge=1, le=20)


class AICompareRequest(BaseModel):
    product_ids: List[str] = Field(..., min_length=2, max_length=4)
    preference: Optional[str] = None
    language: str = "en"
    use_gemini: bool = True


class AIConversationSummary(BaseModel):
    conversation_id: str
    title: str
    message_count: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class AIMessageItem(BaseModel):
    role: str
    content: str
    intent: Optional[str] = None
    language: Optional[str] = None
    created_at: Optional[datetime] = None


class AIConversationDetailResponse(BaseModel):
    conversation_id: str
    title: str
    messages: List[AIMessageItem]


class AIStatusResponse(BaseModel):
    ai_enabled: bool
    gemini_configured: bool
    model: str
    sdk: str
