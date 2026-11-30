import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

/**
 * Static preview + outbound deep-link rather than an embedded Maps iframe —
 * avoids loading Maps JS/API on every page load (PRD Section 6.2.14 /
 * 15.3) and hands off to the native Maps app on mobile with one tap.
 *
 * Takes `locale` as a plain prop (not a hook) so it works unchanged from
 * both Server Components (location-contact/page.tsx) and Client Components
 * (LocationHours) — dictionaries are plain sync objects, not server-only.
 */
export function MapPreview({ locale, className = "" }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);

  return (
    <a
      href={site.address.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.locationHours.mapAria(site.name[locale])}
      className={`group relative block aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface md:aspect-auto md:h-full ${className}`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/30 text-center transition-colors group-hover:bg-background/10">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-accent"
          />
          <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
        </svg>
        <span className="text-sm font-medium text-text-primary underline underline-offset-4 decoration-border">
          {dict.common.getDirections}
        </span>
      </div>
    </a>
  );
}
