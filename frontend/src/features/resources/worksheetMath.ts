/**
 * Arithmetic behind the /resources worksheets. Pure and dependency-free so it is unit-tested
 * (tests/worksheet-math.test.ts) and runs identically in the prerender and the browser.
 */

/** Minutes since midnight for an "HH:MM" value, or null if it is not a valid time. */
export function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : null;
}

/**
 * Hours a post is manned per day. An end time at or before the start runs past midnight;
 * equal times mean round the clock (24 hours).
 */
export function dailyCoverageHours(start: string, end: string): number | null {
  const from = parseTime(start);
  const to = parseTime(end);
  if (from === null || to === null) return null;
  const minutes = to > from ? to - from : to + 24 * 60 - from;
  return minutes / 60;
}

export interface PostInput {
  start: string;
  end: string;
  /** Days per week the post runs, 1–7. */
  days: number;
  /** Handover overlap per day, in minutes, when one guard briefs the next. */
  overlapMinutes: number;
}

/** Weekly coverage hours for one post, or null when its times or days are incomplete. */
export function weeklyCoverageHours(post: PostInput): number | null {
  const daily = dailyCoverageHours(post.start, post.end);
  if (daily === null || !Number.isInteger(post.days) || post.days < 1 || post.days > 7) return null;
  const overlap = Number.isFinite(post.overlapMinutes) && post.overlapMinutes > 0 ? post.overlapMinutes / 60 : 0;
  return (daily + overlap) * post.days;
}

/** Rounds to at most two decimals for display, without trailing zeros. */
export function formatHours(hours: number): string {
  return String(Math.round(hours * 100) / 100);
}

/** Parses a rupee amount typed with commas or spaces; empty or invalid input gives null. */
export function parseAmount(value: string): number | null {
  const cleaned = value.replace(/[,\s₹]/g, '');
  if (cleaned === '') return null;
  const amount = Number(cleaned);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

/**
 * A quote's monthly total made comparable: the quoted total plus the buyer's own estimate for
 * items that quote leaves out (for example consumables). Null until a quoted total is entered, and
 * while the estimate is not a valid amount: a mistyped estimate must not count as zero.
 */
export function comparableTotal(quoted: string, addedEstimate: string): number | null {
  const total = parseAmount(quoted);
  if (total === null) return null;
  if (addedEstimate.trim() === '') return total;
  const added = parseAmount(addedEstimate);
  return added === null ? null : total + added;
}
