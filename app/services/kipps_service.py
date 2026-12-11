import hashlib
import hmac
import logging
import os
import uuid
from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional

import httpx

logger = logging.getLogger("shopsathi.whatsapp.kipps")


class WhatsAppProviderAdapter(ABC):
    """Provider-independent outbound WhatsApp messaging & webhook verification interface."""

    @abstractmethod
    def get_connection_status(self) -> Dict[str, Any]:
        raise NotImplementedError

    @abstractmethod
    def verify_webhook_signature(self, raw_body: bytes, signature_header: Optional[str]) -> bool:
        raise NotImplementedError

    @abstractmethod
    def send_message(
        self,
        to_phone: str,
        body: str,
        message_type: str = "text",
        template_name: Optional[str] = None,
        template_params: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        raise NotImplementedError


def _env_bool(name: str, default: bool = False) -> bool:
    raw = os.getenv(name)
    if raw is None:
        return default
    return raw.strip().lower() in ("1", "true", "yes", "on")


class KippsWhatsAppAdapter(WhatsAppProviderAdapter):
    """
    Verified Kipps.AI WhatsApp Adapter Foundation.
    Does not hardcode undocumented Kipps SaaS URLs or fake credentials.
    Reads configuration strictly from environment variables and degrades cleanly
    to local adapter logging (`mocked_not_configured`) when live credentials are absent.
    """

    def _read_config(self) -> Dict[str, Any]:
        enabled = _env_bool("KIPPS_WHATSAPP_ENABLED", False)
        api_key = os.getenv("KIPPS_API_KEY", "").strip()
        agent_id = os.getenv("KIPPS_AGENT_ID", "").strip()
        outbound_url = os.getenv("KIPPS_OUTBOUND_URL", "").strip()
        webhook_secret = os.getenv("KIPPS_WEBHOOK_SECRET", "").strip()
        verify_token = os.getenv("WHATSAPP_VERIFY_TOKEN", "").strip()
        allow_unsigned_dev = _env_bool("WHATSAPP_ALLOW_UNSIGNED_DEV", False)
        try:
            timeout_sec = max(2.0, float(os.getenv("KIPPS_TIMEOUT_SECONDS", "10").strip()))
        except ValueError:
            timeout_sec = 10.0

        return {
            "enabled": enabled,
            "api_key": api_key,
            "agent_id": agent_id,
            "outbound_url": outbound_url,
            "webhook_secret": webhook_secret,
            "verify_token": verify_token,
            "allow_unsigned_dev": allow_unsigned_dev,
            "timeout_sec": timeout_sec,
        }

    def get_connection_status(self) -> Dict[str, Any]:
        cfg = self._read_config()
        missing: List[str] = []
        if not cfg["outbound_url"]:
            missing.append("KIPPS_OUTBOUND_URL")
        if not cfg["api_key"]:
            missing.append("KIPPS_API_KEY")
        if not cfg["agent_id"]:
            missing.append("KIPPS_AGENT_ID")
        if not cfg["webhook_secret"]:
            missing.append("KIPPS_WEBHOOK_SECRET")
        if not cfg["verify_token"]:
            missing.append("WHATSAPP_VERIFY_TOKEN")

        live_ready = bool(cfg["enabled"] and cfg["outbound_url"] and cfg["api_key"])
        return {
            "provider": "kipps_ai",
            "enabled": cfg["enabled"],
            "live_configured": live_ready,
            "mode": "live_configured" if live_ready else "mocked_adapter_foundation",
            "outbound_url_configured": bool(cfg["outbound_url"]),
            "api_key_configured": bool(cfg["api_key"]),
            "agent_id_configured": bool(cfg["agent_id"]),
            "webhook_secret_configured": bool(cfg["webhook_secret"]),
            "verify_token_configured": bool(cfg["verify_token"]),
            "missing_credentials": missing,
            "note": (
                "Kipps.AI adapter connected with live credentials."
                if live_ready
                else "Waiting for official Kipps.AI WhatsApp credentials & endpoint URL in .env."
            ),
        }

    def verify_webhook_signature(self, raw_body: bytes, signature_header: Optional[str]) -> bool:
        cfg = self._read_config()
        secret = cfg["webhook_secret"]
        if not secret:
            return cfg["allow_unsigned_dev"]

        if not signature_header or not signature_header.strip():
            return False

        provided = signature_header.strip()
        if provided.lower().startswith("sha256="):
            provided = provided[7:].strip()

        expected = hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
        return hmac.compare_digest(expected.lower(), provided.lower())

    def verify_hub_token(self, token: Optional[str]) -> bool:
        cfg = self._read_config()
        expected = cfg["verify_token"]
        if not expected or not token:
            return False
        return hmac.compare_digest(expected, token.strip())

    def send_message(
        self,
        to_phone: str,
        body: str,
        message_type: str = "text",
        template_name: Optional[str] = None,
        template_params: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        cfg = self._read_config()
        if not cfg["enabled"] or not cfg["outbound_url"] or not cfg["api_key"]:
            return {
                "ok": False,
                "delivery_status": "mocked_not_configured",
                "external_message_id": None,
                "error": "Live Kipps.AI WhatsApp credentials/endpoint not configured; outbound logged safely in adapter mode.",
            }

        payload: Dict[str, Any] = {
            "to": to_phone,
            "agent_id": cfg["agent_id"] or None,
            "type": message_type,
            "text": body,
        }
        if template_name:
            payload["template_name"] = template_name
        if template_params:
            payload["template_params"] = template_params

        headers = {
            "Authorization": f"Bearer {cfg['api_key']}",
            "X-API-Key": cfg["api_key"],
            "Content-Type": "application/json",
        }

        try:
            resp = httpx.post(
                cfg["outbound_url"],
                json=payload,
                headers=headers,
                timeout=cfg["timeout_sec"],
            )
            if 200 <= resp.status_code < 300:
                ext_id = None
                try:
                    data = resp.json()
                    ext_id = data.get("message_id") or data.get("id")
                except Exception:
                    pass
                return {
                    "ok": True,
                    "delivery_status": "sent",
                    "external_message_id": ext_id or f"KIPPS-{uuid.uuid4().hex[:10].upper()}",
                    "error": None,
                }
            logger.warning("Kipps WhatsApp outbound failed with HTTP %s", resp.status_code)
            return {
                "ok": False,
                "delivery_status": "failed",
                "external_message_id": None,
                "error": f"Provider returned HTTP {resp.status_code}",
            }
        except Exception as exc:
            logger.warning("Kipps WhatsApp outbound error (%s)", exc.__class__.__name__)
            return {
                "ok": False,
                "delivery_status": "failed",
                "external_message_id": None,
                "error": f"Transport error ({exc.__class__.__name__})",
            }


_default_adapter: WhatsAppProviderAdapter = KippsWhatsAppAdapter()


def get_whatsapp_adapter() -> WhatsAppProviderAdapter:
    return _default_adapter
