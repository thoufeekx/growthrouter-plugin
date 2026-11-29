# GrowthRouter for Claude Code

Find people on Reddit, X, Hacker News, YouTube, forums and Google who are asking right now for what you built, and draft a reply in your voice. **You send it.** GrowthRouter never posts or sends anything for you.

## Set up (1 minute)

1. Install the plugin. Claude Code asks for your **GrowthRouter API key**.
2. Get the key: sign in at https://app.growthrouter.dev (new accounts are created on the spot), open [API keys](https://app.growthrouter.dev/#/keys), click **New key**, copy it (starts with `gr_`). Paste it into the prompt. Claude Code keeps it in your system's secure store.
3. Lost the prompt or need to change the key? Run `/growthrouter:connect` for the steps.

## Use it

```
/growthrouter:find-leads https://your-product.com
/growthrouter:draft-replies
```

- `find-leads` reads your site, then finds people who posted the problem your product solves in the last 14 days, each with the link, a fit score from 1 to 5, and how to reach them.
- `draft-replies` writes a helpful-first reply for each lead, with a tracked link and a pre-flight check (a prediction, not a result). You copy it and send it from your own account.
- Or just ask Claude: "find people who want my product", "draft replies for my leads", "show my receipts".

Results depend on who is asking right now, so the number of people found varies from day to day.

## Cost

Pay only for what you use. A strong match (fit 4 or 5) costs 2 credits with its reply drafted. Maybes, drafts and searches that find nobody are free. See [pricing](https://growthrouter.dev/pricing).

## What's inside

- A connection to GrowthRouter's hosted MCP server, `https://app.growthrouter.dev/mcp`, using your key as an `Authorization` header: `add_product`, `find_leads`, `draft_outreach`, `research_audience`, `plan_budget`, `write_drafts`, `preflight_post`, `get_receipts`, `create_tracked_link` and more.
- Skills: `/growthrouter:find-leads`, `/growthrouter:draft-replies`, `/growthrouter:connect`.
- No scripts, nothing runs on your computer.

## Help

- App: https://app.growthrouter.dev
- Docs: https://growthrouter.dev/docs/
- Privacy: https://growthrouter.dev/privacy
- Issues: https://github.com/thoufeekx/growthrouter-plugin/issues

MIT licensed.
