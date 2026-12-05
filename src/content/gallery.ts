import type { GalleryImage } from "./types";

// PLACEHOLDER — pending real photography/videography (PRD Section 40, OQ-06).
// Each entry renders as an art-directed gradient placeholder tile (see
// Media component) rather than stock photography, per Section 1.2
// ("not a WordPress theme with stock photography").
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    category: "Interior",
    caption: { en: "Main Dining Room" },
    alt: {
      en: "The main dining room with low ambient lighting and warm brass-toned accents.",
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
    caption: { en: "The Lounge Bar" },
    alt: {
      en: "The lounge bar at ALKEIF with backlit spirits shelving.",
    },
    tone: "cool",
  },
  {
    id: "g4",
    category: "Interior",
    caption: { en: "The Chef's Table" },
    alt: {
      en: "The chef's table overlooking the open kitchen.",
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
    category: "Interior",
    caption: { en: "Private Room" },
    alt: {
      en: "The private dining room set for a group of twelve.",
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
    caption: { en: "The Open Kitchen" },
    alt: {
      en: "The open kitchen at the center of the dining room.",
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
