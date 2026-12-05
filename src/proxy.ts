import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * The site is English-only, served under `/en`.
 *
 * - `/en/...`  → served as-is.
 * - `/ar` and `/ar/...` (the retired Arabic version) → 301 to the same page
 *   under `/en`, so old links and search results land on the English page.
 * - Any other path (`/`, `/menu`, …) → redirected under `/en`.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (firstSegment && isLocale(firstSegment)) return NextResponse.next();

  if (firstSegment === "ar") {
    const rest = pathname.slice("/ar".length); // "" or "/menu"
    return NextResponse.redirect(new URL(`/${defaultLocale}${rest}${search}`, request.url), 301);
  }

  const redirectUrl = new URL(`/${defaultLocale}${pathname === "/" ? "" : pathname}${search}`, request.url);
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    /*
     * Run on everything except: Next internals, API routes (not localized —
     * they're data endpoints, not pages), and metadata/asset files served
     * from app/ or public/ (favicon, icons, manifest, OG images, robots,
     * sitemap) which must stay reachable at their fixed, non-locale paths.
     */
    "/((?!_next|api|favicon\\.ico|icon|apple-icon|opengraph-image|twitter-image|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|videos|media|brand).*)",
  ],
};

// Also exported as default: some tooling/codemods look for either.
export default proxy;
