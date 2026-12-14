// @ts-check
import { defineConfig } from 'astro/config';
import remarkChecklist from './src/lib/remark-checklist.mjs';
import remarkPullQuote from './src/lib/remark-pull-quote.mjs';
import sitemap from '@astrojs/sitemap';

// TODO before launch: set SITE_URL to Olivia's own domain (PRD: a domain in her name).
const site = process.env.SITE_URL || 'https://included-blog.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { remarkPlugins: [remarkChecklist, remarkPullQuote] },
  build: { inlineStylesheets: 'always' },
  prefetch: false,
});
