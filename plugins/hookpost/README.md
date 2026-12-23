# Hookpost for Claude Code

**Hookpost by Hookstep** is a hosted social media scheduler. This plugin connects Claude Code to Hookpost's hosted MCP server, so Claude can list the channels you connected in Hookpost, read each network's character limits and media rules, and save posts to your Hookpost calendar as drafts, scheduled posts, or posts that go out now. (Hookpost is not related to the Shopify Flow app called HookPost.)

## Install

```
/plugin marketplace add jatinder14/hookpost-mcp
/plugin install hookpost@hookpost
```

Restart Claude Code, type `/mcp`, choose **hookpost** and **Authenticate**. Your browser opens Hookpost: sign in, or create your account, and press **Authorize**. There is no API key to copy.

A new workspace gets 3 free posts, no card needed, and drafts count. After that you need the Hookpost plan. Prices: https://hookpost.hookstep.in/pricing.

## What the plugin contains

- `.mcp.json`: one remote MCP server, `https://hookpost.hookstep.in/mcp-oauth-claude`, over Streamable HTTP, with an OAuth sign-in. Claude Code keeps the sign-in. Nothing runs on your machine.
- `skills/hookpost/SKILL.md`: instructions for Claude: list channels first, check each network's rules, save drafts unless you ask to schedule or publish, and confirm before anything goes out.
- `skills/week-of-posts/SKILL.md`: turns your notes into one week of drafts, one a day for each network you choose. Ask "make a week of posts from notes.md", or type `/hookpost:week-of-posts`.

## What it sends, and where

The plugin talks only to `hookpost.hookstep.in`. When Claude calls a Hookpost tool, the tool's arguments (post text, channel ids, dates, media URLs) are sent to Hookpost with your sign-in. Hookpost publishes posts to the social networks you connected in Hookpost. Network tokens stay on Hookpost's servers; Claude sees channel names and ids, never credentials.

`delete_post` deletes a post after you confirm. No tool edits the text or date of an existing post: do that in the Hookpost app.

Do you run Claude Code in scripts or CI, where nobody can sign in? Add the server with your API key instead (it comes with the Hookpost plan): https://hookpost.hookstep.in/mcp#claude-code.

## Example prompts

- "Make a week of posts from notes.md for LinkedIn and Threads."
- "List my Hookpost channels. Write a launch post for LinkedIn and a shorter one for Threads, check both against the network limits, and save them as drafts for tomorrow 9:00."
- "List my Hookpost posts for the next 14 days and tell me which days have nothing scheduled on LinkedIn."

## Privacy policy

Hookpost's privacy policy covers what data is collected, how it is used and stored, third-party sharing and retention: https://hookpost.hookstep.in/privacy. Terms: https://hookpost.hookstep.in/terms.

## Support

Email support@hookstep.in or use https://hookpost.hookstep.in/contact. Setup for other AI assistants: https://hookpost.hookstep.in/mcp.

## Licence

MIT. Copyright (c) 2026 Hookstep. See [LICENSE](LICENSE).
