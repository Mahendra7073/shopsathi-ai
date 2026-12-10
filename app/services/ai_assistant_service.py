import json
import re
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

from sqlalchemy.orm import Session

from app.models import AIConversation, AIMessage, Customer, Order, Product, Refund, ReturnRequest
from app.services.comparison_service import compare_products
from app.services.gemini_service import (
    extract_shopping_intent_with_gemini,
    generate_grounded_reply_with_gemini,
    get_ai_config,
)
from app.services.order_service import CANCELLABLE_STATUSES
from app.services.recommendation_service import (
    get_personalized_recommendations,
    parse_nl_shopping_filters,
    recommend_for_query,
)

MAX_STORED_MESSAGES = 30

HINGLISH_MARKERS = {
    "kaha", "kahan", "kidhar", "kab", "aayega", "pahuchega", "dikhao", "batao",
    "chahiye", "ke andar", "se kam", "karna hai", "karo", "krdo", "mera", "meri",
    "mujhe", "ache", "achha", "achhe", "sasta", "saste", "kitna", "kaun", "wapas",
    "paisa", "paise", "radd", "bhai", "dusre", "wala", "wali",
}


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def detect_language(text: str) -> str:
    if not text:
        return "en"
    if re.search(r"[\u0900-\u097F]", text):
        return "hi"
    lower = text.lower()
    if any(re.search(rf"\b{re.escape(m)}\b", lower) if " " not in m else (m in lower) for m in HINGLISH_MARKERS):
        return "hinglish"
    return "en"


def build_owner_key(customer: Optional[Customer], ai_session_id: Optional[str]) -> str:
    if customer and customer.customer_id and customer.customer_id != "CUST105":
        return f"CUST:{customer.customer_id}"
    clean_sess = re.sub(r"[^a-zA-Z0-9_-]", "", (ai_session_id or "guest-default"))[:48] or "guest-default"
    return f"ANON:{clean_sess}"


def _extract_product_ids_in_text(text: str) -> List[str]:
    return [f"PRD{m}" for m in re.findall(r"\bPRD\s*(\d{3,4})\b", text or "", flags=re.IGNORECASE)]


def _extract_order_id_in_text(text: str) -> Optional[str]:
    m = re.search(r"\bORD\s*(\d{4,6})\b", text or "", flags=re.IGNORECASE)
    return f"ORD{m.group(1)}" if m else None


def _resolve_products_by_name_or_context(
    db: Session,
    text: str,
    context: Dict[str, Any],
) -> List[str]:
    explicit = _extract_product_ids_in_text(text)
    if len(explicit) >= 2:
        return explicit[:4]

    lower = (text or "").lower()
    # Check follow-up references like "compare the first two", "compare them", "compare top two"
    if any(k in lower for k in ["first two", "top two", "those two", "them", "these", "in dono", "dono ko"]):
        prev_ids = context.get("last_product_ids") or []
        if len(prev_ids) >= 2:
            return prev_ids[:3]

    # Try matching named products if "compare X and Y" / "X vs Y" / "X ka comparison Y se"
    all_prods = db.query(Product).filter(Product.is_active == True).all()
    matched = list(explicit)
    # Match longest product name tokens against query
    clean_parts = re.split(r"\b(?:vs|versus|and|or|with|se|ka comparison|compare)\b", lower)
    for part in clean_parts:
        words = [w for w in re.findall(r"[a-z0-9]+", part) if len(w) > 2 and w not in {"the", "two", "products", "product", "please", "karo"}]
        if not words:
            continue
        best_pid = None
        best_hits = 0
        for p in all_prods:
            hay = f"{p.name} {p.brand or ''} {p.subcategory or ''}".lower()
            hits = sum(1 for w in words if w in hay)
            if hits > best_hits:
                best_hits = hits
                best_pid = p.product_id
        if best_pid and best_hits > 0 and best_pid not in matched:
            matched.append(best_pid)

    if len(matched) == 1 and context.get("last_product_ids"):
        for pid in context["last_product_ids"]:
            if pid not in matched:
                matched.append(pid)
                if len(matched) >= 2:
                    break

    return matched[:4]


