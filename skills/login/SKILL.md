---
name: login
description: Sign in to GrowthRouter through the browser so its tools work in Claude Code. Use when the user says "log in to GrowthRouter", "connect GrowthRouter", "sign in", or when a GrowthRouter tool answers 401 / not signed in. Also "status" (who is signed in) and "logout".
argument-hint: "[status | logout]"
allowed-tools: Bash(node:*)
---

# Sign in to GrowthRouter

The sign-in script is `${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs` (Node 18+, no install). It never prints the key; never print, echo or `cat` the credentials file yourself.

If the argument is `status`: run `node "${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs" status` and report the line in plain words. Stop.

If the argument is `logout`: run `node "${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs" logout`, report it, and tell the user to run `/mcp` and reconnect `plugin:growthrouter:growthrouter` (or restart Claude Code). Stop.

Otherwise, sign in:

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs" status`. If it says `SIGNED_IN`, tell the user they are already signed in and skip to step 5.
2. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs" start`. It opens the browser. Show the user the code and the link it printed, and say: "Sign in on that page (signing in creates your account if you are new; if you use email and password, sign in at https://app.growthrouter.dev first, then reload the page), check the code matches, and click Connect."
3. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/auth.mjs" wait` (it waits up to about 100 seconds). If it prints `WAITING`, run it again; stop after 5 tries and ask the user to finish in the browser, then run `/growthrouter:login` again. If it prints `ERROR`, tell the user what it says.
4. When it prints `SIGNED_IN`, the key is saved on this computer in `~/.config/growthrouter/credentials.json` (the same place `npx growthrouter init` uses).
5. Tell the user, in one line: "Signed in. Run `/mcp`, pick `plugin:growthrouter:growthrouter` and choose Reconnect (or restart Claude Code), then try `/growthrouter:find-leads https://your-product.com`."

Notes:
- The key shows up as "cli: Claude Code plugin" under API keys in the app (https://app.growthrouter.dev/#/keys) and can be revoked there.
- If the user prefers to paste a key instead, they can set the environment variable `GROWTHROUTER_API_KEY` before starting Claude Code; it wins over the saved sign-in.
