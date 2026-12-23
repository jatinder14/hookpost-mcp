# n8n templates for Hookpost

Three workflows to import into n8n. They use n8n's built-in nodes, so they work on n8n Cloud and on your own n8n, with nothing to install.

| File | What it does |
|---|---|
| [`n8n-hookpost-spreadsheet-to-posts.json`](n8n-hookpost-spreadsheet-to-posts.json) | Every hour, schedules the rows you marked `ready` in a Google Sheet and writes `scheduled` back, or the reason if a row has a mistake |
| [`n8n-hookpost-blog-rss-to-posts.json`](n8n-hookpost-blog-rss-to-posts.json) | Writes a post for each channel you name when your blog publishes an article, and saves it as a draft in the next free slot |
| [`n8n-hookpost-weekly-plan.json`](n8n-hookpost-weekly-plan.json) | Every Sunday, puts a starter draft on each day of the coming week that is still empty |

## How to use one

1. In n8n, create a workflow, open the menu at the top right, choose **Import from file** and pick the file.
2. In Hookpost, open **Settings → Developers** and copy your API key. It comes with the Hookpost plan.
3. Open a Hookpost node and create a **Header Auth** credential: name `Authorization`, value your key on its own, without the word Bearer. Choose the same credential in the other Hookpost nodes.
4. Fill in what the note in the workflow asks for, press **Execute workflow** and look at your Hookpost calendar.

They are for text posts. Links are left out on X, because the Hookpost plan does not include links there.

More: https://hookpost.hookstep.in/integrations/n8n#templates
