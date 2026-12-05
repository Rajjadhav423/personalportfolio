# Rajesh Jadhav: portfolio, writing & research

Next.js 16 (App Router), fully static. No client-side animation or UI libraries; styles are plain CSS in `src/app/globals.css`.

```bash
npm install
npm run dev      # http://localhost:3000 (drafts are visible here)
npm run build    # production build (drafts are hidden)
```

## Writing a blog post

1. Copy `src/content/blog/_template.mdx` to `src/content/blog/<url-slug>.mdx`.
2. Fill in the frontmatter (`title`, `publishedAt`, `summary`, `tags`). Leave `draft: true` while writing.
3. Write in Markdown. Use `##` / `###` for sections. Fenced code blocks are syntax-highlighted at build time; add a filename with ` ```java title="Main.java" `.
4. Put images in `public/images/blog/` and reference them as `![alt](/images/blog/file.png)`.
5. Remove `draft: true` to publish.

## Adding a series chapter

Series live in `src/content/series/<series>/<module>/`. Each folder has a `_meta.json` (title, description, order). Chapters are `.mdx` files with `title`, `order` and `summary` in the frontmatter.

## Publishing a research paper

1. Copy `src/content/research/_template.mdx` to `src/content/research/<slug>.mdx`.
2. Set `status`: `in-progress`, `under-review`, `preprint`, `accepted` or `published`.
3. Put the PDF in `public/papers/` and set `pdf: "/papers/<file>.pdf"`; add `doi`, `arxiv` or `code` when available.
4. The page includes Google Scholar `citation_*` meta tags automatically.

Files starting with `_` are never published.

## Profile data

Experience, projects, skills and education come from `src/data/portfolio.ts`.

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your deployed URL; used for the sitemap, RSS feed and link previews |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Contact form |

RSS feed: `/feed.xml` · Sitemap: `/sitemap.xml`
