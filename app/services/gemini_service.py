import json
import logging
import os
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FuturesTimeoutError
from typing import Any, Dict, List, Optional

from google import genai
from google.genai import types

logger = logging.getLogger("shopsathi.ai.gemini")

DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite"


def get_ai_config() -> Dict[str, Any]:
    """Read Gemini & AI runtime configuration safely without exposing secrets."""
    raw_key = os.getenv("GEMINI_API_KEY", "").strip()
    is_placeholder = raw_key in ("", "your_gemini_api_key_here", "replace_me")
    ai_enabled = os.getenv("AI_ENABLED", "true").strip().lower() not in ("0", "false", "no", "off")
    model = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL
    try:
        timeout_sec = max(2.0, float(os.getenv("AI_TIMEOUT_SECONDS", "12").strip()))
    except ValueError:
        timeout_sec = 12.0

    return {
        "ai_enabled": ai_enabled,
        "gemini_configured": (not is_placeholder) and ai_enabled,
        "model": model,
        "timeout_seconds": timeout_sec,
        "sdk": "google-genai",
        "_api_key": None if is_placeholder else raw_key,
    }


def _invoke_model(
    prompt: str,
    system_instruction: str,
    response_mime_type: Optional[str] = None,
    temperature: float = 0.25,
    max_output_tokens: int = 650,
) -> Dict[str, Any]:
    """
    Executes a single bounded Gemini API call via official google-genai SDK.
    Returns { ok, text, fallback_reason, model } and never leaks API keys or stack traces.
    """
    cfg = get_ai_config()
    if not cfg["ai_enabled"]:
        return {"ok": False, "text": None, "fallback_reason": "ai_disabled", "model": cfg["model"]}
    if not cfg["_api_key"]:
        return {"ok": False, "text": None, "fallback_reason": "missing_api_key", "model": cfg["model"]}

    timeout_ms = int(cfg["timeout_seconds"] * 1000)

    def _run():
        client = genai.Client(
            api_key=cfg["_api_key"],
            http_options=types.HttpOptions(timeout=timeout_ms),
        )
        gen_cfg = types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=temperature,
            max_output_tokens=max_output_tokens,
            response_mime_type=response_mime_type,
        )
        resp = client.models.generate_content(
            model=cfg["model"],
            contents=prompt,
            config=gen_cfg,
        )
        return (getattr(resp, "text", None) or "").strip()

    try:
        with ThreadPoolExecutor(max_workers=1) as pool:
            future = pool.submit(_run)
            text = future.result(timeout=cfg["timeout_seconds"] + 1.0)
        if not text:
            return {"ok": False, "text": None, "fallback_reason": "empty_response", "model": cfg["model"]}
        return {"ok": True, "text": text, "fallback_reason": None, "model": cfg["model"]}
    except FuturesTimeoutError:
        logger.warning("Gemini request timed out after %.1fs (model=%s)", cfg["timeout_seconds"], cfg["model"])
        return {"ok": False, "text": None, "fallback_reason": "timeout", "model": cfg["model"]}
    except Exception as exc:
        msg = str(exc).lower()
        if "429" in msg or "quota" in msg or "resource_exhausted" in msg or "rate" in msg:
            logger.warning("Gemini quota/rate limit encountered (model=%s)", cfg["model"])
            return {"ok": False, "text": None, "fallback_reason": "rate_limit", "model": cfg["model"]}
        if "timeout" in msg or "timed out" in msg:
            logger.warning("Gemini transport timeout encountered (model=%s)", cfg["model"])
            return {"ok": False, "text": None, "fallback_reason": "timeout", "model": cfg["model"]}
        logger.warning("Gemini call failed gracefully (%s, model=%s)", exc.__class__.__name__, cfg["model"])
        return {"ok": False, "text": None, "fallback_reason": "api_error", "model": cfg["model"]}


