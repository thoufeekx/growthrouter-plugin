---
name: draft-replies
description: Draft helpful-first replies, in the founder's voice, for the people GrowthRouter found. Use for "draft replies for my leads", "what should I say to them", "write the reply", after /growthrouter:find-leads.
argument-hint: "[lead ids, or empty for the strongest leads]"
---

# Draft replies for your leads

Uses the GrowthRouter MCP tools (server `plugin:growthrouter:growthrouter`).

1. Work out which leads to draft for: the `lead_id`s in `$ARGUMENTS`, or the ones the user picked, or (if none) the strongest leads (fit 4-5) from the latest `find_leads` result in this conversation. If there is no lead list yet, run the `/growthrouter:find-leads` steps first.
2. For each lead, call `draft_outreach` with its `lead_id`.
3. Show each draft ready to copy: where it goes (the thread link), the reply text, the tracked link inside it, and the pre-flight check. Always call the pre-flight a **prediction**, not a result. Show the short email only if the tool wrote one (it does that only when the person published an address).
4. Offer to tweak a draft so it sounds more like the user (shorter, less salesy, their own words). Keep it helpful first, with one soft mention of the product.
5. End with: "Send the ones you like from your own account. The tracked link shows which reply brought visitors and signups (ask me for receipts later)."

Rules:
- Drafts only. GrowthRouter never posts or sends, and you must not post, reply, email or DM anyone either, even if asked to "just send it": tell the user to send it themselves.
- Drafts are free; the credit was charged when the strong match was found.
- If a tool answers 401 or "not signed in", tell the user to run `/growthrouter:connect`.
- For receipts later, call `get_receipts` with the `product_id`: report real visitors and confirmed signups exactly as returned.
