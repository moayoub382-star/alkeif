/** A piece of copy that must be authored in both supported languages —
 *  used for every translatable field in the content files below (dish
 *  names/descriptions, captions, FAQ copy, etc.), as opposed to
 *  locale-agnostic data (slugs, prices in shared Western-numeral format,
 *  capacities, dates). */
export interface LocalizedText {
  en: string;
  ar: string;
}

export type DietaryTag = "V" | "VG" | "GF" | "Nuts" | "Spicy";

export interface MenuItem {
  slug: string;
  name: LocalizedText;
  /** Many items (salads, drinks…) are listed by name and price alone. */
  description?: LocalizedText;
  /** US dollars, e.g. 11.95 — locale-agnostic; always displayed through
   *  `formatPrice` (src/lib/price.ts) so "$" and the decimals never vary. */
  price: number;
  dietary?: DietaryTag[];
  /** Shown in the homepage's menu preview (src/components/home/MenuPreview.tsx). */
  featured?: boolean;
  available?: boolean; // false = 86'd / sold out, still rendered
}

export interface MenuCategory {
  slug: string;
  name: LocalizedText;
  note?: LocalizedText;
  items: MenuItem[];
  /** An unpriced list shown after the items — e.g. the hookah flavors. */
  list?: {
    title: LocalizedText;
    items: LocalizedText[];
  };
}

export interface GalleryImage {
  id: string;
  category: "Food" | "Interior" | "Exterior" | "Bar" | "Events";
  caption: LocalizedText;
  alt: LocalizedText;
  tone: "warm" | "cool" | "deep";
}

export interface Testimonial {
  id: string;
  quote: LocalizedText;
  author: string;
  source: string;
}

export interface EventItem {
  slug: string;
  title: LocalizedText;
  date: string; // ISO date
  endDate?: string;
  description: LocalizedText;
  rsvpRequired: boolean;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
  href?: string;
  linkLabel?: LocalizedText;
}

export interface HoursPeriod {
  /** 24h "HH:MM". */
  open: string;
  /** 24h "HH:MM" — may be numerically earlier than `open`, meaning the
   *  period runs past midnight into the next day (e.g. 17:00 -> 01:00). */
  close: string;
  /** Only set when a day has more than one distinct service (e.g. Sunday's
   *  brunch and dinner) — shown ahead of the time range. */
  label?: LocalizedText;
}

export interface DayHours {
  /** English weekday name — an internal matching key, never localized (see
   *  lib/hours.ts). */
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  /** Empty = closed all day. */
  periods: HoursPeriod[];
}

export interface PrivateDiningSpace {
  slug: string;
  name: LocalizedText;
  capacityMin: number;
  capacityMax: number;
  description: LocalizedText;
  features: LocalizedText[];
}
