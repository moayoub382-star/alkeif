import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { apiMessages, resolveApiLocale } from "@/lib/apiMessages";
import {
  getBookableSlotsForDate,
  isRestaurantOpenOnDate,
  isValidSlotForDate,
  isWithinBookingWindow,
  meetsLeadTime,
} from "@/lib/reservations";
import { readJsonBody, validateReservation } from "@/lib/validation";

/**
 * Reservation stub endpoint.
 *
 * PRD Section 10.4 recommends embedding a third-party reservation platform
 * (OpenTable/Resy/Tock/SevenRooms) — the specific vendor is OQ-03 in Section
 * 40.2, unresolved. This route simulates that platform's availability/booking
 * API (in-memory, no persistence) so the in-page flow (Section 10.2/10.3) can
 * be built, demoed, and later swapped for the real widget/API without
 * reworking the page.
 *
 * In-memory rate limiting only — replace with a shared store (e.g. Redis) in
 * a multi-instance deployment.
 */

const submissions = new Map<string, number[]>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (submissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  // Drop IPs with no recent activity instead of leaving them in the Map
  // forever — this stub has no persistence/expiry, so without this a
  // long-lived server process would accumulate one entry per unique caller
  // for good.
  for (const [key, timestamps] of submissions) {
    if (key !== ip && timestamps.every((t) => now - t >= WINDOW_MS)) {
      submissions.delete(key);
    }
  }
  submissions.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

// Deterministic "sold out" slots so the no-availability UX (Section 10.3/10.5)
// is always reachable in a demo without real inventory.
const SOLD_OUT_TIMES = new Set(["19:00", "19:30", "20:00"]);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";

  const body = await readJsonBody(request);
  if (!body) {
    const t = apiMessages[resolveApiLocale(undefined)];
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }

  const t = apiMessages[resolveApiLocale(body.locale)];

  if (rateLimited(ip)) {
    return NextResponse.json({ error: t.tooManyRequests }, { status: 429 });
  }

  const result = validateReservation(body, t);
  if (result.kind === "bad") {
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }
  if (result.kind === "fields") {
    return NextResponse.json({ errors: result.errors }, { status: 422 });
  }

  // Server-side is the only source of truth for hours/lead-time — the
  // frontend restricts the date/time <select> to valid values as a UX nicety,
  // but a request can always bypass it (a replayed/hand-crafted payload), so
  // every rule is re-checked here from scratch. (Date/time *shape* was
  // already checked by validateReservation.)
  const { date, time, partySize } = result.data;
  if (!isWithinBookingWindow(date)) {
    return NextResponse.json(
      { errors: { date: t.dateTooFar(site.reservations.maxAdvanceDays) } },
      { status: 422 }
    );
  }
  if (!isRestaurantOpenOnDate(date)) {
    return NextResponse.json({ errors: { date: t.closedThatDay } }, { status: 422 });
  }
  if (!isValidSlotForDate(date, time)) {
    return NextResponse.json({ errors: { time: t.invalidTimeForDate } }, { status: 422 });
  }
  if (!meetsLeadTime(date, time)) {
    return NextResponse.json(
      { errors: { time: t.leadTime(site.reservations.leadTimeMinutesMinimum) } },
      { status: 422 }
    );
  }

  if (SOLD_OUT_TIMES.has(time)) {
    // Date- and lead-time-aware: only ever offers times that are open that
    // day, still clear the lead-time window, and aren't themselves sold out
    // — never a slot the guest couldn't actually book if they tapped it.
    const alternatives = getBookableSlotsForDate(date)
      .map((s) => s.value)
      .filter((slotTime) => !SOLD_OUT_TIMES.has(slotTime));
    return NextResponse.json(
      {
        available: false,
        alternatives,
        message: t.fullyBooked(time),
      },
      { status: 200 }
    );
  }

  const confirmationNumber = `AK-${Date.now().toString(36).toUpperCase()}`;

  // TODO(integration): persist + send transactional email/SMS confirmation
  // (Section 10.2 step 5, FR-007) once an email/SMS provider is wired up.

  return NextResponse.json({
    available: true,
    confirmationNumber,
    date,
    time,
    partySize,
  });
}
