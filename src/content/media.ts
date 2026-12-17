/**
 * Every picture slot on the site, in one place.
 *
 * REAL, in use today — stills pulled from the client-supplied Las Vegas
 * aerial footage (lass.mp4, the same source as the hero video). They show
 * the city, so they are only used where the page is genuinely about Las
 * Vegas (the homepage's Experience and reservation scenes, the private
 * dining page's atmosphere). None of them is presented as the restaurant.
 *
 * REAL interior photography of ALKEIF (`interior` below) is used for the
 * Our Story image, several gallery slots and the homepage/Private Dining
 * backgrounds. Food and exterior photos are still PENDING: those slots are
 * `undefined` and render an on-brand design plate. To add one: drop the file
 * into /public/media and set the slot, e.g.
 * `gallery: { g2: { src: "/media/chicken-alfredo.jpg" } }`.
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

/** Real interior photographs of ALKEIF supplied by the client (1536×1024). */
export const interior = {
  bar: { src: "/media/alkeif-bar.jpg", position: "50% 55%" },
  barTable: { src: "/media/alkeif-bar-table.jpg", position: "55% 55%" },
  lounge: { src: "/media/alkeif-lounge.jpg", position: "55% 60%" },
  diningRoom: { src: "/media/alkeif-dining-room.jpg", position: "45% 45%" },
  diningRoom2: { src: "/media/alkeif-dining-room-2.jpg", position: "50% 50%" },
  diningRoom3: { src: "/media/alkeif-dining-room-3.jpg", position: "45% 45%" },
} satisfies Record<string, Photo>;

/**
 * Restaurant photography slots. A slot left `undefined` renders an on-brand
 * design plate until a real photo is added (food and exterior shots are
 * still pending).
 */
export const restaurant = {
  ourStory: {
    diningRoom: interior.diningRoom as Slot,
    chef: undefined as Slot,
  },
  /** Keyed by gallery image id from content/gallery.ts. */
  gallery: {
    g1: interior.diningRoom,
    g3: interior.bar,
    g4: interior.lounge,
    g7: interior.barTable,
    g11: interior.diningRoom2,
  } as Record<string, Slot>,
  /** Keyed by private dining space slug (no spaces listed at the moment). */
  spaces: {} as Record<string, Slot>,
};
