import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isOpenNow, todayHoursLines, vegasDayName } from "@/lib/hours";

/**
 * All instants below are real UTC instants; comments give the Las Vegas
 * wall-clock time they correspond to. December = PST (UTC-8), July = PDT
 * (UTC-7). Run under several process timezones via `npm run test:tz` — the
 * answers must not depend on where the code runs.
 *
 * Hours under test (src/content/site.ts):
 *   Mon–Thu 17:00–01:00 · Fri–Sat 15:00–02:00 ·
 *   Sun Brunch 10:00–13:00 + Dinner 17:00–00:00
 */
function atUtc(iso: string) {
  vi.setSystemTime(new Date(iso));
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("vegasDayName", () => {
  it("1:30 AM Tuesday in Vegas is Tuesday", () => {
    atUtc("2026-12-01T09:30:00Z"); // Tue 01:30 PST
    expect(vegasDayName()).toBe("Tuesday");
  });

  it("1:30 AM Saturday in Vegas is Saturday", () => {
    atUtc("2026-12-05T09:30:00Z"); // Sat 01:30 PST
    expect(vegasDayName()).toBe("Saturday");
  });

  it("6:00 PM Monday in Vegas is Monday", () => {
    atUtc("2026-12-01T02:00:00Z"); // Mon 18:00 PST
    expect(vegasDayName()).toBe("Monday");
  });

  it("11:59 PM Sunday in Vegas is still Sunday (summer time)", () => {
    atUtc("2026-07-06T06:59:00Z"); // Sun 23:59 PDT
    expect(vegasDayName()).toBe("Sunday");
  });
});

describe("isOpenNow", () => {
  it("is open at 12:30 AM Tuesday (Monday's service runs to 1 AM)", () => {
    atUtc("2026-12-01T08:30:00Z"); // Tue 00:30 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 1:30 AM Tuesday (Monday's service ended at 1 AM)", () => {
    atUtc("2026-12-01T09:30:00Z"); // Tue 01:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open at 1:30 AM Saturday (Friday's service runs to 2 AM)", () => {
    atUtc("2026-12-05T09:30:00Z"); // Sat 01:30 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 2:30 AM Saturday", () => {
    atUtc("2026-12-05T10:30:00Z"); // Sat 02:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open at 7:00 PM on a weekday", () => {
    atUtc("2026-12-03T03:00:00Z"); // Wed 19:00 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 4:00 PM on a weekday (opens at 5)", () => {
    atUtc("2026-12-03T00:00:00Z"); // Wed 16:00 PST
    expect(isOpenNow()).toBe(false);
  });
});

describe("Sunday's two service periods", () => {
  it("is open during brunch (11:00 AM)", () => {
    atUtc("2026-12-06T19:00:00Z"); // Sun 11:00 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed between brunch and dinner (3:00 PM)", () => {
    atUtc("2026-12-06T23:00:00Z"); // Sun 15:00 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open during dinner (6:00 PM)", () => {
    atUtc("2026-12-07T02:00:00Z"); // Sun 18:00 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed just after Sunday dinner ends at midnight (12:30 AM Monday)", () => {
    atUtc("2026-12-07T08:30:00Z"); // Mon 00:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("lists both periods on Sunday", () => {
    atUtc("2026-12-06T19:00:00Z"); // Sun 11:00 PST
    expect(todayHoursLines("en", "Closed")).toEqual(["Brunch: 10:00 AM – 1:00 PM", "Dinner: 5:00 PM – 12:00 AM"]);
  });

  it("lists Saturday's hours (not Friday's) at 1:30 AM Saturday", () => {
    atUtc("2026-12-05T09:30:00Z"); // Sat 01:30 PST
    // Fri and Sat share hours, so assert via the day name too.
    expect(vegasDayName()).toBe("Saturday");
    expect(todayHoursLines("en", "Closed")).toEqual(["3:00 PM – 2:00 AM"]);
  });
});
