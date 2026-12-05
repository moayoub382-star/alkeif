import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isOpenNow, todayHoursLines, vegasDayName, weekHours } from "@/lib/hours";
import { restaurantJsonLd } from "@/lib/schema";

/**
 * All instants below are real UTC instants; comments give the Las Vegas
 * wall-clock time they correspond to. December = PST (UTC-8), July = PDT
 * (UTC-7). Run under several process timezones via `npm run test:tz` — the
 * answers must not depend on where the code runs.
 *
 * Hours under test (src/content/site.ts):
 *   Sunday – Friday  6:00 PM – 1:00 AM
 *   Saturday         6:00 PM – 2:00 AM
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

  it("1:30 AM Sunday in Vegas is Sunday", () => {
    atUtc("2026-12-06T09:30:00Z"); // Sun 01:30 PST
    expect(vegasDayName()).toBe("Sunday");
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

describe("isOpenNow — evenings", () => {
  it("is closed at 5:30 PM (opens at 6)", () => {
    atUtc("2026-12-03T01:30:00Z"); // Wed 17:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open at 6:00 PM sharp", () => {
    atUtc("2026-12-03T02:00:00Z"); // Wed 18:00 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is open at 7:00 PM on a weekday", () => {
    atUtc("2026-12-03T03:00:00Z"); // Wed 19:00 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is open at 6:30 PM on Saturday", () => {
    atUtc("2026-12-06T02:30:00Z"); // Sat 18:30 PST
    expect(isOpenNow()).toBe(true);
  });
});

describe("isOpenNow — closing after midnight (America/Los_Angeles)", () => {
  it("is open at 12:30 AM Tuesday (Monday's service runs to 1 AM)", () => {
    atUtc("2026-12-01T08:30:00Z"); // Tue 00:30 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 1:30 AM Tuesday (Monday's service ended at 1 AM)", () => {
    atUtc("2026-12-01T09:30:00Z"); // Tue 01:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open at 12:30 AM Monday (Sunday's service runs to 1 AM)", () => {
    atUtc("2026-12-07T08:30:00Z"); // Mon 00:30 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 1:30 AM Saturday (Friday closes at 1 AM)", () => {
    atUtc("2026-12-05T09:30:00Z"); // Sat 01:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is open at 1:30 AM Sunday (Saturday's service runs to 2 AM)", () => {
    atUtc("2026-12-06T09:30:00Z"); // Sun 01:30 PST
    expect(isOpenNow()).toBe(true);
  });

  it("is closed at 2:30 AM Sunday", () => {
    atUtc("2026-12-06T10:30:00Z"); // Sun 02:30 PST
    expect(isOpenNow()).toBe(false);
  });

  it("is closed mid-afternoon Sunday", () => {
    atUtc("2026-12-06T23:00:00Z"); // Sun 15:00 PST
    expect(isOpenNow()).toBe(false);
  });
});

describe("displayed hours", () => {
  it("lists every day separately, Sunday through Saturday", () => {
    expect(weekHours("en", "Closed")).toEqual([
      { day: "Sunday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Monday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Tuesday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Wednesday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Thursday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Friday", lines: ["6:00 PM – 1:00 AM"] },
      { day: "Saturday", lines: ["6:00 PM – 2:00 AM"] },
    ]);
  });

  it("shows Saturday's hours on Saturday", () => {
    atUtc("2026-12-06T02:30:00Z"); // Sat 18:30 PST
    expect(todayHoursLines("en", "Closed")).toEqual(["6:00 PM – 2:00 AM"]);
  });

  it("shows Sunday's hours at 1:30 AM Sunday (not Saturday's)", () => {
    atUtc("2026-12-06T09:30:00Z"); // Sun 01:30 PST
    expect(vegasDayName()).toBe("Sunday");
    expect(todayHoursLines("en", "Closed")).toEqual(["6:00 PM – 1:00 AM"]);
  });
});

describe("structured data", () => {
  it("lists Sunday–Friday 18:00–01:00 and Saturday 18:00–02:00", () => {
    const spec = restaurantJsonLd("en").openingHoursSpecification.map((s) => [
      s.dayOfWeek.replace("https://schema.org/", ""),
      s.opens,
      s.closes,
    ]);
    expect(spec).toEqual([
      ["Sunday", "18:00", "01:00"],
      ["Monday", "18:00", "01:00"],
      ["Tuesday", "18:00", "01:00"],
      ["Wednesday", "18:00", "01:00"],
      ["Thursday", "18:00", "01:00"],
      ["Friday", "18:00", "01:00"],
      ["Saturday", "18:00", "02:00"],
    ]);
  });
});
