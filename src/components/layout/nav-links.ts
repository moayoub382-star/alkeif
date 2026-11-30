// `key` maps to a field in dict.nav (see src/i18n/dictionaries) — hrefs stay
// locale-agnostic ("/menu", not "/en/menu"); the locale-aware <Link>
// wrapper (src/i18n/Link.tsx) adds the prefix at render time.
//
// The primary navigation is deliberately short. "Reserve" is the call to
// action (a button in the Header, the accent entry in the mobile menu), not a
// link in this list.
export const navLinks = [
  { href: "/", key: "home" },
  { href: "/our-story", key: "about" },
  { href: "/menu", key: "menu" },
  { href: "/gallery", key: "gallery" },
  { href: "/location-contact", key: "contact" },
] as const;

/** Secondary destinations — footer only, so the main navigation stays short. */
export const moreLinks = [
  { href: "/reservations", key: "reservations" },
  { href: "/private-dining", key: "privateDining" },
  { href: "/events", key: "events" },
  { href: "/faq", key: "faq" },
] as const;
