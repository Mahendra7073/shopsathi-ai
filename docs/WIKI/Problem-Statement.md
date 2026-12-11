# Problem Statement

Academic and small-business e-commerce prototypes often fail engineering quality reviews due to five recurring weaknesses:

1. **Disconnected Shopping & Support Journeys**: Customers navigate separate screens to search items, track shipments, read return rules, check refunds, and submit tickets.
2. **Hallucinating AI Wrappers**: Passing raw user prompts to generative models without live database grounding leads to invented product IDs, fabricated discounts, inaccurate stock counts, or leaked customer records.
3. **Language Barriers**: Indian retail shoppers frequently mix English, Hindi (Devanagari), and transliterated Hinglish queries when browsing or asking about orders.
4. **Client-Trusted Commerce Bugs**: Computing prices in the browser, skipping conditional SQL inventory locking, or omitting idempotency keys enables overselling and duplicate order charges.
5. **Misleading Simulated Integrations**: Pretending simulated online payments succeed as real paid orders—or claiming offline/unconfigured external messaging APIs are live—compromises architectural honesty.

See how ShopSathi AI solves these issues in [Solution Architecture](Solution.md).
