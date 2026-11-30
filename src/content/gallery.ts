import type { GalleryImage } from "./types";

// PLACEHOLDER — pending real photography/videography (PRD Section 40, OQ-06).
// Each entry renders as an art-directed gradient placeholder tile (see
// Media component) rather than stock photography, per Section 1.2
// ("not a WordPress theme with stock photography").
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    category: "Interior",
    caption: { en: "Main Dining Room", ar: "صالة الطعام الرئيسية" },
    alt: {
      en: "The main dining room with low ambient lighting and warm brass-toned accents.",
      ar: "صالة الطعام الرئيسية بإضاءة خافتة ولمسات نحاسية دافئة.",
    },
    tone: "warm",
  },
  {
    id: "g2",
    category: "Food",
    caption: { en: "Chicken Alfredo", ar: "ألفريدو بالدجاج" },
    alt: {
      en: "Fettuccine in parmesan cream sauce with grilled chicken.",
      ar: "فيتوتشيني بصلصة كريمة البارميزان مع دجاج مشوي.",
    },
    tone: "deep",
  },
  {
    id: "g3",
    category: "Bar",
    caption: { en: "The Lounge Bar", ar: "بار اللاونج" },
    alt: {
      en: "The lounge bar at ALKEIF with backlit spirits shelving.",
      ar: "بار اللاونج في ALKEIF برفوف مشروبات مضاءة من الخلف.",
    },
    tone: "cool",
  },
  {
    id: "g4",
    category: "Interior",
    caption: { en: "The Chef's Table", ar: "طاولة الشيف" },
    alt: {
      en: "The chef's table overlooking the open kitchen.",
      ar: "طاولة الشيف المطلّة على المطبخ المفتوح.",
    },
    tone: "deep",
  },
  {
    id: "g5",
    category: "Food",
    caption: { en: "Classic Beef Burger", ar: "برغر اللحم الكلاسيكي" },
    alt: {
      en: "Beef burger with cheddar, lettuce, tomato, pickles and house sauce, served with fries.",
      ar: "برغر لحم بالشيدر والخس والطماطم والمخلل وصلصة البيت، يُقدَّم مع البطاطس.",
    },
    tone: "warm",
  },
  {
    id: "g6",
    category: "Exterior",
    caption: { en: "Strip-Facing Entrance", ar: "المدخل المُطل على الستريب" },
    alt: {
      en: "The Strip-facing entrance at dusk.",
      ar: "المدخل المُطل على الستريب عند الغسق.",
    },
    tone: "cool",
  },
  {
    id: "g7",
    category: "Interior",
    caption: { en: "Private Room", ar: "القاعة الخاصة" },
    alt: {
      en: "The private dining room set for a group of twelve.",
      ar: "قاعة الضيافة الخاصة مُجهّزة لمجموعة من اثني عشر ضيفًا.",
    },
    tone: "warm",
  },
  {
    id: "g8",
    category: "Food",
    caption: { en: "Chocolate Lava Cake", ar: "كيكة الشوكولاتة السائلة" },
    alt: {
      en: "Warm chocolate cake with a molten center.",
      ar: "كيكة شوكولاتة دافئة بقلب ذائب.",
    },
    tone: "deep",
  },
  {
    id: "g9",
    category: "Events",
    caption: { en: "Chef's Table Dinner", ar: "عشاء طاولة الشيف" },
    alt: {
      en: "Guests seated at a private chef's table event.",
      ar: "ضيوف جالسون في فعالية خاصة على طاولة الشيف.",
    },
    tone: "warm",
  },
  {
    id: "g10",
    category: "Bar",
    caption: { en: "Hookah by Mazaya", ar: "الشيشة من مزايا" },
    alt: {
      en: "A Mazaya hookah served in the ALKEIF lounge.",
      ar: "شيشة مزايا تُقدَّم في لاونج الكيف.",
    },
    tone: "deep",
  },
  {
    id: "g11",
    category: "Interior",
    caption: { en: "The Open Kitchen", ar: "المطبخ المفتوح" },
    alt: {
      en: "The open kitchen at the center of the dining room.",
      ar: "المطبخ المفتوح في قلب صالة الطعام.",
    },
    tone: "warm",
  },
  {
    id: "g12",
    category: "Exterior",
    caption: { en: "Skyline Terrace", ar: "تراس الأفق" },
    alt: {
      en: "The skyline terrace overlooking the Strip at night.",
      ar: "تراس الأفق المُطل على الستريب ليلًا.",
    },
    tone: "cool",
  },
];

export const galleryCategories = ["All", "Food", "Interior", "Exterior", "Bar", "Events"] as const;
