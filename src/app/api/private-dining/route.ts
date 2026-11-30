import { NextResponse } from "next/server";
import { apiMessages, resolveApiLocale } from "@/lib/apiMessages";
import { createRateLimiter, getClientIp, isHoneypotTripped } from "@/lib/antiSpam";
import { readJsonBody, validatePrivateDining } from "@/lib/validation";

/**
 * Private Dining / Events inquiry stub endpoint (PRD Section 11.3/11.4,
 * FR-008). Validates and echoes success — TODO(integration): forward to
 * staff notification email/CRM once an email provider is configured
 * (Section 23).
 */

// 5 submissions per minute per IP — per server instance; see lib/antiSpam.ts.
const limiter = createRateLimiter(5, 60_000);

function newReferenceNumber() {
  return `PD-${Date.now().toString(36).toUpperCase()}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  const body = await readJsonBody(request);
  if (!body) {
    const t = apiMessages[resolveApiLocale(undefined)];
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }

  const t = apiMessages[resolveApiLocale(body.locale)];

  if (limiter.hit(ip)) {
    return NextResponse.json({ error: t.tooManyRequestsShort }, { status: 429 });
  }

  // Bot filled the hidden field: pretend it worked, do nothing.
  if (isHoneypotTripped(body)) {
    return NextResponse.json({ referenceNumber: newReferenceNumber() });
  }

  const result = validatePrivateDining(body, t);
  if (result.kind === "bad") {
    return NextResponse.json({ error: t.badRequest }, { status: 400 });
  }
  if (result.kind === "fields") {
    return NextResponse.json({ errors: result.errors }, { status: 422 });
  }

  return NextResponse.json({ referenceNumber: newReferenceNumber() });
}
