// Small formatting helpers shared by pages.
import { SITE } from '../config';

/** Turns '2019-08' into 'Aug 2019' (in the site's locale), and 'present' into 'Present'. */
export function formatYearMonth(value: string): string {
  if (value === 'present') return 'Present';
  const [year = 0, month = 1] = value.split('-').map(Number);
  // UTC on both sides, so the month can't shift in time zones behind UTC.
  return new Intl.DateTimeFormat(SITE.locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1)));
}

/** Turns a date into '23 December 2026' style text (in the site's locale), for post dates. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(SITE.locale, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

/** Turns '2026-12-23' into 'December 2026' (in the site's locale), for "Updated …" lines. */
export function formatMonthYear(value: string): string {
  const [year = 0, month = 1] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(SITE.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1)),
  );
}

