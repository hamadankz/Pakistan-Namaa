# The Pakistan Naama

Website for The Pakistan Naama, POL 268 Group 1. Node.js backend, JSON content, a Newsroom editor.

## Files

| Path                        | What it is                                                     |
|------------------------------|------------------------------------------------------------------|
| `public/index.html`           | Issue 01: Fall Edition                                           |
| `public/issue-02.html`        | Issue 02: a research feature on coffee shop culture              |
| `public/admin.html`           | The Newsroom: log in, pick an issue, write and publish           |
| `public/content.json`         | Issue 01's articles, team, playlist and puzzles                  |
| `public/content-2.json`       | Issue 02's content                                                |
| `public/images/`               | Photos and logo                                                  |
| `api/content.js`               | The backend: reads/saves content for whichever issue is asked for |
| `server.js`                     | Runs the site and backend on your computer                        |

## Run it

```
npm run dev
```

- Issue 01: http://localhost:3000
- Issue 02: http://localhost:3000/issue-02.html
- Newsroom: http://localhost:3000/admin — password `naama-local`

Edit in the Newsroom, click **Save & publish**. On your computer this writes straight to the matching `content.json`/`content-2.json`.

## Deploy to Vercel

1. Push this folder to GitHub, then import it at vercel.com -> Add New -> Project.
2. In Settings -> Environment Variables, add `ADMIN_PASSWORD`.
3. To let editors save on the live site too, connect the free **Upstash Redis** database from Vercel's Storage/Marketplace page, then redeploy.

Without the database, the live Newsroom can still log in and preview; saving shows a message to edit locally and push instead.
