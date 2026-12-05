import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale } from "@/i18n/config";

/**
 * Public URLs have no language prefix: `/`, `/menu`, `/reservations`…
 *
 * Internally the pages still live under the `[locale]` route segment
 * (`app/[locale]/…`, locale "en"), so this proxy *rewrites* every clean URL
 * to its `/en/…` route — the browser keeps showing the clean URL.
 *
 * - `/menu`              → rewrite to `/en/menu` (URL bar stays `/menu`)
 * - `/en`, `/en/menu`    → 308 permanent redirect to `/`, `/menu`
 *                          (old links and search results keep working)
 * - `/ar`, `/ar/menu`    → 301 to `/`, `/menu` (the retired Arabic version)
 * - `/en/opengraph-image`, `/en/twitter-image` → served as-is: Next's
 *   metadata image routes live under the segment and are referenced by
 *   that path in the page's og:image / twitter:image tags.
 */
const PREFIX = `/${defaultLocale}`;
const METADATA_IMAGE = /^\/en\/(opengraph-image|twitter-image)(\/|$)/;

/** "/en" -> "/", "/en/menu" -> "/menu", "/ar/menu" -> "/menu". */
function stripFirstSegment(pathname: string): string {
  const rest = pathname.replace(/^\/[^/]+/, "");
  return rest === "" ? "/" : rest;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (METADATA_IMAGE.test(pathname)) return NextResponse.next();

  if (firstSegment === defaultLocale) {
    return NextResponse.redirect(new URL(`${stripFirstSegment(pathname)}${search}`, request.url), 308);
  }

  if (firstSegment === "ar") {
    return NextResponse.redirect(new URL(`${stripFirstSegment(pathname)}${search}`, request.url), 301);
  }

  const internal = `${PREFIX}${pathname === "/" ? "" : pathname}${search}`;
  return NextResponse.rewrite(new URL(internal, request.url));
}

export const config = {
  matcher: [
    /*
     * Run on everything except: Next internals, API routes (not localized —
     * they're data endpoints, not pages), and metadata/asset files served
     * from app/ or public/ (favicon, icons, manifest, robots, sitemap,
     * videos/media/brand) which must stay reachable at their fixed paths.
     */
    "/((?!_next|api|favicon\\.ico|icon|apple-icon|opengraph-image|twitter-image|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|videos|media|brand).*)",
  ],
};

// Also exported as default: some tooling/codemods look for either.
export default proxy;
