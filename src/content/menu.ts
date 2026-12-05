import type { MenuCategory } from "./types";

// The ALKEIF two-month soft-opening menu (food, drinks, hookah by Mazaya), as
// supplied by the client. Single source of truth: the /menu page, the homepage
// preview, the sticky category tabs and the schema.org Menu markup all read
// from here — edit dishes and prices in this file only.
//
// English wording and prices are exactly as supplied. The Arabic text is a
// translation of that wording (names with no Arabic equivalent are
// transliterated) and should be reviewed by a native speaker before launch.
// Prices are US dollars, excluding tax; formatting lives in src/lib/price.ts.
export const menuCategories: MenuCategory[] = [
  // ── Food ──────────────────────────────────────────────────────────────
  {
    slug: "small-bites",
    name: { en: "Small Bites" },
    items: [
      {
        slug: "house-fries",
        name: { en: "House Fries" },
        description: { en: "Crispy fries, sea salt, garlic aioli" },
        price: 12.05,
      },
      {
        slug: "loaded-fries",
        name: { en: "Loaded Fries" },
        description: { en: "Cheese sauce, scallions, house sauce" },
        price: 19.75,
      },
      {
        slug: "mozzarella-sticks",
        name: { en: "Mozzarella Sticks" },
        description: { en: "Served with marinara sauce" },
        price: 18.65,
      },
      {
        slug: "chicken-wings",
        name: { en: "Chicken Wings (8)" },
        description: { en: "Choice of Buffalo or BBQ sauce" },
        price: 21.95,
        featured: true,
      },
    ],
  },
  {
    slug: "burgers",
    name: { en: "Burgers" },
    items: [
      {
        slug: "classic-beef-burger",
        name: { en: "Classic Beef Burger" },
        description: {
          en: "Cheddar, lettuce, tomato, pickles, house sauce; served with fries",
        },
        price: 25.25,
        featured: true,
      },
      {
        slug: "crispy-chicken-burger",
        name: { en: "Crispy Chicken Burger" },
        description: {
          en: "Lettuce, pickles, spicy mayo; served with fries",
        },
        price: 24.15,
      },
    ],
  },
  {
    slug: "italian",
    name: { en: "Italian" },
    items: [
      {
        slug: "chicken-alfredo",
        name: { en: "Chicken Alfredo" },
        description: {
          en: "Fettuccine, parmesan cream sauce, grilled chicken",
        },
        price: 28.55,
        featured: true,
      },
      {
        slug: "penne-arrabbiata",
        name: { en: "Penne Arrabbiata" },
        description: { en: "Tomato, garlic, chili, basil" },
        price: 21.95,
      },
    ],
  },
  {
    slug: "salads",
    name: { en: "Salads" },
    items: [
      {
        slug: "caesar-salad",
        name: { en: "Caesar Salad" },
        description: {
          en: "Romaine, parmesan, croutons, Caesar dressing",
        },
        price: 19.75,
      },
      {
        slug: "greek-salad",
        name: { en: "Greek Salad" },
        description: {
          en: "Cucumber, tomato, feta, olives, oregano",
        },
        price: 20.85,
      },
    ],
  },
  {
    slug: "sharing-platters",
    name: { en: "Sharing Platters" },
    items: [
      {
        slug: "fruit-platter",
        name: { en: "Fruit Platter" },
        description: { en: "Seasonal fruit selection to share" },
        price: 29.65,
      },
      {
        slug: "watermelon-white-cheese",
        name: { en: "Watermelon & White Cheese" },
        description: { en: "Chilled watermelon with white cheese" },
        price: 21.95,
      },
    ],
  },
  {
    slug: "desserts",
    name: { en: "Desserts" },
    items: [
      {
        slug: "cheesecake",
        name: { en: "Cheesecake" },
        description: { en: "Classic creamy cheesecake slice" },
        price: 14.25,
      },
      {
        slug: "tiramisu",
        name: { en: "Tiramisu" },
        description: { en: "Coffee and mascarpone dessert" },
        price: 15.35,
      },
      {
        slug: "brownie-ice-cream",
        name: { en: "Brownie & Ice Cream" },
        description: { en: "Warm brownie with vanilla ice cream" },
        price: 15.35,
      },
      {
        slug: "chocolate-lava-cake",
        name: { en: "Chocolate Lava Cake" },
        description: { en: "Warm cake with a molten center" },
        price: 16.45,
        featured: true,
      },
    ],
  },

  // ── Drinks ────────────────────────────────────────────────────────────
  {
    slug: "hot-coffee",
    name: { en: "Hot Coffee & More" },
    items: [
      { slug: "espresso", name: { en: "Espresso" }, price: 7.3 },
      { slug: "double-espresso", name: { en: "Double Espresso" }, price: 9.4 },
      { slug: "americano", name: { en: "Americano" }, price: 8.35 },
      { slug: "cappuccino", name: { en: "Cappuccino" }, price: 9.4 },
      { slug: "cafe-latte", name: { en: "Café Latte" }, price: 9.4 },
      { slug: "flat-white", name: { en: "Flat White" }, price: 9.4 },
      { slug: "mocha", name: { en: "Mocha" }, price: 10.45 },
      { slug: "caramel-macchiato", name: { en: "Caramel Macchiato" }, price: 10.45 },
      { slug: "spanish-latte", name: { en: "Spanish Latte" }, price: 11.5 },
      { slug: "cortado", name: { en: "Cortado" }, price: 8.35 },
      { slug: "hot-chocolate", name: { en: "Hot Chocolate" }, price: 9.4 },
      { slug: "arabic-coffee", name: { en: "Arabic Coffee" }, price: 10.45 },
      { slug: "hot-tea", name: { en: "Hot Tea" }, price: 9.4 },
      { slug: "matcha-latte", name: { en: "Matcha Latte" }, price: 10.45 },
    ],
  },
  {
    slug: "iced-coffee",
    name: { en: "Iced Coffee" },
    items: [
      { slug: "iced-americano", name: { en: "Iced Americano" }, price: 9.4 },
      { slug: "iced-latte", name: { en: "Iced Latte" }, price: 10.45 },
      { slug: "iced-mocha", name: { en: "Iced Mocha" }, price: 11.5 },
      { slug: "iced-spanish-latte", name: { en: "Iced Spanish Latte" }, price: 12.55 },
      { slug: "iced-caramel-macchiato", name: { en: "Iced Caramel Macchiato" }, price: 11.5 },
      { slug: "vanilla-iced-latte", name: { en: "Vanilla Iced Latte" }, price: 11.5 },
      { slug: "caramel-iced-latte", name: { en: "Caramel Iced Latte" }, price: 11.5 },
      { slug: "iced-matcha-latte", name: { en: "Iced Matcha Latte" }, price: 11.5 },
    ],
  },
  {
    slug: "refreshers",
    name: { en: "Refreshers" },
    items: [
      { slug: "fresh-lemon-mint", name: { en: "Fresh Lemon Mint" }, price: 12.55 },
      { slug: "fresh-lemonade", name: { en: "Fresh Lemonade" }, price: 10.45 },
      { slug: "soft-drinks", name: { en: "Soft Drinks" }, price: 7.3 },
      { slug: "water", name: { en: "Still or Sparkling Water" }, price: 7.3 },
    ],
  },
  {
    slug: "fruit-blends",
    name: { en: "Fruit Blends" },
    items: [
      { slug: "strawberry-banana", name: { en: "Strawberry Banana" }, price: 14.65 },
      { slug: "mango", name: { en: "Mango" }, price: 13.6 },
      { slug: "mixed-berry", name: { en: "Mixed Berry" }, price: 14.65 },
      { slug: "pineapple", name: { en: "Pineapple" }, price: 13.6 },
      { slug: "peach", name: { en: "Peach" }, price: 13.6 },
      { slug: "strawberry", name: { en: "Strawberry" }, price: 13.6 },
    ],
  },

  // ── Hookah ────────────────────────────────────────────────────────────
  {
    slug: "hookah",
    name: { en: "Hookah by Mazaya" },
    items: [
      { slug: "mazaya-hookah", name: { en: "Mazaya Hookah" }, price: 39.99 },
      { slug: "alkeif-mix", name: { en: "Alkeif Mix" }, price: 59.99 },
      { slug: "vip-mix", name: { en: "VIP Mix" }, price: 79.99 },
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
  },
];
