import hashlib
import hmac
import json
import uuid

from app.core.rate_limit import reset_rate_limits
from app.models import WhatsAppNotificationLog
from app.services import gemini_service
from app.services.kipps_service import httpx
from tests.conftest import TestingSessionLocal
from tests.test_phase2_ecommerce import _login_admin, _register_and_get_headers


def _sign_body(raw_bytes: bytes, secret: str) -> str:
    digest = hmac.new(secret.encode("utf-8"), raw_bytes, hashlib.sha256).hexdigest()
    return f"sha256={digest}"


def _post_signed_webhook(client, payload: dict, secret: str):
    raw = json.dumps(payload).encode("utf-8")
    sig = _sign_body(raw, secret)
    return client.post(
        "/whatsapp/webhook",
        content=raw,
        headers={"Content-Type": "application/json", "X-Kipps-Signature": sig},
    )


def test_webhook_signature_challenge_and_duplicate_idempotency(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("KIPPS_WEBHOOK_SECRET", "wa_webhook_secret_123")
    monkeypatch.setenv("WHATSAPP_VERIFY_TOKEN", "verify_tok_999")
    monkeypatch.setenv("KIPPS_WHATSAPP_ENABLED", "false")
    monkeypatch.setenv("GEMINI_API_KEY", "")

    # GET hub challenge valid vs invalid
    bad_hub = client.get("/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=CHAL1")
    assert bad_hub.status_code == 403
    ok_hub = client.get("/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=verify_tok_999&hub.challenge=CHAL1")
    assert ok_hub.status_code == 200
    assert ok_hub.text == "CHAL1"

    # Invalid / missing webhook signature rejected (401)
    bad_sig = client.post(
        "/whatsapp/webhook",
        content=json.dumps({"from_phone": "9876543210", "message": "Hello"}).encode("utf-8"),
        headers={"Content-Type": "application/json", "X-Kipps-Signature": "sha256=deadbeef"},
    )
    assert bad_sig.status_code == 401

    # Valid signed webhook accepted
    msg_id = f"MSG-{uuid.uuid4().hex[:8]}"
    res1 = _post_signed_webhook(
        client,
        {"message_id": msg_id, "from_phone": "9999000011", "message": "Hello"},
        "wa_webhook_secret_123",
    )
    assert res1.status_code == 200, res1.text
    d1 = res1.json()
    assert d1["accepted"] is True
    assert d1["duplicate"] is False
    assert d1["delivery_status"] == "mocked_not_configured"

    # Duplicate webhook event replay ignored cleanly
    res2 = _post_signed_webhook(
        client,
        {"message_id": msg_id, "from_phone": "9999000011", "message": "Hello"},
        "wa_webhook_secret_123",
    )
    assert res2.status_code == 200
    assert res2.json()["duplicate"] is True


def test_whatsapp_customer_verification_ownership_cancel_return_refund_escalation(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("KIPPS_WEBHOOK_SECRET", "wa_sec_verify")
    monkeypatch.setenv("KIPPS_WHATSAPP_ENABLED", "false")
    monkeypatch.setenv("GEMINI_API_KEY", "")

    # Register fresh user with known unique phone & place a COD order
    phone = f"91{uuid.uuid4().int % 100000000:08d}"
    reg = client.post(
        "/auth/register",
        json={
            "name": "WhatsApp Buyer",
            "email": f"wa_{uuid.uuid4().hex[:6]}@example.com",
            "phone": phone,
            "password": "WaUser@123",
        },
    )
    assert reg.status_code == 201
    token = reg.json()["access_token"]
    cid = reg.json()["customer"]["customer_id"]
    headers = {"Authorization": f"Bearer {token}"}

    co = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": {
                "full_name": "WhatsApp Buyer",
                "phone": phone,
                "address_line1": "11 Shastri Circle",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342001",
            },
        },
        headers=headers,
    )
    assert co.status_code == 201
    oid = co.json()["order_id"]

    # Unverified phone number MUST NOT reveal order details or cancel order
    unver = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"Track my order {oid}"},
        "wa_sec_verify",
    )
    assert unver.status_code == 200
    assert unver.json()["intent"] == "auth_required"
    assert "verification" in unver.json()["reply_text"].lower()

    unver_cancel = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"CONFIRM CANCEL {oid}"},
        "wa_sec_verify",
    )
    assert unver_cancel.status_code == 200
    assert unver_cancel.json()["intent"] == "auth_required"
    assert client.get(f"/orders/{oid}", headers=headers).json()["status"] == "Confirmed"

    # Unknown number cannot query ORD1001
    unknown = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": "7000000001", "message": "Track my order ORD1001"},
        "wa_sec_verify",
    )
    assert unknown.status_code == 200
    assert unknown.json()["intent"] == "auth_required"

    # Verify via authenticated profile endpoint (or VERIFY command)
    v_res = client.post("/whatsapp/verify-identity", headers=headers)
    assert v_res.status_code == 200
    assert v_res.json()["verified_identity"] is True

    # Cross-customer order ORD1002 MUST be blocked (ownership enforcement)
    cross = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": "Where is order ORD1002?"},
        "wa_sec_verify",
    )
    assert cross.status_code == 200
    assert cross.json()["intent"] == "ownership_blocked"
    assert "access denied" in cross.json()["reply_text"].lower()

    # Verified customer tracks own order cleanly
    own_trk = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"What is my order status {oid}?"},
        "wa_sec_verify",
    )
    assert own_trk.status_code == 200
    assert own_trk.json()["intent"] == "order_tracking"
    assert oid in own_trk.json()["reply_text"]

    # Return eligibility check (Confirmed order not delivered yet)
    ret_elig = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"Check my return eligibility {oid}"},
        "wa_sec_verify",
    )
    assert ret_elig.status_code == 200
    assert ret_elig.json()["intent"] == "return_eligibility"
    assert "only delivered" in ret_elig.json()["reply_text"].lower()

    # Refund status check
    ref_chk = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"What is my refund status {oid}?"},
        "wa_sec_verify",
    )
    assert ref_chk.status_code == 200
    assert ref_chk.json()["intent"] == "refund_status"

    # Step 1 cancel -> requires confirmation; order stays Confirmed
    cancel_step1 = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"Cancel my order {oid}"},
        "wa_sec_verify",
    )
    assert cancel_step1.status_code == 200
    assert cancel_step1.json()["intent"] == "cancel_eligibility"
    assert f"CONFIRM CANCEL {oid}" in cancel_step1.json()["reply_text"]
    assert client.get(f"/orders/{oid}", headers=headers).json()["status"] == "Confirmed"

    # Step 2 explicit confirm -> cancels order cleanly
    cancel_step2 = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"CONFIRM CANCEL {oid}"},
        "wa_sec_verify",
    )
    assert cancel_step2.status_code == 200
    assert cancel_step2.json()["intent"] == "confirm_cancel"
    assert client.get(f"/orders/{oid}", headers=headers).json()["status"] == "Cancelled"

    # Human support escalation creates Ticket
    esc = _post_signed_webhook(
        client,
        {"message_id": f"m-{uuid.uuid4().hex[:8]}", "from_phone": phone, "message": f"Connect me with customer support for {oid}"},
        "wa_sec_verify",
    )
    assert esc.status_code == 200
    assert esc.json()["intent"] == "human_escalation"
    assert esc.json()["escalated_ticket_id"] and esc.json()["escalated_ticket_id"].startswith("TKT")


