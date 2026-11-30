// Site-wide settings: the single source of truth for values used on many pages.
// Pages and components import from here, so changing a value here updates it everywhere.

export const SITE = {
  name: 'Ranbir Singh Narang',
  title: 'Ranbir Singh Narang', // shown in the browser tab
  role: 'Software Engineering Lead',
  description:
    "I am Ranbir Singh Narang, a Software Engineering Lead, building with Cloud and AI.",
  // The live address. Switch to the custom domain at launch (build plan 12.1).
  url: 'https://ranbirnarang.cloudflare-yeah724.workers.dev',
  locale: 'en-CA',
} as const;

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/kanubir' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranbirsinghnarang' },
] as const;

// The order here is the order of links in the site navigation.
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  // Hidden until these sections are built.
  // { label: 'Portfolio', href: '/portfolio' },
  // { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
] as const;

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
// It's tied to the hostname in SITE.url: when the custom domain replaces workers.dev at launch,
// update the site's hostname in the Cloudflare dashboard (or create a new site and paste its token here).
export const ANALYTICS = {
  cloudflareToken: '27ca1cd53e1f498b8efcc34cf9865341',
} as const;
