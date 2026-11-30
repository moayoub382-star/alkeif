/**
 * Every picture slot on the site, in one place.
 *
 * REAL, in use today — stills pulled from the client-supplied Las Vegas
 * aerial footage (lass.mp4, the same source as the hero video). They show
 * the city, so they are only used where the page is genuinely about Las
 * Vegas (the homepage's Experience and reservation scenes, the private
 * dining page's atmosphere). None of them is presented as the restaurant.
 *
 * PENDING — restaurant photography (food, interior, bar, hospitality) does
 * not exist yet. Each slot below is `undefined`, which renders an on-brand
 * design plate at the slot's final size, crop and motion. To go live with a
 * real photograph: drop the file into /public/media and set the slot's path,
 * e.g. `gallery: { g2: { src: "/media/shish-tawook.jpg" } }`. Nothing else
 * changes — no layout, no component edits.
 *
 * Recommended: landscape 2400×1600 (or wider) JPEG/WebP for wide slots,
 * 1600×2000 portrait for tall ones, exported at high quality — Next.js
 * generates the AVIF/WebP sizes.
 */

export interface Photo {
  src: string;
  /** Focal point for cropping, CSS object-position syntax. */
  position?: string;
}

/** Real stills (Las Vegas). */
export const vegas = {
  nightWide: { src: "/media/vegas-night-wide.jpg", position: "50% 55%" },
  parisTower: { src: "/media/vegas-paris-tower.jpg", position: "28% 40%" },
  orangeGlow: { src: "/media/vegas-orange.jpg", position: "35% 60%" },
  fountainNight: { src: "/media/vegas-fountain-night.jpg", position: "60% 50%" },
  stripNight: { src: "/media/vegas-strip-night.jpg", position: "45% 50%" },
} satisfies Record<string, Photo>;

type Slot = Photo | undefined;

/**
 * Restaurant photography — fill these as real photographs arrive. Only slots
 * that a page actually renders are listed: the Our Story page, the Gallery
 * (and its lightbox) and the Private Dining spaces. The homepage and the Menu
 * are type-led on purpose and carry no restaurant photography slots.
 */
export const restaurant = {
  ourStory: {
    diningRoom: undefined as Slot,
    chef: undefined as Slot,
  },
  /** Keyed by gallery image id from content/gallery.ts. */
  gallery: {} as Record<string, Slot>,
  /** Keyed by private dining space slug from content/private-dining.ts. */
  spaces: {} as Record<string, Slot>,
};
