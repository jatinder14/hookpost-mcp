# Hookpost

The `hookpost` MCP server connects to the user's Hookpost workspace (https://hookpost.hookstep.in), a social media scheduler.

- Call `list_channels` first to get the user's connected channels and their ids.
- Before creating a post for a network, call `get_platform_post_rules` for that network to read its character limit, media rules and required settings.
- Save posts as drafts unless the user clearly asks to schedule or publish. Scheduled and published posts go out to real social accounts.
- `list_posts` lists posts between two dates; use it to find gaps in the calendar.
- `delete_post` deletes a post only after the user has confirmed; a published post stays live on its network. No tool changes the text or date of an existing post: the user does that in the Hookpost app.
- For a whole week of posts from the user's notes: pick at most one concrete idea a day, write each network its own text, never invent a fact, show the list, and save drafts only after a yes. No links in X posts.
