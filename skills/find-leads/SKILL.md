---
name: find-leads
description: Find people who are asking right now for what the user built, on Reddit, X, Hacker News, YouTube, forums and Google, with GrowthRouter. Use for "find people who want my product", "find my first users/buyers/customers", "who is asking for <product>", "find leads for <url>".
argument-hint: "<your product's URL>"
---

# Find people asking for your product

Uses the GrowthRouter MCP tools (server `plugin:growthrouter:growthrouter`).

1. Get the product's public URL from the argument (`$ARGUMENTS`). If there is none, look in the current project (package.json `homepage`, README, site config) and confirm it with the user in one short line; if nothing is found, ask for it.
2. Call `add_product` with the URL. It reads the site and returns a `product_id`. (Safe to run again for the same URL.)
3. Call `find_leads` with that `product_id`. It can take a minute.
4. Show the results as a short list, strongest first. For each lead: fit score (1-5), where they posted, a one-line summary of what they asked, the link, and the `lead_id`. Quote only what the tool returned; never invent a quote, a person or a link.
5. Say what it cost in plain words: a strong match (fit 4 or 5) costs 2 credits with its reply drafted; maybes and searches that find nobody are free.
6. If nobody was found, say so plainly: results depend on who is asking right now, so try again in a day or two. Never promise a number of leads.
7. Offer the next step: "Want me to draft replies? Run `/growthrouter:draft-replies` (or tell me which leads)."

Rules:
- GrowthRouter never posts, replies or sends anything for the user, and neither do you. The founder sends each reply from their own account.
- If a tool answers 401 or "not signed in", or the GrowthRouter tools are missing, tell the user to run `/growthrouter:login` first.
