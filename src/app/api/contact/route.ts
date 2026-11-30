import { NextResponse } from "next/server";
import { apiMessages, resolveApiLocale } from "@/lib/apiMessages";

/** Contact form stub endpoint (PRD Section 13.3, FR-016). */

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

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    const t = apiMessages[resolveApiLocale(undefined)];
    return NextResponse.json({ error: t.invalidBody }, { status: 400 });
  }

  const t = apiMessages[resolveApiLocale(body.locale)];

  if (rateLimited(ip)) {
    return NextResponse.json({ error: t.tooManyRequestsShort }, { status: 429 });
  }

  const errors: Record<string, string> = {};
  if (!String(body.name ?? "").trim()) errors.name = t.nameRequired;
  if (!isValidEmail(String(body.email ?? ""))) errors.email = t.emailRequired;
  if (!String(body.subject ?? "").trim()) errors.subject = t.subjectRequired;
  if (!String(body.message ?? "").trim()) errors.message = t.messageRequired;

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  return NextResponse.json({ ok: true });
}
