import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";

/**
 * Minimal, dependency-free Accept-Language negotiation for a 2-locale site —
 * `@formatjs/intl-localematcher` + `negotiator` (the combo Next's own docs
 * suggest) would be overkill for choosing between exactly "en" and "ar".
 * Picks the first supported locale that appears in the header, in the
 * browser's own preference order; falls back to defaultLocale.
 */
function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase());
  for (const tag of preferred) {
    const primary = tag.split("-")[0];
    if (isLocale(primary)) return primary;
  }
  return defaultLocale;
}

function getLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale;
  return negotiateLocale(request.headers.get("accept-language"));
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const segments = pathname.split("/");
  const firstSegment = segments[1];

  if (firstSegment && isLocale(firstSegment)) {
    // Already locale-prefixed — just keep the persistence cookie in sync
    // with whatever locale the guest is actually browsing, so a later bare
    // "/" visit (new tab, direct URL, bookmarked homepage) resumes here
    // instead of bouncing back to the default.
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, { path: "/", maxAge: 60 * 60 * 24 * 365 });
    }
    return response;
  }

  const locale = getLocale(request);
  const redirectUrl = new URL(`/${locale}${pathname === "/" ? "" : pathname}${search}`, request.url);
  const response = NextResponse.redirect(redirectUrl);
  response.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  return response;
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
