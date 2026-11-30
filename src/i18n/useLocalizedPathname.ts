"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/DictionaryProvider";

/**
 * usePathname() returns the *full* URL path including the locale segment
 * (e.g. "/ar/menu"). Most existing route-comparison logic in this codebase
 * (`pathname === "/"`, `pathname === link.href`) was written against
 * locale-agnostic paths ("/", "/menu") — this strips the "/en" or "/ar"
 * prefix so that logic keeps working unchanged.
 */
export function useLocalizedPathname(): string {
  const pathname = usePathname();
  const locale = useLocale();
  const prefix = `/${locale}`;
  if (pathname === prefix) return "/";
  if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname;
}
