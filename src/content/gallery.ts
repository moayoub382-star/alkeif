import type { GalleryImage } from "./types";

// Gallery entries. Interior entries g1, g3, g4, g7 and g11 show real photos of
// ALKEIF (see content/media.ts); the rest are still placeholders and render
// an on-brand design tile until their photos are supplied.
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    category: "Interior",
    caption: { en: "Main Dining Room" },
    alt: {
      en: "The ALKEIF dining room with the illuminated ALKEIF sign, patterned chairs, round marble tables and gold table lamps.",
    },
    tone: "warm",
  },
  {
    id: "g2",
    category: "Food",
    caption: { en: "Chicken Alfredo" },
    alt: {
      en: "Fettuccine in parmesan cream sauce with grilled chicken.",
    },
    tone: "deep",
  },
  {
    id: "g3",
    category: "Bar",
    caption: { en: "The Bar" },
    alt: {
      en: "The ALKEIF bar with backlit shelves, crystal pendant lights and a marble table in the foreground.",
    },
    tone: "cool",
  },
  {
    id: "g4",
    category: "Interior",
    caption: { en: "Lounge Seating" },
    alt: {
      en: "A lounge corner with cream armchairs around a marble table, gold accents and a backlit marble wall.",
    },
    tone: "deep",
  },
  {
    id: "g5",
    category: "Food",
    caption: { en: "Classic Beef Burger" },
    alt: {
      en: "Beef burger with cheddar, lettuce, tomato, pickles and house sauce, served with fries.",
    },
    tone: "warm",
  },
  {
    id: "g6",
    category: "Exterior",
    caption: { en: "Entrance" },
    alt: {
      en: "The restaurant entrance at dusk.",
    },
    tone: "cool",
  },
  {
    id: "g7",
    category: "Bar",
    caption: { en: "Bar-Side Table" },
    alt: {
      en: "A marble table by the bar with a gold lamp and the ALKEIF menu card.",
    },
    tone: "warm",
  },
  {
    id: "g8",
    category: "Food",
    caption: { en: "Chocolate Lava Cake" },
    alt: {
      en: "Warm chocolate cake with a molten center.",
    },
    tone: "deep",
  },
  {
    id: "g9",
    category: "Events",
    caption: { en: "Chef's Table Dinner" },
    alt: {
      en: "Guests seated at a private chef's table event.",
    },
    tone: "warm",
  },
  {
    id: "g10",
    category: "Bar",
    caption: { en: "Hookah by Mazaya" },
    alt: {
      en: "A Mazaya hookah served in the ALKEIF lounge.",
    },
    tone: "deep",
  },
  {
    id: "g11",
    category: "Interior",
    caption: { en: "The Dining Room" },
    alt: {
      en: "The ALKEIF dining room with booths along a black-marble wall, patterned chairs and warm lighting.",
    },
    tone: "warm",
  },
  {
    id: "g12",
    category: "Exterior",
    caption: { en: "Skyline Terrace" },
    alt: {
      en: "The terrace at night.",
    },
    tone: "cool",
  },
];

export const galleryCategories = ["All", "Food", "Interior", "Exterior", "Bar", "Events"] as const;
