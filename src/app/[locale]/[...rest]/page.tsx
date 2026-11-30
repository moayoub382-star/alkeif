import { notFound } from "next/navigation";

/**
 * Catch-all for any /en/… or /ar/… path that doesn't match a real page.
 *
 * Without it, unknown URLs fall through to Next's bare default 404 (no
 * header/footer, English only). Calling notFound() here renders the
 * localized, styled [locale]/not-found.tsx inside the locale layout instead.
 * Specific routes always win over a catch-all, so no real page is affected.
 * Not listed in sitemap.ts (which uses an explicit route list).
 */
export default function CatchAllNotFound() {
  notFound();
}
