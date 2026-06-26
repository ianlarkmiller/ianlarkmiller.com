# ianlarkmiller.com

Personal site for Ian Miller — writing on AI search, GEO, and SEO. Built with
[Astro](https://astro.build), hosted free on GitHub Pages, deployed on every push
to `main` via GitHub Actions.

## Why this stack

- **Own the canonical URL.** The article lives on a domain Ian controls, so it can
  earn AI-engine citations as a credential and never needs a risky platform migration.
- **Technically clean by default.** Semantic HTML, fast (no client JS, system fonts),
  mobile-friendly, sitemap + robots, canonical tags, and JSON-LD structured data.
- **Near-zero maintenance.** Static output; the only upkeep is occasional `npm` bumps.

## Add or edit an article

1. Drop a markdown file in `src/pages/articles/`, e.g. `my-post.md`.
2. Give it frontmatter:

   ```yaml
   ---
   layout: ../../layouts/ArticleLayout.astro
   title: "My Post Title"
   description: "One-sentence summary for search + social."
   pubDate: 2026-07-01
   # optional:
   updatedDate: 2026-07-05
   repoUrl: "https://github.com/USER/repo"   # shows a "tool is open source" line
   ---
   ```

3. Write markdown below. Tables, code blocks (syntax-highlighted), blockquotes, and
   links all render. The homepage list and the sitemap pick it up automatically.

## Local development

```bash
npm install      # once
npm run dev      # http://localhost:4321  — live preview
npm run build    # production build into ./dist
npm run preview  # serve the built site locally
```

## Deploy

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes
to GitHub Pages. The custom domain is set by `public/CNAME`.

## Configuration to know

- `astro.config.mjs` → `SITE` — the canonical base URL (must match the real domain).
- `public/CNAME` — the custom domain GitHub Pages serves.
- `public/robots.txt` — open to all crawlers, including AI bots, by design.
- `src/layouts/BaseLayout.astro` — the `REPLACE_LINKEDIN` link needs your handle.
