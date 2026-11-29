---
name: connect
description: Connect GrowthRouter to Claude Code (set or change the API key). Use when the user says "connect GrowthRouter", "set up GrowthRouter", "log in to GrowthRouter", or when a GrowthRouter tool answers 401 / not signed in, or the GrowthRouter tools are missing.
---

# Connect GrowthRouter

GrowthRouter's tools need the user's API key. The key is kept in the system's secure store by Claude Code; never ask the user to paste it into the chat, and never print it.

Tell the user, in short plain steps:

1. Open https://app.growthrouter.dev and sign in (Google, or email and password; new accounts are created on the spot).
2. Open https://app.growthrouter.dev/#/keys, click **New key**, and copy the key (it starts with `gr_` and is shown once).
3. In Claude Code run `/plugin`, open **Installed**, pick **growthrouter**, choose **Configure**, and paste the key into "GrowthRouter API key". (Same as `/plugin configure growthrouter@<marketplace>`.)
4. Run `/reload-plugins` (or restart Claude Code), then try `/growthrouter:find-leads https://your-product.com`.

If they already set a key and tools still answer 401, the key was probably revoked: make a new one (step 2) and paste it again (step 3).
