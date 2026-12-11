# Multilingual Chat Agent (`English`, `Hindi`, `Hinglish`)

The ShopSathi Chat Drawer (`#ai-panel` inside `AiLauncher.js`) bridges natural conversational shopping with backend REST API tool execution and Gemini `gemini-3.5-flash-lite` assistance.

![Chat Assistant](../screenshots/latest/13-chat-assistant.png)

---

## Supported Query Modes

- **Natural-Language Discovery**: *"Suggest budget headphones"*, *"5000 ke andar achhe headphones dikhao"*, *"running shoes under ₹3,000"*.
- **Product Comparison**: *"Compare PRD101 and PRD113"* — returns real specs from SQLite (`"Not specified"` where absent).
- **Authenticated Order & Support Help**: *"Where is my order ORD1001?"*, *"Mera order kaha tak pahuncha?"*, *"Return ka status batao"* (enforces ownership `401`/`403`).
- **Session Controls**: **New Chat**, **Conversation History Switcher**, **Clear Conversation**, and **Retry** on transient errors.

![AI Product Recommendations](../screenshots/latest/24-ai-recommendations.png)

Every recommended product renders real catalog pricing, star ratings, stock availability, one-click **`+ Cart`**, and **`Compare`** triggers.