def _get_or_create_conversation(
    db: Session,
    owner_key: str,
    customer: Optional[Customer],
    conversation_id: Optional[str],
    initial_title: str,
) -> AIConversation:
    if conversation_id:
        cid = conversation_id.strip()
        conv = db.query(AIConversation).filter(AIConversation.conversation_id == cid).first()
        if conv:
            if conv.owner_key != owner_key:
                raise PermissionError("Access denied. You can only access your own conversations.")
            return conv

    new_id = f"CONV{uuid.uuid4().hex[:8].upper()}"
    conv = AIConversation(
        conversation_id=new_id,
        owner_key=owner_key,
        customer_id=customer.customer_id if customer else None,
        title=(initial_title or "Shopping Chat")[:80],
        context_json=json.dumps({}),
        message_count=0,
        created_at=_utcnow_naive(),
        updated_at=_utcnow_naive(),
    )
    db.add(conv)
    db.flush()
    return conv


def _load_recent_turns(db: Session, conversation_id: str, limit: int = 8) -> List[Dict[str, str]]:
    rows = (
        db.query(AIMessage)
        .filter(AIMessage.conversation_id == conversation_id)
        .order_by(AIMessage.id.desc())
        .limit(limit)
        .all()
    )
    rows.reverse()
    return [{"role": r.role, "content": r.content, "intent": r.intent} for r in rows]


def _format_grounded_product_reply(
    lang: str,
    items: List[Dict[str, Any]],
    unsupported_notice: Optional[str],
    follow_up: Optional[str],
) -> str:
    if not items and unsupported_notice:
        if lang == "hinglish":
            return f"Abhi hamare store me {unsupported_notice}."
        return f"Currently our catalog does not stock {unsupported_notice}."

    if not items:
        if lang == "hi":
            return "क्षमा करें, आपकी खोज के अनुसार कोई उपलब्ध उत्पाद नहीं मिला। कृपया बजट या श्रेणी बदलकर देखें।"
        if lang == "hinglish":
            return "Aapke criteria ke hisaab se abhi koi matching in-stock product nahi mila. Kya aap apna budget ya category adjust karna chahenge?"
        return "I couldn't find an exact in-stock match for that query right now."

    lines = []
    if unsupported_notice:
        lines.append(f"Note: We don't currently sell **{unsupported_notice}**, but here are relevant available picks:")
    elif lang == "hi":
        lines.append("हमारे कैटलॉग से आपके लिए ये बेहतरीन उपलब्ध विकल्प हैं:")
    elif lang == "hinglish":
        lines.append("Aapki requirement ke hisaab se yeh best available catalog products hain:")
    else:
        lines.append("Here are the best matching in-stock products from our catalog:")

    for p in items:
        disc_txt = f" ({p['discount_percent']}% off MRP ₹{int(p['mrp']):,})" if p["discount_percent"] > 0 else ""
        lines.append(
            f"• **{p['name']}** (`{p['product_id']}`) — **₹{int(p['price']):,}**{disc_txt} | ★ {p['rating']} | {p['reason']}"
        )

    if follow_up:
        lines.append(f"\n{follow_up}")

    return "\n".join(lines)


