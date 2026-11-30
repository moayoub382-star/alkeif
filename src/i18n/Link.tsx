"use client";

import NextLink from "next/link";
import { forwardRef } from "react";
import type { ComponentProps } from "react";
import { useLocale } from "@/i18n/DictionaryProvider";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/** Prefixes an internal, locale-agnostic href with the locale: "/menu" ->
 *  "/en/menu", "/" -> "/en", "/#experience" -> "/en#experience". External and
 *  protocol URLs (tel:, mailto:, https://) and bare "#anchors" pass through. */
export function localizeHref(href: string, locale: string): string {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/#")) return `/${locale}${href.slice(1)}`;
  return `/${locale}${href}`;
}

/**
 * Drop-in replacement for next/link's <Link> that auto-prefixes internal
 * hrefs with the current locale — so every call site throughout the app can
 * keep writing plain, locale-agnostic hrefs like "/reservations" instead of
 * each one computing `/${locale}${href}` by hand.
 */
export const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...rest }, ref) {
  const locale = useLocale();
  return <NextLink ref={ref} href={localizeHref(href, locale)} {...rest} />;
});
