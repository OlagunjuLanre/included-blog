const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monthFmt = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) => dateFmt.format(d);
export const formatMonth = (d: Date) => monthFmt.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Reading time at 200 words a minute, a gentle pace for the readers this blog serves. */
export function readingTime(body: string | undefined): number {
  const text = (body ?? '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_>`\[\]()-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function nextReviewDate(lastReviewed: Date, nextReview?: Date) {
  if (nextReview) return nextReview;
  const d = new Date(lastReviewed);
  d.setUTCFullYear(d.getUTCFullYear() + 1);
  return d;
}

const shortFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const shortMonthFmt = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
/** "28 Nov 2026", for cards and bylines. */
export const formatShort = (d: Date) => shortFmt.format(d);
/** "Dec 2026", for "Reviewed Dec 2026" on article cards. */
export const formatShortMonth = (d: Date) => shortMonthFmt.format(d);
