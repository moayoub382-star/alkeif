import { site } from "@/content/site";
import { isValidDateString } from "@/lib/reservations";

/**
 * Shared server-side validation for the three form API routes
 * (reservations, contact, private-dining).
 *
 * Two kinds of failure, deliberately kept apart:
 *  - `bad`    → HTTP 400 with one generic message. The request could not
 *               have come from our own form (oversized, wrong JSON types,
 *               out-of-range numbers, over-length strings — the inputs carry
 *               matching `maxLength`/`min`/`max`), so there is nothing useful
 *               to tell the sender field by field.
 *  - `fields` → HTTP 422 with per-field messages. Things a real guest can
 *               get wrong and fix (an empty required field, a mistyped
 *               email); the forms highlight each field from this map.
 */

/** Hard cap on the raw request body, checked before JSON parsing. */
export const MAX_BODY_BYTES = 20 * 1024;

export const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  longText: 2000, // message, notes, event details
  shortText: 100, // company, subject, event type, budget, contact method
} as const;

/** Sanity bound for the private-dining guest estimate. Not a business rule —
 *  it only rejects absurd values; the team quotes real capacity by reply. */
export const GUEST_COUNT_MAX = 1000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidEmail(v: string): boolean {
  return v.length <= LIMITS.email && EMAIL_RE.test(v);
}

export function isValidTime(v: string): boolean {
  return TIME_RE.test(v);
}

type JsonObject = Record<string, unknown>;

/**
 * Reads the body with a size cap and parses it as a JSON object.
 * Returns null for anything oversized, unparsable, or not a plain object.
 */
export async function readJsonBody(request: Request): Promise<JsonObject | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;

  let text: string;
  try {
    text = await request.text();
  } catch {
    return null;
  }
  // content-length can be absent or wrong (chunked uploads) — measure the
  // real payload too.
  if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) return null;

  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as JsonObject;
  } catch {
    return null;
  }
}

/** Marker thrown inside a validator when the request is malformed (→ 400). */
class BadRequest extends Error {}

/**
 * Optional string field: undefined/null → "", a string → trimmed, anything
 * else (number, object, array…) or over `max` characters → BadRequest.
 */
function text(body: JsonObject, key: string, max: number): string {
  const v = body[key];
  if (v === undefined || v === null) return "";
  if (typeof v !== "string") throw new BadRequest();
  const trimmed = v.trim();
  if (trimmed.length > max) throw new BadRequest();
  return trimmed;
}

export type ValidationResult<T> =
  | { kind: "ok"; data: T }
  | { kind: "bad" }
  | { kind: "fields"; errors: Record<string, string> };

function run<T>(fn: () => ValidationResult<T>): ValidationResult<T> {
  try {
    return fn();
  } catch (e) {
    if (e instanceof BadRequest) return { kind: "bad" };
    throw e;
  }
}

/** The per-field messages each validator needs (a slice of apiMessages). */
interface FieldMessages {
  nameRequired: string;
  fullNameRequired: string;
  phoneRequired: string;
  emailRequired: string;
  dateRequired: string;
  timeRequired: string;
  partySizeRequired: string;
  subjectRequired: string;
  messageRequired: string;
  eventTypeRequired: string;
  preferredDateRequired: string;
  guestCountRequired: string;
}

// ── Reservations ────────────────────────────────────────────────────────────

