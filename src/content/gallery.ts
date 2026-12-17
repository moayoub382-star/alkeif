import type { GalleryImage } from "./types";

// Gallery entries — real photos of ALKEIF only (see content/media.ts).
// Add an entry here together with its photo slot when a new photo arrives.
export const galleryImages: GalleryImage[
  ] = [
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
    id: "g7",
    category: "Bar",
    caption: { en: "Bar-Side Table" },
    alt: {
      en: "A marble table by the bar with a gold lamp and the ALKEIF menu card.",
    },
    tone: "warm",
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
];

/** Filter tabs: "All" plus only the categories that currently have photos. */
export const galleryCategories = ["All", "Interior", "Bar"] as const;