def test_whatsapp_multilingual_gemini_fallback_and_rate_limit(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("KIPPS_WEBHOOK_SECRET", "wa_sec_ai")
    monkeypatch.setenv("WHATSAPP_RATE_LIMIT_PER_MINUTE", "4")
    monkeypatch.setenv("GEMINI_API_KEY", "")

    # Hinglish product search triggers deterministic grounded fallback cleanly
    r1 = _post_signed_webhook(
        client,
        {"message_id": f"ai-1-{uuid.uuid4().hex[:6]}", "from_phone": "9888777666", "message": "2000 ke andar achhe headphones dikhao"},
        "wa_sec_ai",
    )
    assert r1.status_code == 200, r1.text
    d1 = r1.json()
    assert d1["language"] == "hinglish"
    assert d1["used_gemini"] is False
    assert "PRD" in d1["reply_text"]

    # Hindi message handled
    r2 = _post_signed_webhook(
        client,
        {"message_id": f"ai-2-{uuid.uuid4().hex[:6]}", "from_phone": "9888777666", "message": "नमस्ते मुझे शूज़ चाहिए"},
        "wa_sec_ai",
    )
    assert r2.status_code == 200
    assert r2.json()["language"] == "hi"

    # Mocked Gemini client works cleanly through WhatsApp -> ai_assistant_service -> gemini_service
    monkeypatch.setenv("GEMINI_API_KEY", "mock_wa_gemini_key")
    monkeypatch.setenv("AI_ENABLED", "true")

    class _FakeResp:
        def __init__(self, text):
            self.text = text

    class _MockGenClient:
        def __init__(self, *args, **kwargs):
            self.models = self

        def generate_content(self, model, contents, config=None):
            if "json" in (getattr(config, "response_mime_type", "") or "").lower():
                return _FakeResp(json.dumps({
                    "intent": "product_search",
                    "language": "en",
                    "category": "Electronics",
                    "max_price": 2000,
                    "min_price": None,
                    "keywords": "headphones",
                    "comparison_ids": [],
                    "follow_up_needed": False,
                }))
            return _FakeResp("Mocked Gemini recommends SoundPulse Pods Z2 (PRD113) at ₹1,499!")

    monkeypatch.setattr(gemini_service.genai, "Client", _MockGenClient)

    r3 = _post_signed_webhook(
        client,
        {"message_id": f"ai-3-{uuid.uuid4().hex[:6]}", "from_phone": "9888777666", "message": "Find headphones under ₹2000"},
        "wa_sec_ai",
    )
    assert r3.status_code == 200
    assert r3.json()["used_gemini"] is True

    r4 = _post_signed_webhook(
        client,
        {"message_id": f"ai-4-{uuid.uuid4().hex[:6]}", "from_phone": "9888777666", "message": "Compare PRD101 vs PRD113"},
        "wa_sec_ai",
    )
    assert r4.status_code == 200

    # 5th request in <60s hits WHATSAPP_RATE_LIMIT_PER_MINUTE=4 -> 429
    r5 = _post_signed_webhook(
        client,
        {"message_id": f"ai-5-{uuid.uuid4().hex[:6]}", "from_phone": "9888777666", "message": "Hello"},
        "wa_sec_ai",
    )
    assert r5.status_code == 429


def test_whatsapp_opt_out_duplicate_notifications_retry_and_admin_auth(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("KIPPS_WEBHOOK_SECRET", "wa_sec_notif")
    monkeypatch.setenv("KIPPS_WHATSAPP_ENABLED", "false")

    cust_data, cust_headers = _register_and_get_headers(client, "wanotif")
    cust_phone = cust_data["customer"]["phone"]
    _, admin_headers = _login_admin(client)

    # Admin auth guard check
    assert client.get("/whatsapp/admin/overview", headers=cust_headers).status_code == 403
    assert client.get("/whatsapp/admin/overview", headers=admin_headers).status_code == 200

    # Place COD order -> automatic order_confirmed notification logged once
    co = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "items": [{"product_id": "PRD101", "quantity": 1}],
            "shipping_address": {
                "full_name": "Notif Buyer",
                "phone": cust_phone,
                "address_line1": "80 Station Road",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342001",
            },
        },
        headers=cust_headers,
    )
    assert co.status_code == 201
    oid = co.json()["order_id"]

    # Duplicate notification dispatch for same (order_confirmed, oid) must be deduplicated
    dup_notif = client.post(
        "/whatsapp/admin/notifications/dispatch",
        json={"order_id": oid, "event_type": "order_confirmed"},
        headers=admin_headers,
    )
    assert dup_notif.status_code == 200
    assert dup_notif.json()["duplicate"] is True

    # Demo payment simulation MUST NEVER generate any WhatsApp notification
    sim = client.post(
        "/payments/demo/simulate",
        json={"channel": "demo_upi", "outcome": "success", "amount": 4999},
        headers=cust_headers,
    )
    assert sim.status_code == 201
    with TestingSessionLocal() as db:
        assert db.query(WhatsAppNotificationLog).filter(WhatsAppNotificationLog.order_id == oid).count() == 1

    # Opt-out via STOP -> next state transition skipped cleanly
    stop_res = _post_signed_webhook(
        client,
        {"message_id": f"stop-{uuid.uuid4().hex[:6]}", "from_phone": cust_phone, "message": "STOP"},
        "wa_sec_notif",
    )
    assert stop_res.status_code == 200
    assert stop_res.json()["opted_in"] is False

    ship_res = client.patch(
        f"/admin/orders/{oid}/status",
        json={"status": "Shipped", "courier_name": "Delhivery", "tracking_number": "DL12345"},
        headers=admin_headers,
    )
    assert ship_res.status_code == 200

    with TestingSessionLocal() as db:
        ship_log = db.query(WhatsAppNotificationLog).filter(
            WhatsAppNotificationLog.order_id == oid,
            WhatsAppNotificationLog.event_type == "order_shipped",
        ).first()
        assert ship_log is not None
        assert ship_log.status == "skipped_no_opt_in"

    # Admin retry with mocked live Kipps httpx.post succeeds
    monkeypatch.setenv("KIPPS_WHATSAPP_ENABLED", "true")
    monkeypatch.setenv("KIPPS_OUTBOUND_URL", "https://example.invalid/kipps/whatsapp/send")
    monkeypatch.setenv("KIPPS_API_KEY", "mock_kipps_key")

    class _MockHttpResp:
        status_code = 200

        def json(self):
            return {"message_id": "KIPPS-LIVE-MOCK-1"}

    monkeypatch.setattr(httpx, "post", lambda *args, **kwargs: _MockHttpResp())

    ov = client.get("/whatsapp/admin/overview", headers=admin_headers).json()
    retryable = [m for m in ov["recent_messages"] if m["direction"] == "outbound" and m["delivery_status"] in ("failed", "mocked_not_configured")]
    assert len(retryable) > 0
    target_mid = retryable[0]["id"]

    # Non-admin blocked from retry
    assert client.post(f"/whatsapp/admin/messages/{target_mid}/retry", headers=cust_headers).status_code == 403

    retried = client.post(f"/whatsapp/admin/messages/{target_mid}/retry", headers=admin_headers)
    assert retried.status_code == 200
    assert retried.json()["retry_count"] >= 1
    assert retried.json()["delivery_status"] == "sent"
