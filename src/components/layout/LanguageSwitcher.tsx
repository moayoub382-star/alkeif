"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { locales, LOCALE_COOKIE } from "@/i18n/config";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

/** "EN | AR" — swaps only the locale segment of the current URL, so
 *  switching language keeps the guest on the equivalent page (e.g.
 *  /en/menu -> /ar/menu), not back to the homepage. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const currentLocale = useLocale();
  const dict = useDictionary();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <nav
      aria-label={dict.nav.langSwitcherLabel}
      className={`flex items-center gap-1.5 text-xs font-semibold tracking-wide ${className}`}
    >
      {locales.map((locale, i) => {
        const isActive = locale === currentLocale;
        const href = `/${locale}${rest ? `/${rest}` : ""}`;
        return (
          <span key={locale} className="flex items-center gap-1.5">
            {i > 0 && (
              <span aria-hidden="true" className="text-border">
                |
              </span>
            )}
            {isActive ? (
              <span aria-current="true" className="text-accent">
                {locale.toUpperCase()}
              </span>
            ) : (
              <NextLink
                href={href}
                hrefLang={locale}
                className="text-text-secondary transition-colors hover:text-accent"
                onClick={() => {
                  // Belt-and-suspenders: proxy.ts already refreshes this
                  // cookie on every locale-prefixed request, but setting it
                  // immediately avoids depending on that round-trip landing
                  // before the guest's next action (e.g. a fast back-button).
                  try {
                    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}`;
                  } catch {
                    // Cookies can be unavailable (private mode edge cases) —
                    // proxy.ts on the next request is still the source of
                    // truth, so this is a pure best-effort nicety.
                  }
                }}
              >
                {locale.toUpperCase()}
              </NextLink>
            )}
          </span>
        );
      })}
    </nav>
  );
}