def _handle_order_support_query(
    db: Session,
    message: str,
    intent: str,
    lang: str,
    customer: Optional[Customer],
) -> Dict[str, Any]:
    if not customer or customer.customer_id == "CUST105":
        reply = (
            "🔒 Apne orders, payment status, returns ya refunds dekhne ke liye kripya login karein."
            if lang == "hinglish"
            else (
                "🔒 अपने ऑर्डर, रिटर्न या रिफंड की जानकारी देखने के लिए कृपया लॉग इन करें।"
                if lang == "hi"
                else "🔒 Please sign in to view your private order, cancellation, return, or refund details."
            )
        )
        return {
            "reply": reply,
            "intent": "auth_required",
            "actions": [{"label": "Sign In", "url": "#/login?redirect=/orders"}],
            "grounded_facts": {"authenticated": False},
        }

    order_id = _extract_order_id_in_text(message)
    order: Optional[Order] = None

    if order_id:
        order = db.query(Order).filter(Order.order_id == order_id).first()
        if not order:
            return {
                "reply": f"Order **{order_id}** hamare records me nahi mila. Kripya apna Order ID check karein."
                if lang == "hinglish"
                else f"Order **{order_id}** was not found in our records.",
                "intent": intent,
                "actions": [{"label": "View My Orders", "url": "#/orders"}],
                "grounded_facts": {"order_found": False, "order_id": order_id},
            }
        if order.customer_id != customer.customer_id:
            return {
                "reply": "🔒 Access Restricted: You can only ask about orders belonging to your own authenticated account.",
                "intent": "access_restricted",
                "actions": [{"label": "View My Orders", "url": "#/orders"}],
                "grounded_facts": {"access_denied": True},
            }
    else:
        # Contextually resolve customer's most recent order
        order = (
            db.query(Order)
            .filter(Order.customer_id == customer.customer_id)
            .order_by(Order.order_date.desc())
            .first()
        )
        if not order:
            return {
                "reply": "You don't have any orders on your account yet. Would you like help finding products to shop?",
                "intent": intent,
                "actions": [{"label": "Explore Catalog", "url": "#/products"}],
                "grounded_facts": {"has_orders": False},
            }

    prod_name = order.product.name if order.product else order.product_id

    if intent == "cancel_order":
        eligible = order.status in CANCELLABLE_STATUSES
        if eligible:
            reply = (
                f"Order **{order.order_id}** ({prod_name}) is currently **{order.status}** and **is eligible for cancellation**. "
                f"Use the Order Detail page to cancel safely (stock will be restored automatically)."
            )
        else:
            reply = (
                f"Order **{order.order_id}** ({prod_name}) is currently **{order.status}** and cannot be cancelled."
            )
        return {
            "reply": reply,
            "intent": intent,
            "actions": [{"label": f"Manage {order.order_id}", "url": f"#/orders/{order.order_id}"}],
            "grounded_facts": {"order_id": order.order_id, "status": order.status, "cancellable": eligible},
        }

    if intent == "return_order":
        existing_ret = db.query(ReturnRequest).filter(ReturnRequest.order_id == order.order_id).first()
        if existing_ret:
            reply = (
                f"Return request **{existing_ret.return_id}** already exists for order **{order.order_id}** "
                f"(Status: **{existing_ret.status}**)."
            )
        elif order.product and not order.product.returnable:
            reply = f"Order **{order.order_id}** ({prod_name}) is **non-returnable** due to hygiene/final-sale policy."
        elif order.status != "Delivered" or not order.delivered_date:
            reply = f"Order **{order.order_id}** is currently **{order.status}**. Returns are available once delivered (7-day window)."
        else:
            days = (_utcnow_naive() - order.delivered_date).days
            if days <= 7:
                reply = (
                    f"Order **{order.order_id}** ({prod_name}) was delivered **{days} day(s) ago** and **is eligible** "
                    f"for our 7-day return policy."
                )
            else:
                reply = (
                    f"Order **{order.order_id}** was delivered **{days} days ago**, which exceeds our 7-day return window."
                )
        return {
            "reply": reply,
            "intent": intent,
            "actions": [{"label": "Open Returns Center", "url": f"#/returns?order={order.order_id}"}],
            "grounded_facts": {"order_id": order.order_id, "status": order.status},
        }

    if intent == "refund_status":
        ref = db.query(Refund).filter(Refund.order_id == order.order_id).first()
        if ref:
            reply = (
                f"💰 Refund **{ref.refund_id}** for order **{order.order_id}** is **{ref.status}** "
                f"(Amount: **₹{ref.amount:,.0f}** • {ref.expected_date or '3-5 business days'})."
            )
        else:
            reply = f"No refund record exists yet for order **{order.order_id}** (Current status: **{order.status}**, Payment: **{order.payment_status or 'Pending'}**)."
        return {
            "reply": reply,
            "intent": intent,
            "actions": [{"label": "Check Refunds", "url": f"#/returns?order={order.order_id}&action=refund"}],
            "grounded_facts": {"order_id": order.order_id, "refund_status": ref.status if ref else "None"},
        }

    # Default: Order tracking + payment status
    courier_line = f"{order.courier_name} (#{order.tracking_number})" if order.tracking_number else (order.courier_name or "Standard Courier")
    if lang == "hinglish":
        reply = (
            f"Aapka order **{order.order_id}** ({prod_name}) abhi **{order.status}** status me hai.\n"
            f"• **Amount**: ₹{float(order.amount):,.0f} ({(order.payment_method or 'cod').upper()} • Payment: **{order.payment_status or 'Pending'}**)\n"
            f"• **Expected Delivery**: {order.expected_delivery or '3-5 business days'}\n"
            f"• **Courier**: {courier_line}"
        )
    elif lang == "hi":
        reply = (
            f"आपका ऑर्डर **{order.order_id}** ({prod_name}) अभी **{order.status}** स्थिति में है।\n"
            f"• **राशि**: ₹{float(order.amount):,.0f} (भुगतान: **{order.payment_status or 'Pending'}**)\n"
            f"• **अनुमानित डिलीवरी**: {order.expected_delivery or '3-5 कार्यदिवस'}"
        )
    else:
        reply = (
            f"Your order **{order.order_id}** ({prod_name}) is currently **{order.status}**.\n"
            f"• **Total**: ₹{float(order.amount):,.0f} ({(order.payment_method or 'cod').upper()} • Payment: **{order.payment_status or 'Pending'}**)\n"
            f"• **Expected Delivery**: {order.expected_delivery or '3-5 business days'}\n"
            f"• **Courier**: {courier_line}"
        )

    return {
        "reply": reply,
        "intent": intent,
        "actions": [{"label": f"Track {order.order_id}", "url": f"#/orders/{order.order_id}"}],
        "grounded_facts": {
            "order_id": order.order_id,
            "product_name": prod_name,
            "status": order.status,
            "payment_method": order.payment_method or "cod",
            "payment_status": order.payment_status or "Pending",
            "expected_delivery": order.expected_delivery,
        },
    }