def extract_shopping_intent_with_gemini(
    message: str,
    recent_turns: List[Dict[str, str]],
    conversation_context: Dict[str, Any],
) -> Dict[str, Any]:
    """
    Uses Gemini (when enabled) to extract structured shopping parameters from natural language.
    Falls back cleanly when Gemini is disabled, unconfigured, rate-limited, or timed out.
    """
    system_prompt = (
        "You are an e-commerce query analyzer for ShopSathi AI (an Indian store selling "
        "Electronics accessories/audio/smartwatches/peripherals, Fashion apparel, Footwear, "
        "Home & Kitchen, Beauty & Personal Care, and Sports & Fitness). "
        "Return strict JSON with keys: intent (one of product_search, compare, recommendation, "
        "order_status, return_order, cancel_order, refund_status, faq_policy, greeting, clarify, out_of_scope), "
        "language (en, hi, or hinglish), category (null or one of Electronics, Fashion, Footwear, Home, "
        "Beauty & Personal Care, Sports & Fitness), max_price (number or null), min_price (number or null), "
        "keywords (string), comparison_ids (array of product IDs like PRD101 or names), "
        "follow_up_needed (boolean)."
    )
    safe_history = [
        {"role": t.get("role"), "content": str(t.get("content", ""))[:220]}
        for t in (recent_turns or [])[-4:]
    ]
    payload = {
        "message": message[:500],
        "recent_turns": safe_history,
        "active_context": {
            "category": conversation_context.get("category"),
            "max_price": conversation_context.get("max_price"),
            "last_product_ids": conversation_context.get("last_product_ids", [])[:4],
        },
    }
    result = _invoke_model(
        prompt=json.dumps(payload, ensure_ascii=False),
        system_instruction=system_prompt,
        response_mime_type="application/json",
        temperature=0.1,
        max_output_tokens=280,
    )
    if not result["ok"]:
        return {"used_gemini": False, "fallback_reason": result["fallback_reason"], "parsed": None}

    try:
        parsed = json.loads(result["text"])
        if not isinstance(parsed, dict):
            return {"used_gemini": False, "fallback_reason": "invalid_json", "parsed": None}
        return {"used_gemini": True, "fallback_reason": None, "parsed": parsed}
    except Exception:
        return {"used_gemini": False, "fallback_reason": "json_parse_error", "parsed": None}


def generate_grounded_reply_with_gemini(
    message: str,
    language: str,
    intent: str,
    grounded_facts: Dict[str, Any],
    recent_turns: List[Dict[str, str]],
) -> Dict[str, Any]:
    """
    Generates a concise conversational response grounded strictly in backend DB facts.
    Never receives raw PII, emails, phones, passwords, or API keys.
    """
    lang_guidance = {
        "hi": "Respond politely in natural Hindi (Devanagari script) using ₹ for Indian Rupees.",
        "hinglish": "Respond in warm, natural Indian Hinglish (Latin Hindi-English mix) using ₹ for Rupees.",
        "en": "Respond in clear, helpful Indian e-commerce English using ₹ for Rupees.",
    }.get(language, "Match the customer's language cleanly.")

    system_prompt = (
        "You are ShopSathi AI Shopping & Support Assistant. "
        f"{lang_guidance} "
        "CRITICAL GROUNDING RULES: "
        "1. ONLY mention products, product_ids, brands, prices, MRP, ratings, stock counts, and order/refund details "
        "that appear verbatim inside grounded_facts. "
        "2. NEVER invent products, specs, prices, discounts, ratings, or order statuses. "
        "3. If requested category (such as laptops or smartphones) is absent from matched_products or inventory, "
        "state honestly that it is not currently in the catalog and highlight any matching accessories if provided. "
        "4. Keep replies concise, actionable (2-5 short sentences or crisp bullets), and cite Product IDs (e.g., PRD101)."
    )

    safe_history = [
        {"role": t.get("role"), "content": str(t.get("content", ""))[:220]}
        for t in (recent_turns or [])[-6:]
    ]
    prompt_obj = {
        "customer_message": message[:500],
        "detected_intent": intent,
        "recent_conversation": safe_history,
        "grounded_facts": grounded_facts,
    }
    result = _invoke_model(
        prompt=json.dumps(prompt_obj, ensure_ascii=False),
        system_instruction=system_prompt,
        temperature=0.3,
        max_output_tokens=550,
    )
    return {
        "used_gemini": result["ok"],
        "text": result["text"],
        "fallback_reason": result["fallback_reason"],
        "model": result["model"],
    }
