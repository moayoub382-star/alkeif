/**
 * The site is English-only. The `/[locale]` route segment and the `/en`
 * URL prefix are kept (URLs, canonical tags and the sitemap stay stable),
 * but "en" is the only locale. Old `/ar/...` URLs are 301-redirected to
 * their `/en/...` equivalents by src/proxy.ts.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
