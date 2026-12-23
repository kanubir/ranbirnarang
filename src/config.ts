// Site-wide settings: the single source of truth for values used on many pages.
// Pages and components import from here, so changing a value here updates it everywhere.

export const SITE = {
  name: 'Ranbir Singh Narang',
  title: 'Ranbir Singh Narang', // shown in the browser tab
  role: 'Technical Lead',
  // The home page's meta description; link previews (LinkedIn, Slack) show it under the title.
  description:
    'Ranbir Singh Narang, technical lead in Toronto with 13 years in backend systems, now learning AI engineering by building. Creator of Upskill to AI.',
  // The live address: canonical URLs, the sitemap, robots.txt and the share image all use it.
  url: 'https://ranbirnarang.com',
  locale: 'en-CA',
} as const;

// Upskill to AI: the free learning path I'm creating. Its own constant (not in SOCIALS), because
// SOCIALS also feeds the About page's structured data as profiles of me, and this is a project.
export const UPSKILL = { label: 'Upskill to AI', href: 'https://upskilltoai.ca' } as const;

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/kanubir' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranbirsinghnarang' },
] as const;

// The order here is the order of links in the site navigation. Page links end with "/": each page is
// a folder (about/index.html), and a link without the slash costs a redirect on Cloudflare.
// My name in the header already links home, so the menu has no separate "Home".
// "Notes" (/blog) is added between About and Resume automatically once 2 or more posts are
// published (see src/lib/posts.ts and Header.astro), so it never leads to an empty page.
export const NAV = [
  { label: 'About', href: '/about/' },
  // Hidden until these sections are built.
  // { label: 'Portfolio', href: '/portfolio/' },
  // { label: 'Blog', href: '/blog/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
] as const;

// The month the home page's "Now" section was last updated (by me, monthly). The build prints a
// warning when this date is more than 45 days old, so the section doesn't go stale unnoticed.
export const NOW_UPDATED = '2026-12-23';

// Contact form: Formspree receives submissions and emails them to me. The endpoint is public by
// design (it has to be in the page's HTML), so it's not a secret.
export const CONTACT = {
  formEndpoint: 'https://formspree.io/f/xyekkjeo',
  // Cloudflare Turnstile SITE key: public by design (the widget needs it in the page).
  // The SECRET key lives only in Formspree's dashboard, never in this repo.
  turnstileSiteKey: '0x4AAAAAAFQ-67EHBTc2sVIw',
} as const;

// Cloudflare Web Analytics: privacy-friendly visit counts (no cookies, no personal data).
// The token is public by design (it's in every page's HTML) and only lets pages SEND page views.
// It's tied to a hostname in the Cloudflare dashboard (Web Analytics → Manage site), which must
// match SITE.url's hostname. If the domain ever changes, update it there or create a new site and token.
export const ANALYTICS = {
  cloudflareToken: '27ca1cd53e1f498b8efcc34cf9865341', // gitleaks:allow (public by design, see above)
} as const;
