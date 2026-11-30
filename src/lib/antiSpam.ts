/**
 * Shared abuse protection for the form API routes: client-IP resolution, a
 * small per-IP rate limiter, and the honeypot check.
 *
 * LIMITATION — read before scaling: the rate-limit counters live in this
 * server process's memory. They are NOT shared between instances (Vercel
 * runs many serverless instances, and each cold start begins empty), so the
 * effective limit is "N per minute per instance", not global. The permanent
 * fix is a shared store such as Upstash Redis (@upstash/ratelimit), and/or a
 * bot challenge such as Cloudflare Turnstile on the forms. Deliberately not
 * added yet — both need accounts/keys.
 */

/**
 * The caller's IP, as reported by the hosting proxy — never a value the
 * client controls.
 *
 * - `x-real-ip`: set by Vercel (and nginx-style proxies) to the real client
 *   address, overwriting anything the client sent.
 * - `x-forwarded-for`: each proxy *appends* the address it saw, so the
 *   right-most entry is the one added by our own proxy. The left-most entry
 *   is whatever the client typed into the header and must not be trusted.
 *
 * If you deploy behind more than one proxy layer (e.g. Cloudflare in front
 * of Vercel), revisit this: prefer that provider's own header
 * (`cf-connecting-ip`).
 */
export function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);
    const last = hops[hops.length - 1];
    if (last) return last;
  }
  return "unknown";
}

interface Limiter {
  /** true when this call pushes `key` over the limit. */
  hit(key: string): boolean;
}

/** In-memory sliding-window limiter (see LIMITATION above). */
export function createRateLimiter(limit: number, windowMs: number): Limiter {
  const hits = new Map<string, number[]>();
  return {
    hit(key) {
      const now = Date.now();
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      recent.push(now);
      // Drop idle keys so a long-lived process doesn't grow one entry per
      // caller forever.
      for (const [k, stamps] of hits) {
        if (k !== key && stamps.every((t) => now - t >= windowMs)) hits.delete(k);
      }
      hits.set(key, recent);
      return recent.length > limit;
    },
  };
}

/**
 * Name of the hidden honeypot input every form renders. Humans never see or
 * reach it (off-screen, aria-hidden, tabIndex -1, autocomplete off); naive
 * bots fill every field they find.
 */
export const HONEYPOT_FIELD = "website";

export function isHoneypotTripped(body: Record<string, unknown>): boolean {
  const v = body[HONEYPOT_FIELD];
  return typeof v === "string" ? v.trim() !== "" : v !== undefined && v !== null;
}
