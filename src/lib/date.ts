import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

const MONTH_KEYS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Formats an event date ("March 14"; with `year`: "March 14, 2026"). */
export function formatEventDate(dateStr: string, locale: Locale, options?: { year?: boolean }): string {
  const dict = getDictionary(locale);
  const date = new Date(`${dateStr}T00:00:00`);
  const month = dict.common.months[MONTH_KEYS[date.getMonth()]];
  const day = date.getDate();
  const base = `${month} ${day}`;
  return options?.year ? `${base}, ${date.getFullYear()}` : base;
}

/** Formats a "YYYY-MM-DD" string as a full calendar date with weekday
 *  ("Thursday, March 14, 2024") — no timezone conversion, so it always
 *  reads back the date the guest actually picked. */
export function formatDateLong(dateStr: string, locale: Locale): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const dict = getDictionary(locale);
  const date = new Date(Date.UTC(y, m - 1, d));
  const weekdayKey = date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }) as keyof typeof dict.common.days;
  const weekday = dict.common.days[weekdayKey];
  const month = dict.common.months[MONTH_KEYS[date.getUTCMonth()]];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return `${weekday}, ${month} ${day}, ${year}`;
}
