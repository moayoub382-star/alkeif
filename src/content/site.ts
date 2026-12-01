import type { DayHours, LocalizedText } from "./types";

/**
 * Single source of truth for restaurant facts (NAP, hours, socials, copy).
 *
 * STATUS: phone, email, address, hours and `url` (alkeiflv.com) are the
 * client's real, confirmed details. Anything still unconfirmed is tracked in
 * CONTENT_TODO.md at the repo root — don't add facts here that aren't on
 * that list as confirmed.
 *
 * There is only one real phone line and one real inbox on file so far — both
 * `contact.phone*` and `contact.reservationsPhone*` point at the same
 * number, and every `*Email` field points at the same address. Split them
 * out once the client provides dedicated reservations/private events/press
 * lines.
 *
 * Bilingual fields: `name` is the only place the brand itself is
 * translated ("ALKEIF" / "الكيف") — everywhere prose *mentions* the
 * restaurant, use `site.name[locale]`. The logo *image*'s alt text stays
 * the literal Latin wordmark "ALKEIF" in both locales (it's describing a
 * fixed graphic, not translating a sentence), and `legalName` (a
 * registered-entity name) and the street address are intentionally left
 * untranslated in both locales too, same as any real bilingual
 * hospitality site would keep them.
 */

export const site = {
  name: { en: "ALKEIF", ar: "الكيف" } satisfies LocalizedText,
  legalName: "ALKEIF Restaurant & Lounge LLC",
  tagline: {
    en: "Restaurant & hookah lounge in Las Vegas",
    ar: "مطعم ولاونج شيشة في لاس فيغاس",
  } satisfies LocalizedText,
  shortDescription: {
    en: "Burgers, Italian pasta, salads, sharing platters, desserts, specialty coffee and fresh fruit blends — with Mazaya hookah and warm Arabian hospitality.",
    ar: "برغر وباستا إيطالية وسلطات وأطباق للمشاركة وحلويات وقهوة مختصة وخلطات فواكه طازجة — مع شيشة مزايا وضيافة عربية دافئة.",
  } satisfies LocalizedText,
  // No `cuisine` label on purpose: the menu (src/content/menu.ts) spans
  // burgers, Italian, salads and more, so a single cuisine name would be
  // inaccurate. JSON-LD omits servesCuisine until the client picks one.
  priceRange: "$$$$",

  // Canonical origin, no trailing slash, no www (www should redirect here at
  // the host/DNS level). Feeds canonical URLs, hreflang, sitemap.xml,
  // robots.txt, Open Graph and JSON-LD.
  url: "https://alkeiflv.com",

  contact: {
    phoneDisplay: "(702) 640-9999",
    phoneHref: "+17026409999",
    reservationsPhoneDisplay: "(702) 640-9999",
    reservationsPhoneHref: "+17026409999",
    email: "alkeifrestaurantandloungevegas@gmail.com",
    privateDiningEmail: "alkeifrestaurantandloungevegas@gmail.com",
    pressEmail: "alkeifrestaurantandloungevegas@gmail.com",
  },

  // Intentionally untranslated in both locales — a formal street address
  // needs to match real-world signage and map listings regardless of the
  // site's display language.
  //
  // REAL, client-confirmed address. lat/lng geocoded from it (OpenStreetMap
  // Nominatim; house number/road/postcode all matched exactly) since the
  // client didn't supply coordinates directly — re-verify before launch.
  // `landmark` is a placeholder again (the old one described the previous,
  // Strip-adjacent fictional address and is not true here) — replace with a
  // real arrival note once the client provides one.
  address: {
    line1: "3650 S Jones Blvd",
    line2: "Suite 11",
    city: "Las Vegas",
    state: "NV",
    zip: "89103",
    country: "US",
    // Shown as the last line of the address in both locales (the address is
    // intentionally untranslated — see above).
    countryName: "United States",
    // The client's own Google Maps place link — every "Get Directions" and
    // clickable address opens this in a new tab.
    mapsUrl: "https://maps.app.goo.gl/HFZ8TcefY5WuKbrQ6",
    // Short maps.app.goo.gl links can't be framed, so the embedded map uses a
    // query URL for the same address (see components/shared/MapEmbed.tsx).
    mapEmbedUrl: "https://www.google.com/maps?q=3650+S+Jones+Blvd+Suite+11,+Las+Vegas,+NV+89103&output=embed",
    lat: 36.1231,
    lng: -115.2242,
    // Shown directly under the address block, which already states the
    // suite number — this note adds an arrival cue, not another repetition
    // of it.
    landmark: {
      en: "Look for the ALKEIF signage at the entrance.",
      ar: "يرجى البحث عن لافتة الكيف عند المدخل.",
    } satisfies LocalizedText,
  },

  // Parking / valet / rideshare details were removed: they described a
  // previous fictional address. Re-add a `parking` block (and the Parking
  // section on the Location page + the FAQ entry) once the client confirms
  // the real arrangements — see CONTENT_TODO.md.

  // `day` is an internal English matching key (see lib/hours.ts /
  // lib/reservations.ts) — never localize it. There's no `label` field
  // here anymore: display labels are always computed fresh from open/close
  // via formatDayHours(day, locale, closedLabel), so the two locales can
  // never drift out of sync with each other.
  //
  // Each day is a list of `periods` (usually one) so a day can be closed
  // (empty array), a single continuous service, or multiple separate
  // services in the same day (Sunday's brunch + dinner). A period's `close`
  // may be numerically *earlier* than its `open` — that means it runs past
  // midnight into the next calendar day (e.g. Mon–Thu run 17:00 to 01:00);
  // every consumer of this data (isOpenNow, reservation slot generation,
  // JSON-LD) is written to handle that correctly, so don't "fix" a close
  // time that looks smaller than its open time.
  hours: [
    { day: "Monday", periods: [{ open: "17:00", close: "01:00" }] },
    { day: "Tuesday", periods: [{ open: "17:00", close: "01:00" }] },
    { day: "Wednesday", periods: [{ open: "17:00", close: "01:00" }] },
    { day: "Thursday", periods: [{ open: "17:00", close: "01:00" }] },
    { day: "Friday", periods: [{ open: "15:00", close: "02:00" }] },
    { day: "Saturday", periods: [{ open: "15:00", close: "02:00" }] },
    {
      day: "Sunday",
      periods: [
        { open: "10:00", close: "13:00", label: { en: "Brunch", ar: "برانش" } },
        { open: "17:00", close: "00:00", label: { en: "Dinner", ar: "عشاء" } },
      ],
    },
  ] satisfies DayHours[],

  holidayOverrides: [
    // { date: "2026-12-24", label: "Christmas Eve — 5:00 PM – 9:00 PM" },
  ],

  walkInPolicy: {
    en: "Reservations recommended, especially Thursday–Sunday. Walk-ins welcome at the bar as space allows.",
    ar: "يُنصح بالحجز المسبق، خصوصًا من الخميس إلى الأحد. الحضور المباشر مُرحَّب به عند البار حسب توفر المساحة.",
  } satisfies LocalizedText,

  // Official profiles, as supplied by the client. Rendered as brand icons by
  // components/shared/SocialLinks.tsx (footer, home Contact section, Location
  // page) and listed in the JSON-LD `sameAs`. Remove a key to hide it.
  social: {
    tiktok: "https://www.tiktok.com/@alkeiflv",
    instagram: "https://www.instagram.com/alkeiflv",
    facebook: "https://www.facebook.com/share/1HBRTUiy1i/",
    whatsapp: "https://wa.me/17026409999",
    googleMaps: "https://maps.app.goo.gl/HFZ8TcefY5WuKbrQ6",
  } as { tiktok?: string; instagram?: string; facebook?: string; whatsapp?: string; googleMaps?: string },

  reservations: {
    // PRD Section 10.4 — target architecture is an embedded third-party
    // widget (OpenTable/Resy/Tock/SevenRooms). Platform choice is OQ-03,
    // unresolved. This build uses an in-page flow backed by a stub API
    // (src/app/api/reservations/route.ts) so the UX can be demoed and the
    // widget swapped in later without reworking the page.
    partySizeMin: 1,
    partySizeMax: 12,
    leadTimeMinutesMinimum: 90,
    // The homepage promises "reservations open 60 days out" — enforced in
    // the form (max date) and re-checked by the API.
    maxAdvanceDays: 60,
  },
} as const;

export type SiteContent = typeof site;
