// Checks every internal link in the built site (dist/): each href, src and srcset that points
// inside the site must lead to a real file, each #anchor must match an id on the target page, and
// page links must end with "/" (without it, Cloudflare redirects first).
// External links (https://…, mailto:…) are skipped: other sites can be slow or block bots, which
// would make CI fail for reasons unrelated to my code.
//
// Run after a build:  npm run build && npm run check:links
// Exits with code 1 (fails CI) if any link is broken or missing its trailing slash.

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');

// Every .html file in dist/, as paths relative to dist/ (e.g. "about/index.html").
const pages = (await readdir(DIST, { recursive: true })).filter((file) => file.endsWith('.html'));

// Reads a page once and remembers its HTML (several links can point to the same page).
const htmlCache = new Map();
async function readPage(file) {
  if (!htmlCache.has(file)) htmlCache.set(file, await readFile(file, 'utf8'));
  return htmlCache.get(file);
}

async function isFile(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

// Turns a link into the file in dist/ it should open, or null if there is none.
// "/about/" → dist/about/index.html; "/resume.pdf" → dist/resume.pdf; "" or "#main" → the page itself.
// "/about" (no trailing slash) also finds dist/about/index.html, but is flagged with `noSlash`:
// Cloudflare answers it with a redirect to "/about/", an extra round trip on every click.
async function findTarget(fromFile, linkPath) {
  if (linkPath === '') return { file: fromFile };
  const base = linkPath.startsWith('/') ? DIST : path.dirname(fromFile);
  const target = path.join(base, decodeURI(linkPath));
  if (linkPath.endsWith('/')) {
    const index = path.join(target, 'index.html');
    return (await isFile(index)) ? { file: index } : null;
  }
  if (await isFile(target)) return { file: target };
  const index = path.join(target, 'index.html');
  return (await isFile(index)) ? { file: index, noSlash: true } : null;
}

// All link-like attribute values in a page: href="…", src="…", and each URL in srcset="…".
function linksIn(html) {
  const links = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((match) => match[1]);
  for (const [, srcset] of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    for (const candidate of srcset.split(',')) links.push(candidate.trim().split(/\s+/)[0]);
  }
  return links.map((link) => link.replaceAll('&amp;', '&'));
}

const problems = [];
let checked = 0;

for (const page of pages) {
  const file = path.join(DIST, page);
  for (const link of linksIn(await readPage(file))) {
    // Skip external links (anything with a scheme like https: or mailto:, or starting with //).
    if (/^[a-z][a-z0-9+.-]*:/i.test(link) || link.startsWith('//')) continue;

    checked++;
    const [beforeHash, fragment] = link.split('#');
    const linkPath = beforeHash.split('?')[0];
    const found = await findTarget(file, linkPath);
    const target = found?.file;

    if (!target) {
      problems.push(`${page}: "${link}" → no such file in dist/`);
    } else if (found.noSlash) {
      problems.push(`${page}: "${link}" → add a trailing slash ("${linkPath}/"); without it Cloudflare redirects`);
    } else if (fragment && target.endsWith('.html')) {
      const ids = [...(await readPage(target)).matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
      if (!ids.includes(decodeURIComponent(fragment))) {
        problems.push(`${page}: "${link}" → no element with id="${fragment}" on that page`);
      }
    }
  }
}

if (problems.length > 0) {
  console.error(`✗ ${problems.length} internal link problem(s):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exitCode = 1;
} else {
  console.log(`✓ ${checked} internal links checked across ${pages.length} pages: all OK.`);
}
