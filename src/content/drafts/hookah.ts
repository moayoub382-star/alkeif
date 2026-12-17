import type { MenuCategory } from "../types";

/**
 * DRAFT — NOT SHOWN ON THE SITE (nothing imports this file).
 *
 * Hookah content is on hold until the hookah licence is issued. To restore:
 *  1. Menu: add `hookahCategory` back to the end of `menuCategories` in
 *     src/content/menu.ts.
 *  2. Copy: put the strings in `hookahCopy` back where each note says.
 *  3. Google Business Profile: add the "Hookah bar" category/attribute.
 */
export const hookahCategory: MenuCategory = {
    slug: "hookah",
    name: { en: "Hookah by Mazaya" },
    items: [
      { slug: "mazaya-hookah", name: { en: "Mazaya Hookah" }, price: 39.99 },
    ],
    list: {
      title: { en: "Mazaya Flavors" },
      items: [
        { en: "Two Apples Max" },
        { en: "Two Apples Bahraini" },
        { en: "Mint" },
        { en: "Iced Mint" },
        { en: "Lemon with Mint" },
        { en: "Orange with Mint" },
        { en: "Gum with Mint" },
        { en: "Mastic Gum" },
        { en: "Gum with Cinnamon" },
        { en: "Watermelon" },
        { en: "Blueberry Exotica" },
        { en: "Grape" },
        { en: "Strawberry" },
        { en: "Cherry" },
        { en: "Kiwi with Lemon" },
        { en: "Peach" },
        { en: "Mango" },
        { en: "Melon" },
        { en: "Orange Cream" },
        { en: "English Mix" },
        { en: "Killer Queen" },
        { en: "Ruby Crush" },
        { en: "Love" },
        { en: "Sweet Blue" },
      ],
    },
  };

/** Hookah wording removed from the live site, by location. */
export const hookahCopy = {
  "site.tagline": "Restaurant & hookah lounge in Las Vegas",
  "site.shortDescription":
    "Burgers, Italian pasta, salads, sharing platters, desserts, specialty coffee and fresh fruit blends — with Mazaya hookah and warm Arabian hospitality.",
  "footer.statement": "Las Vegas’ Premier Hookah Lounge & International Dining Experience.",
  "hero.eyebrow": "International Cuisine & Premium Hookah",
  "hero.description":
    "International cuisine, authentic Arabic and Mediterranean dishes, premium shisha, signature mocktails, and luxury vibes near the Las Vegas Strip.",
  "home.experience.statement": "Where Premium Hookah, International Cuisine, and Las\u00A0Vegas Nightlife Come Together.",
  "home.experience.hookah (pillar 03, between Cuisine and Hospitality; add \"hookah\" back to the pillars list in components/home/Experience.tsx)": {
    label: "Hookah",
    line: "Experience Premium Hookah, Exclusive Shisha Flavors, and Exceptional Service.",
  },
};
