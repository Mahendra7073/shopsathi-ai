import os
import threading
import time
from collections import defaultdict, deque
from typing import Deque, Dict

from fastapi import Depends, HTTPException, Request, status

from app.core.security import get_current_customer
from app.models import Customer


_lock = threading.Lock()
_request_windows: Dict[str, Deque[float]] = defaultdict(deque)


def get_ai_rate_limit_per_minute() -> int:
    raw = os.getenv("AI_RATE_LIMIT_PER_MINUTE", "30").strip()
    try:
        val = int(raw)
        return max(1, val)
    except ValueError:
        return 30


def get_whatsapp_rate_limit_per_minute() -> int:
    raw = os.getenv("WHATSAPP_RATE_LIMIT_PER_MINUTE", "30").strip()
    try:
        val = int(raw)
        return max(1, val)
    except ValueError:
        return 30


def reset_rate_limits() -> None:
    """Test helper to clear accumulated in-memory rate-limit counters."""
    with _lock:
        _request_windows.clear()


def _check_sliding_window(bucket_key: str, limit: int, detail: str) -> None:
    now = time.monotonic()
    cutoff = now - 60.0
    with _lock:
        q = _request_windows[bucket_key]
        while q and q[0] < cutoff:
            q.popleft()
        if len(q) >= limit:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=detail,
            )
        q.append(now)


def enforce_ai_rate_limit(
    request: Request,
    current_customer: Customer = Depends(get_current_customer),
) -> None:
    """Sliding-window rate limiter protecting AI endpoints."""
    limit = get_ai_rate_limit_per_minute()
    client_ip = request.client.host if request.client else "unknown"
    bucket_key = f"ai:cust:{current_customer.customer_id}" if current_customer else f"ai:ip:{client_ip}"
    _check_sliding_window(
        bucket_key,
        limit,
        f"Too many AI requests. Limit is {limit} requests per minute. Please wait briefly and try again.",
    )


def enforce_whatsapp_rate_limit(phone_key: str) -> None:
    """Sliding-window rate limiter protecting WhatsApp webhook endpoints per sender/IP."""
    limit = get_whatsapp_rate_limit_per_minute()
    _check_sliding_window(
        f"wa:{phone_key}",
        limit,
        f"WhatsApp rate limit exceeded ({limit}/min). Please wait before sending more messages.",
    )


def get_login_rate_limit_per_minute() -> int:
    raw = os.getenv("LOGIN_RATE_LIMIT_PER_MINUTE", "15").strip()
    try:
        val = int(raw)
        return max(1, val)
    except ValueError:
        return 15


def enforce_login_rate_limit(request: Request, identifier: str) -> None:
    """Sliding-window rate limiter protecting /auth/login against repeated brute-force guesses."""
    limit = get_login_rate_limit_per_minute()
    client_ip = request.client.host if request.client else "unknown"
    norm_ident = (identifier or "").strip().lower()[:64] or "anonymous"
    _check_sliding_window(
        f"login:{client_ip}:{norm_ident}",
        limit,
        f"Too many login attempts for this account. Please wait a minute before trying again (limit {limit}/min).",
    )
