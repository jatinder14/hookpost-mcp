---
name: week-of-posts
description: Turn the user's notes, a changelog, an article or a rough list into one week of social media drafts, one a day for each network they choose, and save them in their Hookpost calendar. Use when the user asks for "a week of posts", a content plan for next week, a month planned week by week, or gives notes and wants them turned into several posts.
---

# A week of posts

Notes in, a week of drafts out. Everything is saved as a draft in the user's Hookpost calendar (https://hookpost.hookstep.in). Nothing goes out until the user schedules it.

This skill needs the `hookpost` MCP server (the plugin, or the connector `https://hookpost.hookstep.in/mcp-oauth-claude`). If its tools are missing, still do steps 1 to 4 and give the week as text the user can copy, then say how to connect: https://hookpost.hookstep.in/claude

## 1. Ask only what you need

You need three things. Take what the user already said and ask for the rest in one message:

- **Notes.** What happened, what was made, what customers asked. A file, a link they pasted, or a few lines.
- **Channels.** Call `list_channels` and offer the connected ones. If none is connected, call `create_channel_connect_link` for the network they want and give them the link.
- **Time.** Which week, what hour, which timezone. If they don't say: the next seven days starting tomorrow, 9:00, in the timezone of the user.

## 2. Look at the week first

- Call `list_posts` for those days. Do not put a second post on a channel and day that already has one, unless the user asks.
- If the user's readers are in India, check the week against the free festival calendar: https://hookpost.hookstep.in/social-media-calendar-india (CSV: https://hookpost.hookstep.in/social-media-calendar-india-2026-27.csv). Suggest a festival post only if it fits the business. Never guess a festival date.

## 3. Choose what is worth a post

Go through the notes and pick at most one idea a day. A good idea is one concrete thing: a number, a mistake, a question a customer asked, something that changed, how a thing is done. Try to mix them over the week:

| Kind | Example of a start |
|---|---|
| What changed | "Until last week you had to do X by hand." |
| A question from a customer | "Somebody asked us yesterday whether..." |
| A mistake and what it taught | "We got this wrong for a month." |
| How to do one thing | "Three steps, two minutes." |
| Behind the work | "This is what the table looks like on a Tuesday." |

If the notes are enough for four posts, make four and say so. Do not fill the week with empty posts.

**Never invent** a number, a customer, a quote, a date or a result. If a post needs a fact that is not in the notes, ask for it, or leave the post out and list it under "missing".

## 4. Write for each network

Call `get_platform_post_rules` once for each network before you write for it. Then:

- Write each network its own text. Do not paste one text everywhere.
- The first line has to make sense alone, because most apps cut the text after it.
- Plain words, short sentences, the way the user writes in the notes. No hype.
- One hashtag or none, unless the user wants more.
- X: no links. They are not included in the Hookpost plan and the post is refused.
- Instagram, TikTok, YouTube and Pinterest need a picture or a video. If the user gave no public URL for one, say which posts still need media instead of leaving it out silently.

Show the week as a table: day, channel, time, text, and what is missing. Ask: "Shall I save these as drafts?"

## 5. Save after the yes

- Use `create_post` with `type: "draft"` for each post, on its day and hour, in UTC.
- Save one, look at the answer, then save the others. If Hookpost refuses a post, `output.errors` says why: mend that post and try it again. Do not send a post again that was already saved.
- A workspace without a plan has 3 free posts, and drafts count. Then tell the user before saving, and save the three they like best. After that the Hookpost plan is needed: https://hookpost.hookstep.in/pricing

## 6. Hand it over

Give a short list: day, channel, the preview link of each draft, and what is still missing. End with one line: the drafts are in the Hookpost calendar and wait there until the user schedules them.

Schedule them only when the user asks for it. Then repeat the texts, channels and times first and wait for a yes.
