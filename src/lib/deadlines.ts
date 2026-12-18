import { DEADLINES } from "@/data/site";

const DAY = 86400;
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", ...opts }).format(new Date(iso)).toUpperCase();

/** "JAN 10" */
export const shortDate = (iso: string) => fmt(iso, { month: "short", day: "numeric" });
/** "JAN 10, 2027" */
export const longDate = (iso: string) => fmt(iso, { month: "short", day: "numeric", year: "numeric" });

export const PRIORITY = { iso: DEADLINES.priority, short: shortDate(DEADLINES.priority), long: longDate(DEADLINES.priority) };
export const FINAL = { iso: DEADLINES.final, short: shortDate(DEADLINES.final), long: longDate(DEADLINES.final) };

/** Whole days until the deadline (rounded up), 0 once it has passed, null before the clock mounts. */
export function daysLeft(iso: string, nowSec: number | null) {
  if (nowSec === null) return null;
  return Math.max(0, Math.ceil((Date.parse(iso) / 1000 - nowSec) / DAY));
}

/** "30 DAYS LEFT", "LAST DAY!", "CLOSED". */
export function leftLabel(iso: string, nowSec: number | null, closed = "CLOSED") {
  const d = daysLeft(iso, nowSec);
  if (d === null) return " ";
  if (d === 0) return closed;
  return d === 1 ? "LAST DAY!" : `${d} DAYS LEFT`;
}
