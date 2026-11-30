import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { DayHours, HoursPeriod } from "@/content/types";

export type { DayHours, HoursPeriod };

export const TIMEZONE = "America/Los_Angeles";

const MINUTES_PER_DAY = 24 * 60;

/**
 * Returns a Date whose local getters (getHours/getDay/etc., read in whatever
 * timezone this code executes in) yield Vegas wall-clock values — not a
 * "real" instant. Callers must only ever compare it against other dates
 * built the same way (see reservations.ts); never diff it against `new
 * Date()` or anything constructed with a real UTC/offset instant.
 */
export function nowInVegas(): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return new Date(
    `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}`
  );
}

export function minutesOfTime(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** A period's close time may be numerically earlier than its open time,
 *  meaning it runs past midnight into the next day (e.g. 17:00 -> 01:00).
 *  Returns the close time as "minutes since this period's own open", always
 *  greater than `openMinutes`, so downstream math never has to special-case
 *  the wraparound itself. */
export function closeMinutesExtended(period: HoursPeriod): number {
  const openMinutes = minutesOfTime(period.open);
  const closeMinutes = minutesOfTime(period.close);
  return closeMinutes <= openMinutes ? closeMinutes + MINUTES_PER_DAY : closeMinutes;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/**
 * Weekday of a Date built by `nowInVegas()` (or derived from one). Its
 * *local* getters already hold Vegas wall-clock values, so read them
 * directly — formatting it again with `timeZone: TIMEZONE` would convert a
 * second time and, in any process timezone east of Las Vegas, land on the
 * previous day for the early-morning hours (e.g. 1:30 AM Tuesday read as
 * Monday). Covered by hours.test.ts under several TZs (`npm run test:tz`).
 */
function dayNameFor(vegasWallClock: Date): string {
  return WEEKDAYS[vegasWallClock.getDay()];
}

function hoursForDayName(dayName: string): DayHours | null {
  return site.hours.find((h) => h.day === dayName) ?? null;
}

/**
 * `site.hours[].day` is always the English weekday name ("Monday") — it's an
 * internal matching key, not display text, so day-of-week lookups always
 * resolve against "en-US" regardless of the site's active locale. Never
 * localize this specific comparison; only the *label* shown to guests is
 * locale-aware (see formatDayHours below).
 */
/** Today's weekday in Las Vegas ("Monday"…), as the hours logic sees it. */
export function vegasDayName(): string {
  return dayNameFor(nowInVegas());
}

function todaysHours(): DayHours | null {
  return hoursForDayName(vegasDayName());
}

function yesterdaysHours(): DayHours | null {
  const yesterday = new Date(nowInVegas());
  yesterday.setDate(yesterday.getDate() - 1);
  return hoursForDayName(dayNameFor(yesterday));
}

export function formatTime12(hhmm: string, locale: Locale): string {
  const [h, m] = hhmm.split(":").map(Number);
  const isPm = h >= 12;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const minute = m.toString().padStart(2, "0");
  // Western numerals in both locales — deliberate: prices, phone numbers,
  // and the street address stay Latin-script/Western-numeral regardless of
  // locale (see site.ts), so mixing in Arabic-Indic digits here would read
  // as inconsistent rather than more "native". Only the AM/PM marker and
  // surrounding copy are actually translated.
  const period = locale === "ar" ? (isPm ? "م" : "ص") : isPm ? "PM" : "AM";
  return `${hour12}:${minute} ${period}`;
}

function formatPeriodRange(period: HoursPeriod, locale: Locale): string {
  const range = `${formatTime12(period.open, locale)} – ${formatTime12(period.close, locale)}`;
  return period.label ? `${period.label[locale]}: ${range}` : range;
}

/** Formats one day's hours ("5:00 PM – 1:00 AM" / "5:00 م – 1:00 ص"), joining
 *  multiple same-day services with " · " (e.g. Sunday's labeled brunch and
 *  dinner), or `closedLabel` if the day has no periods at all — derived
 *  fresh from the 24h open/close source of truth every time, so the two
 *  locales can never drift out of sync with each other. */
export function formatDayHours(day: DayHours, locale: Locale, closedLabel: string): string {
  if (day.periods.length === 0) return closedLabel;
  return day.periods.map((p) => formatPeriodRange(p, locale)).join(" · ");
}

/** One line per service period ("Brunch: 10:00 AM – 1:00 PM", "Dinner: …") — for
 *  lists and tables where a joined string would wrap awkwardly. */
export function dayHoursLines(day: DayHours, locale: Locale, closedLabel: string): string[] {
  if (day.periods.length === 0) return [closedLabel];
  return day.periods.map((p) => formatPeriodRange(p, locale));
}

/** The week collapsed into runs of consecutive days that share the same hours
 *  (Mon–Thu, Fri–Sat, Sun) — a three-row summary for places where the full
 *  seven-row table is too much. Derived from `site.hours`, so it can never
 *  drift from the table on the Contact page. */
export function groupedWeekHours(
  locale: Locale,
  closedLabel: string
): { first: DayHours["day"]; last: DayHours["day"]; lines: string[] }[] {
  const groups: { key: string; first: DayHours["day"]; last: DayHours["day"]; lines: string[] }[] = [];
  for (const day of site.hours) {
    const lines = dayHoursLines(day, locale, closedLabel);
    const key = lines.join("|");
    const previous = groups[groups.length - 1];
    if (previous && previous.key === key) previous.last = day.day;
    else groups.push({ key, first: day.day, last: day.day, lines });
  }
  return groups.map(({ first, last, lines }) => ({ first, last, lines }));
}

export function todayHoursLines(locale: Locale, closedLabel: string): string[] {
  const today = todaysHours();
  return today ? dayHoursLines(today, locale, closedLabel) : [closedLabel];
}

export function todayHoursLabel(locale: Locale, closedLabel: string): string {
  const today = todaysHours();
  if (!today) return closedLabel;
  return formatDayHours(today, locale, closedLabel);
}

export function isOpenNow(): boolean {
  const now = nowInVegas();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const today = todaysHours();
  for (const period of today?.periods ?? []) {
    const openMinutes = minutesOfTime(period.open);
    const closeMinutes = closeMinutesExtended(period);
    if (nowMinutes >= openMinutes && nowMinutes < closeMinutes) return true;
  }

  // A period that opened yesterday and runs past midnight is still "open
  // now" for the early hours of today (e.g. it's 12:30 AM Tuesday, but
  // Monday's 17:00 -> 01:00 service hasn't closed yet).
  const yesterday = yesterdaysHours();
  for (const period of yesterday?.periods ?? []) {
    const closeMinutes = closeMinutesExtended(period);
    if (closeMinutes > MINUTES_PER_DAY && nowMinutes < closeMinutes - MINUTES_PER_DAY) return true;
  }

  return false;
}