def process_chat_turn(
    db: Session,
    message: str,
    customer: Optional[Customer] = None,
    ai_session_id: Optional[str] = None,
    conversation_id: Optional[str] = None,
    use_gemini: bool = True,
) -> Dict[str, Any]:
    """
    Executes one conversational turn with:
    - Controlled memory & strict customer isolation
    - Optional Gemini intent parsing & grounded reply generation
    - Deterministic DB catalog, comparison & customer-isolated order fallback
    """
    clean_msg = (message or "").strip()
    if not clean_msg:
        raise ValueError("Message cannot be empty.")

    owner_key = build_owner_key(customer, ai_session_id)
    lang = detect_language(clean_msg)
    conv = _get_or_create_conversation(db, owner_key, customer, conversation_id, clean_msg[:50])

    try:
        conv_context = json.loads(conv.context_json) if conv.context_json else {}
    except Exception:
        conv_context = {}

    recent_turns = _load_recent_turns(db, conv.conversation_id, limit=6)

    # Save user turn immediately
    user_msg = AIMessage(
        conversation_id=conv.conversation_id,
        role="user",
        content=clean_msg,
        intent=None,
        language=lang,
        created_at=_utcnow_naive(),
    )
    db.add(user_msg)
    db.flush()

    lower = clean_msg.lower()
    explicit_order_id = _extract_order_id_in_text(clean_msg)
    explicit_product_ids = _extract_product_ids_in_text(clean_msg)

    # Fast deterministic intent signals first
    is_compare = (
        any(k in lower for k in ["compare", "comparison", " vs ", "difference between", "fark", "kaunsa better"])
        or len(explicit_product_ids) >= 2
    )
    is_return = bool(re.search(r"\b(return|wapas|exchange)\b|वापस|रिटर्न", lower))
    is_refund = bool(re.search(r"\b(refund|paise|money back)\b|रिफंड", lower))
    is_cancel = bool(re.search(r"\b(cancel|radd)\b|रद्द", lower)) and not re.search(r"noise\s*[- ]?cancell", lower)
    is_order_query = bool(
        explicit_order_id
        or re.search(r"\b(order|track|delivery status|payment status|pahuncha|kaha tak|shipment)\b|ऑर्डर|आर्डर", lower)
    )
    is_faq = bool(re.search(r"\b(return policy|refund policy|shipping policy|free delivery|policy|faq|cod available)\b", lower))
    is_greeting = bool(re.match(r"^(hi|hello|hey|namaste|namaskar)\b|^(नमस्ते|नमस्कार)", lower)) and len(clean_msg.split()) <= 5
    is_personalized = any(k in lower for k in ["for me", "my style", "personalized", "based on my", "mere liye", "meri pasand"])

    # Optional Gemini intent enrichment when enabled & message is shopping/ambiguous
    gemini_used_intent = False
    gemini_fallback_reason = None
    gemini_parsed = None
    if use_gemini and not (is_order_query or is_return or is_refund or is_cancel):
        gem_intent = extract_shopping_intent_with_gemini(clean_msg, recent_turns, conv_context)
        if gem_intent["used_gemini"] and gem_intent["parsed"]:
            gemini_used_intent = True
            gemini_parsed = gem_intent["parsed"]
        else:
            gemini_fallback_reason = gem_intent["fallback_reason"]

    # Determine final routed intent
    if is_compare or (gemini_parsed and gemini_parsed.get("intent") == "compare"):
        routed_intent = "compare"
    elif is_return:
        routed_intent = "return_order"
    elif is_refund:
        routed_intent = "refund_status"
    elif is_cancel:
        routed_intent = "cancel_order"
    elif is_order_query:
        routed_intent = "order_status"
    elif is_faq:
        routed_intent = "faq_policy"
    elif is_greeting:
        routed_intent = "greeting"
    elif is_personalized:
        routed_intent = "personalized_recommendations"
    else:
        routed_intent = (gemini_parsed.get("intent") if gemini_parsed else None) or "product_search"

    products_payload: List[Dict[str, Any]] = []
    comparison_payload: Optional[Dict[str, Any]] = None
    actions: List[Dict[str, str]] = []
    follow_up: Optional[str] = None
    used_gemini = gemini_used_intent
    reply_text = ""

    # --- Execute Grounded Route ---
    if routed_intent == "greeting":
        name_part = f" **{customer.name.split()[0]}**" if customer and customer.customer_id != "CUST105" else ""
        if lang == "hi":
            reply_text = f"नमस्ते{name_part}! मैं शॉपसाथी AI हूँ। आप मुझसे प्रोडक्ट सुझाव (जैसे *'3000 के अंदर रनिंग शूज'*), तुलना (*'compare PRD101 vs PRD113'*), या ऑर्डर की स्थिति पूछ सकते हैं।"
        elif lang == "hinglish":
            reply_text = f"Namaste{name_part}! Main ShopSathi AI Shopping Assistant hoon. Aap mujhse budget products (*'3000 ke andar running shoes'*), product comparison, ya apna order status puch sakte hain!"
        else:
            reply_text = f"Hello{name_part}! I'm ShopSathi AI. Ask me for budget product suggestions, product comparisons (e.g., `PRD101 vs PRD113`), personalized picks, or order tracking!"
        actions = [
            {"label": "Browse 100 Products", "url": "#/products"},
            {"label": "My Orders", "url": "#/orders"},
        ]

    elif routed_intent == "faq_policy":
        reply_text = (
            "📜 **ShopSathi Delivery, Return & Payment Policy**:\n"
            "• **Delivery**: Free shipping on orders **₹499+** (₹49 standard below ₹499); typical delivery in 2–5 business days.\n"
            "• **Returns**: **7-day easy returns** from delivery date for unused eligible items (bottles/pillows/personal hygiene items are final sale).\n"
            "• **Refunds**: Processed in 3–5 business days after return pickup or cancellation.\n"
            "• **Payments**: Cash on Delivery (COD) supported immediately; online Razorpay signature verification interface ready."
        )
        actions = [
            {"label": "Returns Center", "url": "#/returns"},
            {"label": "Shop Now", "url": "#/products"},
        ]

    elif routed_intent in ("order_status", "return_order", "refund_status", "cancel_order"):
        res = _handle_order_support_query(db, clean_msg, routed_intent, lang, customer)
        reply_text = res["reply"]
        actions = res["actions"]
        routed_intent = res["intent"]

    elif routed_intent == "compare":
        target_ids = _resolve_products_by_name_or_context(db, clean_msg, conv_context)
        if len(target_ids) < 2:
            routed_intent = "clarify"
            reply_text = (
                "Kripya compare karne ke liye 2 product IDs ya names batayein (jaise **Compare PRD101 vs PRD113**)."
                if lang == "hinglish"
                else "Please specify at least 2 products to compare (for example: *Compare PRD101 vs PRD113*)."
            )
            actions = [{"label": "Browse Electronics", "url": "#/products?category=Electronics"}]
        else:
            try:
                comparison_payload = compare_products(
                    db,
                    product_ids=target_ids,
                    preference=clean_msg,
                    language=lang,
                    use_gemini=use_gemini,
                )
                reply_text = comparison_payload["summary"]
                used_gemini = used_gemini or comparison_payload["used_gemini"]
                conv_context["last_product_ids"] = target_ids
                actions = [
                    {"label": f"View {p['product_id']}", "url": f"#/products/{p['product_id']}"}
                    for p in comparison_payload["products"][:2]
                ]
            except (ValueError, LookupError) as exc:
                reply_text = f"Could not compare products: {exc}"

    elif routed_intent == "personalized_recommendations":
        pers = get_personalized_recommendations(db, customer=customer, limit=4)
        products_payload = pers["items"]
        if products_payload:
            conv_context["last_product_ids"] = [p["product_id"] for p in products_payload]
        reply_text = pers["signal_summary"] + "\n" + "\n".join(
            f"• **{p['name']}** (`{p['product_id']}`) — ₹{int(p['price']):,} ({p['reason']})"
            for p in products_payload
        )
        actions = [{"label": f"View {p['product_id']}", "url": f"#/products/{p['product_id']}"} for p in products_payload[:2]]

    else:
        # Context-aware follow-up: e.g. user asks "under 2000?" right after browsing headphones/shoes
        nl = parse_nl_shopping_filters(clean_msg)
        follow_up_budget_only = nl["max_price"] is not None and not nl["category"] and not nl["tokens"]
        eff_cat = (gemini_parsed.get("category") if gemini_parsed else None) or nl["category"]
        eff_max = (gemini_parsed.get("max_price") if gemini_parsed else None)
        if eff_max is None:
            eff_max = nl["max_price"]
        if follow_up_budget_only and conv_context.get("category"):
            eff_cat = conv_context["category"]

        rec = recommend_for_query(
            db,
            query=clean_msg,
            max_price=eff_max,
            min_price=nl["min_price"],
            category=eff_cat,
            min_rating=nl["min_rating"],
            limit=4,
        )
        products_payload = rec["items"]
        follow_up = rec["follow_up_question"]

        if eff_cat:
            conv_context["category"] = eff_cat
        if eff_max is not None:
            conv_context["max_price"] = eff_max
        if products_payload:
            conv_context["last_product_ids"] = [p["product_id"] for p in products_payload]
            actions = [
                {"label": f"View {p['product_id']}", "url": f"#/products/{p['product_id']}"}
                for p in products_payload[:2]
            ]
        else:
            actions = [{"label": "Browse Catalog", "url": "#/products"}]

        reply_text = _format_grounded_product_reply(
            lang, products_payload, rec["unsupported_notice"], follow_up
        )

        # Let Gemini craft a richer natural-language explanation grounded strictly in retrieved DB products
        if use_gemini and (products_payload or rec["unsupported_notice"]):
            gem_reply = generate_grounded_reply_with_gemini(
                message=clean_msg,
                language=lang,
                intent=routed_intent,
                grounded_facts={
                    "matched_products": products_payload,
                    "unsupported_category_notice": rec["unsupported_notice"],
                    "applied_filters": rec["applied_filters"],
                    "follow_up_question": follow_up,
                },
                recent_turns=recent_turns,
            )
            if gem_reply["used_gemini"] and gem_reply["text"]:
                reply_text = gem_reply["text"]
                used_gemini = True
            elif not gemini_fallback_reason:
                gemini_fallback_reason = gem_reply["fallback_reason"]

    conv_context["last_intent"] = routed_intent
    conv.context_json = json.dumps(conv_context)
    conv.updated_at = _utcnow_naive()

    bot_msg = AIMessage(
        conversation_id=conv.conversation_id,
        role="assistant",
        content=reply_text,
        intent=routed_intent,
        language=lang,
        metadata_json=json.dumps({
            "product_ids": [p["product_id"] for p in products_payload],
            "used_gemini": used_gemini,
        }),
        created_at=_utcnow_naive(),
    )
    db.add(bot_msg)
    db.flush()

    # Retention limit: keep most recent MAX_STORED_MESSAGES per conversation
    total_msgs = db.query(AIMessage).filter(AIMessage.conversation_id == conv.conversation_id).count()
    if total_msgs > MAX_STORED_MESSAGES:
        excess = total_msgs - MAX_STORED_MESSAGES
        oldest = (
            db.query(AIMessage)
            .filter(AIMessage.conversation_id == conv.conversation_id)
            .order_by(AIMessage.id.asc())
            .limit(excess)
            .all()
        )
        for old in oldest:
            db.delete(old)
        total_msgs = MAX_STORED_MESSAGES

    conv.message_count = total_msgs
    db.commit()

    cfg = get_ai_config()
    return {
        "conversation_id": conv.conversation_id,
        "reply": reply_text,
        "intent": routed_intent,
        "language": lang,
        "used_gemini": used_gemini,
        "fallback_used": not used_gemini,
        "fallback_reason": gemini_fallback_reason,
        "model": cfg["model"] if used_gemini else "grounded-deterministic-engine",
        "products": products_payload,
        "comparison": comparison_payload,
        "actions": actions,
        "follow_up_question": follow_up,
    }
