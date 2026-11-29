# GrowthRouter for Claude Code

Find people on Reddit, X, Hacker News, YouTube, forums and Google who are asking right now for what you built, and draft a reply in your voice. **You send it.** GrowthRouter never posts or sends anything for you.

## Install (1 minute)

In Claude Code:

```
/plugin marketplace add thoufeekx/growthrouter-plugin
/plugin install growthrouter@growthrouter
```

Or from a terminal:

```bash
claude plugin marketplace add thoufeekx/growthrouter-plugin
claude plugin install growthrouter@growthrouter
```

## Sign in

```
/growthrouter:login
```

Your browser opens. Sign in (new accounts are created on the spot; if you use email and password, sign in at app.growthrouter.dev first, then reload the page), check the code matches, click **Connect**. Then run `/mcp`, pick `plugin:growthrouter:growthrouter` and choose **Reconnect** (or restart Claude Code). No key to copy.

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

- An MCP connection to `https://app.growthrouter.dev/mcp` with GrowthRouter's tools: `add_product`, `find_leads`, `draft_outreach`, `research_audience`, `plan_budget`, `write_drafts`, `preflight_post`, `get_receipts`, `create_tracked_link`, `which_post_worked`, `list_sites` and more.
- Skills: `/growthrouter:login` (also `status` and `logout`), `/growthrouter:find-leads`, `/growthrouter:draft-replies`.
- `scripts/auth.mjs`: the browser sign-in (Node 18+, no dependencies). It saves your key in `~/.config/growthrouter/credentials.json` (readable only by you), the same file `npx growthrouter init` uses, and hands it to the MCP connection as an `Authorization` header. The key never goes in a URL or a chat.

**Already have an API key?** Set `GROWTHROUTER_API_KEY` in your environment before starting Claude Code; it wins over the saved sign-in. Revoke keys any time under [API keys](https://app.growthrouter.dev/#/keys).

## Two versions in this repo

- The root plugin (what the commands above install) signs you in through the browser with a small Node script.
- `directory/growthrouter` is the version for Anthropic's plugin directory: no scripts; Claude Code asks for your API key at install and keeps it in your system's secure store.

## Help

- App: https://app.growthrouter.dev
- Docs: https://growthrouter.dev/docs/
- Privacy: https://growthrouter.dev/privacy
- Issues: https://github.com/thoufeekx/growthrouter-plugin/issues

MIT licensed.