export interface ReservationInput {
  date: string;
  time: string;
  partySize: number;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export function validateReservation(body: JsonObject, t: FieldMessages): ValidationResult<ReservationInput> {
  return run(() => {
    const date = text(body, "date", 10);
    const time = text(body, "time", 5);
    const name = text(body, "name", LIMITS.name);
    const phone = text(body, "phone", LIMITS.phone);
    const email = text(body, "email", LIMITS.email);
    const notes = text(body, "notes", LIMITS.longText);

    const rawParty = body.partySize;
    if (rawParty !== undefined && rawParty !== null) {
      // Our form always sends a whole number inside the configured range;
      // anything else ("abc", 1.5, 500) was hand-crafted.
      if (
        typeof rawParty !== "number" ||
        !Number.isInteger(rawParty) ||
        rawParty < site.reservations.partySizeMin ||
        rawParty > site.reservations.partySizeMax
      ) {
        throw new BadRequest();
      }
    }
    // Shape checks: the form only ever sends ISO dates and HH:MM slots.
    if (date && !isValidDateString(date)) throw new BadRequest();
    if (time && !isValidTime(time)) throw new BadRequest();

    const errors: Record<string, string> = {};
    if (!date) errors.date = t.dateRequired;
    if (!time) errors.time = t.timeRequired;
    if (rawParty === undefined || rawParty === null) errors.partySize = t.partySizeRequired;
    if (!name) errors.name = t.nameRequired;
    if (!phone) errors.phone = t.phoneRequired;
    if (!isValidEmail(email)) errors.email = t.emailRequired;
    if (Object.keys(errors).length > 0) return { kind: "fields", errors };

    return {
      kind: "ok",
      data: { date, time, partySize: rawParty as number, name, phone, email, notes },
    };
  });
}

// ── Contact ─────────────────────────────────────────────────────────────────

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function validateContact(body: JsonObject, t: FieldMessages): ValidationResult<ContactInput> {
  return run(() => {
    const name = text(body, "name", LIMITS.name);
    const email = text(body, "email", LIMITS.email);
    const phone = text(body, "phone", LIMITS.phone);
    const subject = text(body, "subject", LIMITS.shortText);
    const message = text(body, "message", LIMITS.longText);

    const errors: Record<string, string> = {};
    if (!name) errors.name = t.nameRequired;
    if (!isValidEmail(email)) errors.email = t.emailRequired;
    if (!subject) errors.subject = t.subjectRequired;
    if (!message) errors.message = t.messageRequired;
    if (Object.keys(errors).length > 0) return { kind: "fields", errors };

    return { kind: "ok", data: { name, email, phone, subject, message } };
  });
}

// ── Private dining ──────────────────────────────────────────────────────────

/** Sentinel the form sends when the guest ticks "my dates are flexible". */
export const FLEXIBLE_DATE = "Flexible";

export interface PrivateDiningInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  guestCount: number;
  budget: string;
  details: string;
  contactMethod: string;
}

export function validatePrivateDining(body: JsonObject, t: FieldMessages): ValidationResult<PrivateDiningInput> {
  return run(() => {
    const name = text(body, "name", LIMITS.name);
    const company = text(body, "company", LIMITS.shortText);
    const email = text(body, "email", LIMITS.email);
    const phone = text(body, "phone", LIMITS.phone);
    const eventType = text(body, "eventType", LIMITS.shortText);
    const preferredDate = text(body, "preferredDate", 10);
    const budget = text(body, "budget", LIMITS.shortText);
    const details = text(body, "details", LIMITS.longText);
    const contactMethod = text(body, "contactMethod", LIMITS.shortText);

    if (preferredDate && preferredDate !== FLEXIBLE_DATE && !isValidDateString(preferredDate)) {
      throw new BadRequest();
    }

    // FormData sends the number input as a string ("12"); accept that or a
    // real number, but only whole numbers in range.
    const rawGuests = body.guestCount;
    let guestCount = NaN;
    if (typeof rawGuests === "number") guestCount = rawGuests;
    else if (typeof rawGuests === "string" && rawGuests.trim() !== "") {
      if (!/^\d+$/.test(rawGuests.trim())) throw new BadRequest();
      guestCount = Number(rawGuests.trim());
    } else if (rawGuests !== undefined && rawGuests !== null && rawGuests !== "") {
      throw new BadRequest();
    }
    if (!Number.isNaN(guestCount) && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > GUEST_COUNT_MAX)) {
      throw new BadRequest();
    }

    const errors: Record<string, string> = {};
    if (!name) errors.name = t.fullNameRequired;
    if (!isValidEmail(email)) errors.email = t.emailRequired;
    if (!phone) errors.phone = t.phoneRequired;
    if (!eventType) errors.eventType = t.eventTypeRequired;
    if (!preferredDate) errors.preferredDate = t.preferredDateRequired;
    if (Number.isNaN(guestCount)) errors.guestCount = t.guestCountRequired;
    if (Object.keys(errors).length > 0) return { kind: "fields", errors };

    return {
      kind: "ok",
      data: { name, company, email, phone, eventType, preferredDate, guestCount, budget, details, contactMethod },
    };
  });
}
