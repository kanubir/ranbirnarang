// Serves /robots.txt: the first file search-engine crawlers read on a site.
// Built from `site` in astro.config.mjs, so the sitemap address follows SITE.url automatically
// (e.g. when the real domain replaces the workers.dev address at launch).
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap-index.xml', site);

  // "User-agent: *" = these rules apply to every crawler. "Allow: /" = the whole site may be crawled.
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
