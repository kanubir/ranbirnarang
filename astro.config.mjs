// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

// Pages left out of the sitemap: they exist, but nobody should land on them from a search.
// (The 404 page needs no entry here: the sitemap integration always leaves it out.)
const notInSitemap = ['/contact/thanks/'];

// https://astro.build/config
export default defineConfig({
  // The live address, read from src/config.ts. Astro uses it to build full URLs
  // (canonical links, social previews, and later the sitemap and RSS feed).
  site: SITE.url,

  // Generates dist/sitemap-index.xml + dist/sitemap-0.xml at build time, listing every page.
  // filter() gets each page's full URL; returning false leaves that page out.
  integrations: [
    sitemap({
      filter: (page) => !notInSitemap.includes(new URL(page).pathname),
    }),
  ],

  // Always ship scripts as separate files, never inlined into the HTML, so the
  // Content Security Policy (build plan Phase 9) can forbid inline scripts.
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
