# Algora Analytics demo site

A small Next.js site for a made-up data and analytics consultancy in Leeds. It exists to test the Ment Labs SEO Agent's
GitHub connection: the agent finds SEO problems on the live site and opens pull requests here with the fixes.

## Run it

```
npm install
npm run build
SITE_URL=https://your-demo-domain.example npm start   # serves on port 3100
```

`SITE_URL` is the public address; it is used in the sitemap, robots.txt and canonical metadata.

## How the SEO Agent edits it

- Each page's title and meta description are written out in full in that page's `page.tsx` (`src/app/...`).
  Blog posts keep theirs in the front matter of `content/blog/*.md`.
- Image alt text is in the `<img>` tags of each page.
- New blog posts arrive as markdown files in `content/blog`, saved with `draft: true` so they stay hidden until
  you change it to `false`.

When you connect the repository in Ment Labs (SEO > Settings > Website platform > GitHub), set the blog folder to
`content/blog`.

## Problems left in on purpose

| Page | Problem | Who can fix it |
| --- | --- | --- |
| `/` | Hero image has empty alt text | Agent (alt text) |
| `/services` | Weak title "Our Services Page" and a thin description "We offer services." | Agent |
| `/about` | No meta description at all; team image has empty alt text | Developer (description), agent (alt) |
| `/contact` | Title and description far too long; no H1 | Agent (title and description), developer (H1) |
| `/blog` | Title "Blog" is too short to replace safely | Developer |
| Two blog posts | Same meta description | Agent |
| `/blog/forecasting-without-a-data-team` | Title is one word; no description | Agent (title), developer (description) |

Merge a pull request, redeploy, and the agent sees the fix on the live page.
