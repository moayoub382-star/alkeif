"use client";

import { siFacebook, siGooglemaps, siInstagram, siTiktok, siWhatsapp, type SimpleIcon } from "simple-icons";
import { site } from "@/content/site";
import { useDictionary } from "@/i18n/DictionaryProvider";

type Brand = "tiktok" | "instagram" | "facebook" | "whatsapp" | "googleMaps";

// Official brand marks from Simple Icons (CC0) — crisp inline SVG, no image
// requests. Order = display order.
const BRANDS: { key: Brand; icon: SimpleIcon }[] = [
  { key: "instagram", icon: siInstagram },
  { key: "tiktok", icon: siTiktok },
  { key: "facebook", icon: siFacebook },
  { key: "whatsapp", icon: siWhatsapp },
  { key: "googleMaps", icon: siGooglemaps },
];

export function BrandIcon({ icon, size = 22 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg role="img" aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}

/**
 * Round brand-icon links to every profile configured in `site.social`.
 * Neutral by default so they sit quietly in any section (the colors follow
 * the surrounding `.on-dark` / light tokens); on hover/focus each one scales
 * up and takes its brand's own color — see `.social-btn` in globals.css.
 *
 * `align="responsive"` centers the row on mobile and left-aligns it (start
 * in RTL) from `sm` up.
 */
export function SocialLinks({
  className = "",
  align = "responsive",
  compact = false,
}: {
  className?: string;
  align?: "responsive" | "start" | "center";
  /** 48px buttons with a tighter gap at every size — for narrow columns
   *  where five 52px buttons would wrap. */
  compact?: boolean;
}) {
  const dict = useDictionary();
  const t = dict.common.social;
  const links = BRANDS.filter((b) => Boolean(site.social[b.key]));
  if (links.length === 0) return null;

  const justify =
    align === "center" ? "justify-center" : align === "start" ? "justify-start" : "justify-center sm:justify-start";

  return (
    <ul className={`flex flex-wrap ${compact ? "gap-2.5" : "gap-3"} ${justify} ${className}`} aria-label={t.heading}>
      {links.map(({ key, icon }) => (
        <li key={key}>
          <a
            href={site.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t[key]}
            title={t[key]}
            data-brand={key}
            className={`social-btn flex size-12 items-center justify-center rounded-full border border-border text-text-primary ${
              compact ? "" : "md:size-13"
            }`}
          >
            <BrandIcon icon={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
