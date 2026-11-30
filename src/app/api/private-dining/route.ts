import { NextResponse } from "next/server";
import { apiMessages, resolveApiLocale } from "@/lib/apiMessages";
import { readJsonBody, validatePrivateDining } from "@/lib/validation";

/**
 * Private Dining / Events inquiry stub endpoint (PRD Section 11.3/11.4,
 * FR-008). Validates and echoes success — TODO(integration): forward to
 * staff notification email/CRM once an email provider is configured
 * (Section 23).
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

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";

  const body = await readJsonBody(request);
  if (!body) {
    const t = apiMessages[resolveApiLocale(undefined)];
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }

  const t = apiMessages[resolveApiLocale(body.locale)];

  if (rateLimited(ip)) {
    return NextResponse.json({ error: t.tooManyRequestsShort }, { status: 429 });
  }

  const result = validatePrivateDining(body, t);
  if (result.kind === "bad") {
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }
  if (result.kind === "fields") {
    return NextResponse.json({ errors: result.errors }, { status: 422 });
  }

  const referenceNumber = `PD-${Date.now().toString(36).toUpperCase()}`;
  return NextResponse.json({ referenceNumber });
}
