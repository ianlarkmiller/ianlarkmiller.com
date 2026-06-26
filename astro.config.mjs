// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: `site` is the canonical base URL. It drives canonical tags,
// the sitemap, and absolute URLs in structured data. Set it to your real
// domain before the first deploy. (Placeholder until the domain is bought.)
const SITE = 'https://ianlarkmiller.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  markdown: {
    // GitHub-flavored markdown (tables, etc.) is on by default.
    // Shiki gives clean, accessible, build-time code highlighting — no client JS.
    shikiConfig: {
      theme: 'github-light',
      wrap: false,
    },
  },
});
