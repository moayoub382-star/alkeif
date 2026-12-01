import { site } from "@/content/site";
import { menuCategories } from "@/content/menu";
import type { FaqItem } from "@/content/types";
import type { Locale } from "@/i18n/config";

// Structured data builders — PRD Section 14.7 / 26.
// Kept centralized so NAP/menu facts can never drift between the visible
// page content and the schema markup (the "Consistent Facts Everywhere"
// requirement in Section 26). Every builder takes the active `locale` so
// the structured data always matches the language of the page it's
// embedded in, instead of silently staying English on the Arabic pages.

export function restaurantJsonLd(locale: Locale) {
  // Every official profile/link the client supplied (Restaurant is a
  // schema.org LocalBusiness subtype, so this is the LocalBusiness `sameAs`).
  const sameAs = [
    site.social.instagram,
    site.social.facebook,
    site.social.tiktok,
    site.social.whatsapp,
    site.social.googleMaps,
  ].filter((url): url is string => Boolean(url));
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name[locale],
    // Served by src/app/[locale]/opengraph-image.tsx (see src/lib/ogImage.tsx)
    // — a real, always-present branded asset, not a static file that has to
    // be remembered to keep in sync.
    image: `${site.url}/${locale}/opengraph-image`,
    logo: `${site.url}/brand/logo.png`,
    "@id": site.url,
    url: `${site.url}/${locale}`,
    telephone: site.contact.phoneHref,
    priceRange: site.priceRange,
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      // schema.org's PostalAddress has no dedicated suite/unit field — the
      // accepted convention (per schema.org's own examples) is to fold it
      // into streetAddress.
      streetAddress: site.address.line2 ? `${site.address.line1}, ${site.address.line2}` : site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.address.lat,
      longitude: site.address.lng,
    },
    hasMap: site.address.mapsUrl,
    menu: `${site.url}/${locale}/menu`,
    // One spec entry per service period (a day with two — like Sunday's
    // brunch and dinner — gets two entries). `closes` earlier than `opens`
    // (e.g. 17:00 -> 01:00) is valid schema.org and is understood as
    // running past midnight into the next day, so no adjustment is needed.
    openingHoursSpecification: site.hours.flatMap((h) =>
      h.periods.map((p) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: p.open,
        closes: p.close,
      }))
    ),
    // Omitted entirely (not an empty array) until real profiles are set.
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function menuJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${site.name[locale]} Menu`,
    hasMenuSection: menuCategories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.name[locale],
      hasMenuItem: cat.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name[locale],
        ...(item.description && { description: item.description[locale] }),
        offers: {
          "@type": "Offer",
          price: item.price.toFixed(2),
          priceCurrency: "USD",
        },
      })),
    })),
  };
}

export function faqJsonLd(items: FaqItem[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer[locale],
      },
    })),
  };
}

/**
 * `name` is a plain string, already resolved to the page's active locale by
 * the caller (via `dict.*`) — unlike menuJsonLd/faqJsonLd, these labels
 * aren't sourced from LocalizedText content data, so there's nothing to
 * re-resolve here. `locale` is only needed to build each item's URL.
 */
export function breadcrumbJsonLd(items: { name: string; href: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}/${locale}${item.href}`,
    })),
  };
}
