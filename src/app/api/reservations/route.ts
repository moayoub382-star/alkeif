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
import { createRateLimiter, getClientIp, isHoneypotTripped } from "@/lib/antiSpam";

/**
 * Reservation stub endpoint.
 *
 * PRD Section 10.4 recommends embedding a third-party reservation platform
 * (OpenTable/Resy/Tock/SevenRooms) — the specific vendor is OQ-03 in Section
 * 40.2, unresolved. This route simulates that platform's availability/booking
 * API (in-memory, no persistence) so the in-page flow (Section 10.2/10.3) can
 * be built, demoed, and later swapped for the real widget/API without
 * reworking the page.
 */

// 5 submissions per minute per IP — per server instance; see lib/antiSpam.ts.
const limiter = createRateLimiter(5, 60_000);

function newConfirmationNumber() {
  return `AK-${Date.now().toString(36).toUpperCase()}`;
}

// Deterministic "sold out" slots so the no-availability UX (Section 10.3/10.5)
// is always reachable in a demo without real inventory.
const SOLD_OUT_TIMES = new Set(["19:00", "19:30", "20:00"]);

export async function POST(request: Request) {
  const ip = getClientIp(request);

  const body = await readJsonBody(request);
  if (!body) {
    const t = apiMessages[resolveApiLocale(undefined)];
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }

  const t = apiMessages[resolveApiLocale(body.locale)];

  if (limiter.hit(ip)) {
    return NextResponse.json({ error: t.tooManyRequests }, { status: 429 });
  }

  // Bot filled the hidden field: pretend it worked, do nothing.
  if (isHoneypotTripped(body)) {
    return NextResponse.json({
      available: true,
      confirmationNumber: newConfirmationNumber(),
      date: typeof body.date === "string" ? body.date : "",
      time: typeof body.time === "string" ? body.time : "",
      partySize: typeof body.partySize === "number" ? body.partySize : 0,
    });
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

  const confirmationNumber = newConfirmationNumber();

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
