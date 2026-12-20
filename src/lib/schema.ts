import { pageUrl } from "@/lib/url";
import { site } from "@/content/site";
import { happyHour, menuCategories } from "@/content/menu";
import { faqItems } from "@/content/faq";
import type { Locale } from "@/i18n/config";

// Structured data builders — PRD Section 14.7 / 26.
// Kept centralized so NAP/menu facts can never drift between the visible
// page content and the schema markup (the "Consistent Facts Everywhere"
// requirement in Section 26). Builders take `locale` for a stable
// signature; the site is English-only.

export function restaurantJsonLd(locale: Locale) {
  // Every official profile/link the client supplied (Restaurant is a
  // schema.org LocalBusiness subtype, so this is the LocalBusiness `sameAs`).
  const sameAs = [
    site.social.instagram,
    site.social.facebook,
    site.social.tiktok,
    site.social.googleMaps,
  ].filter((url): url is string => Boolean(url));
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name[locale],
    image: [pageUrl("/media/alkeif-dining-room.jpg"), pageUrl("/media/alkeif-lounge.jpg")],
    description: site.shortDescription[locale],
    logo: `${site.url}/brand/logo.png`,
    "@id": site.url,
    url: pageUrl("/"),
    telephone: site.contact.phoneHref,
    priceRange: site.priceRange,
    servesCuisine: [...site.cuisines],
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
    hasMenu: { "@id": menuId },
    acceptsReservations: true,
    email: site.contact.email,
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
    "@id": menuId,
    mainEntityOfPage: { "@id": pageId("/menu") },
    name: `${site.name[locale]} Menu`,
    url: pageUrl("/menu"),
    hasMenuSection: menuCategories.map((cat) => ({
      "@type": "MenuSection",
      url: pageUrl(`/menu#${cat.slug}`),
      name: cat.name[locale],
      hasMenuItem: cat.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name[locale],
        ...(item.description && { description: item.description[locale] }),
        offers: [
          ...Object.entries(item.prices).map(([method, price]) => ({
            name: method === "cash" ? "Regular · Cash" : "Regular · Non-Cash", price,
          })),
          ...(item === happyHour.item ? [
            { name: `Happy Hour · ${happyHour.schedule} Las Vegas · Cash`, price: happyHour.prices.cash },
            { name: `Happy Hour · ${happyHour.schedule} Las Vegas · Non-Cash`, price: happyHour.prices.nonCash },
          ] : []),
        ].map(offer => ({
          "@type": "Offer",
          ...offer,
          priceCurrency: "USD",
          availability: item.available === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        })),
      })),
    })),
  };
}

// Keep the established restaurant identifier. The website, pages and menu
// have distinct fragment IDs even where they share a canonical URL.
const websiteId = `${site.url}/#website`;
const menuId = `${pageUrl("/menu")}#menu`;
const pageId = (path: string) => `${pageUrl(path)}${path === "/" ? "/" : ""}#webpage`;

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name[locale],
    url: site.url,
    inLanguage: locale,
    publisher: { "@id": site.url },
  };
}

export function pageJsonLd(path: string, name: string, locale: Locale, breadcrumb: boolean) {
  const page = {
    "@context": "https://schema.org",
    "@id": pageId(path),
    "@type": "WebPage",
    name,
    url: pageUrl(path),
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": site.url },
    ...(breadcrumb && { breadcrumb: { "@id": `${pageUrl(path)}#breadcrumb` } }),
  };

  switch (path) {
    case "/": return { ...page, mainEntity: { "@id": site.url } };
    case "/our-story": return { ...page, "@type": "AboutPage" };
    case "/location-contact": return { ...page, "@type": "ContactPage" };
    case "/gallery": return { ...page, "@type": "ImageGallery" };
    case "/menu": return { ...page, mainEntity: { "@id": menuId } };
    case "/faq":
      return {
        ...page,
        "@type": "FAQPage",
        mainEntity: faqItems.map(item => ({
          "@type": "Question",
          name: item.question[locale],
          acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
        })),
      };
    default: return page;
  }
}

export function breadcrumbJsonLd(items: { name: string; href: string }[], locale: Locale) {
  void locale;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(items[items.length - 1].href)}#breadcrumb`,
    itemListElement: items.map(({ name, href }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: pageUrl(href),
    })),
  };
}
