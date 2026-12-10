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


def reset_rate_limits() -> None:
    """Test helper to clear accumulated in-memory rate-limit counters."""
    with _lock:
        _request_windows.clear()


def enforce_ai_rate_limit(
    request: Request,
    current_customer: Customer = Depends(get_current_customer),
) -> None:
    """
    Lightweight sliding-window rate limiter (60s window) protecting AI endpoints against abuse.
    Keyed by authenticated customer_id when logged in, otherwise by client host IP.
    """
    limit = get_ai_rate_limit_per_minute()
    client_ip = request.client.host if request.client else "unknown"
    bucket_key = f"cust:{current_customer.customer_id}" if current_customer else f"ip:{client_ip}"

    now = time.monotonic()
    cutoff = now - 60.0

    with _lock:
        q = _request_windows[bucket_key]
        while q and q[0] < cutoff:
            q.popleft()
        if len(q) >= limit:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Too many AI requests. Limit is {limit} requests per minute. Please wait briefly and try again.",
            )
        q.append(now)
