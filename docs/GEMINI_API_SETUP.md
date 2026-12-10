# ShopSathi AI — Secure Gemini API Setup Guide

Follow this step-by-step guide to configure a **Google Gemini API key** safely on your local machine without risking accidental credential leaks.

---

## 1. Where to Generate a Gemini API Key

1. Open **Google AI Studio**: [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Sign in with your Google account.
3. Click **Create API key** (select an existing Google Cloud project or create a new one if prompted).
4. Copy the generated key immediately and store it safely.

> [!IMPORTANT]
> Never commit, screenshot, share, or paste your API key into `.env.example`, frontend JavaScript files, Markdown documentation, or Git commits. If a key was ever placed in a shared file, revoke/rotate it in Google AI Studio and generate a fresh key.

---

## 2. Where to Put the Key

Place your API key **exclusively** in the Git-ignored root environment file:

`C:\Users\ASUS\ShopSathi-AI-Minor-Project\.env`

Open `.env` and paste your key right after `GEMINI_API_KEY=` (with no quotes and no spaces around `=`):

```dotenv
GEMINI_API_KEY=your_new_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
AI_ENABLED=true
AI_TIMEOUT_SECONDS=12
AI_RATE_LIMIT_PER_MINUTE=30
```

### Configuration Variables Explained
- `GEMINI_API_KEY`: Your Google AI Studio key. Leave empty (`GEMINI_API_KEY=`) to run ShopSathi AI in deterministic DB-grounded fallback mode.
- `GEMINI_MODEL`: Official GenAI model ID used by `google-genai` (default: `gemini-3.5-flash-lite`).
- `AI_ENABLED`: Master backend switch (`true` or `false`).
- `AI_TIMEOUT_SECONDS`: Per-request Gemini timeout in seconds (`12` default; minimum enforced `2.0`).
- `AI_RATE_LIMIT_PER_MINUTE`: Sliding-window request limit per customer/IP on AI endpoints.

---

## 3. How to Save the `.env` File

- Ensure the filename is literally **`.env`** in the repository root (`C:\Users\ASUS\ShopSathi-AI-Minor-Project\.env`), not `.env.txt` and not `.env.example`.
- In VS Code or Notepad++, save with **UTF-8** encoding.
- Keep `.env` untracked — [.gitignore](file:///c:/Users/ASUS/ShopSathi-AI-Minor-Project/.gitignore) ignores `.env` and `.env.*` while keeping `.env.example` tracked with an empty placeholder.

---

## 4. How to Restart the Backend

Environment variables are loaded at backend startup (`load_dotenv()` in `app/core/security.py`). After saving `.env`:

1. Stop any running Uvicorn process (`Ctrl + C` in the terminal running the server).
2. Run from the **project root directory**:

```powershell
cd C:\Users\ASUS\ShopSathi-AI-Minor-Project
.\venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8000
```

> **Note:** Make sure the production frontend bundle is built (`Set-Location frontend; npm run build; Set-Location ..`) or run the Vite dev server alongside Uvicorn.

---

## 5. How to Verify `/ai/status`

Check backend AI readiness safely without exposing any credentials:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/ai/status"
```

Expected response when `GEMINI_API_KEY` is configured and `AI_ENABLED=true`:

```json
{
  "ai_enabled": true,
  "gemini_configured": true,
  "model": "gemini-3.5-flash-lite",
  "sdk": "google-genai"
}
```

If `GEMINI_API_KEY=` is empty, `/ai/status` returns `"gemini_configured": false` and ShopSathi AI automatically uses its DB-grounded deterministic fallback engine without crashing. Never expose the key itself in `/ai/status`, logs, or frontend code.

---

## 6. Common Configuration Errors

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| `/ai/status` shows `"gemini_configured": false` after editing `.env` | Saved in `.env.example` instead of `.env`, or saved as `.env.txt`, or server wasn't restarted | Verify filename is `.env` in project root, confirm `GEMINI_API_KEY=` has your key, and restart `uvicorn` from the project root. |
| `"gemini_configured": false` despite `.env` existing | `AI_ENABLED=false` or whitespace/placeholder left in `GEMINI_API_KEY` | Set `AI_ENABLED=true` and replace placeholder text with your actual key without extra quotes. |
| `fallback_reason: "api_error"` or authentication failure in chat metadata | Invalid, expired, revoked, or restricted API key | Generate a fresh key in Google AI Studio, update `.env`, and restart Uvicorn. |
| `fallback_reason: "rate_limit"` or `"timeout"` | Gemini API free-tier quota exceeded or network timeout | Wait briefly or increase `AI_TIMEOUT_SECONDS`; ShopSathi AI stays operational via deterministic fallback. |
| Key accidentally pasted into `.env.example` | Edited template file instead of `.env` | Clear `GEMINI_API_KEY=` in `.env.example`, rotate/revoke the exposed key in Google AI Studio, and put the new key only in `.env`. |
