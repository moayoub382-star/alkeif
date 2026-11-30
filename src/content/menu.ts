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
    name: { en: "Small Bites", ar: "مقبلات خفيفة" },
    items: [
      {
        slug: "house-fries",
        name: { en: "House Fries", ar: "بطاطس البيت" },
        description: { en: "Crispy fries, sea salt, garlic aioli", ar: "بطاطس مقرمشة، ملح البحر، أيولي بالثوم" },
        price: 12.05,
      },
      {
        slug: "loaded-fries",
        name: { en: "Loaded Fries", ar: "بطاطس محمّلة" },
        description: { en: "Cheese sauce, scallions, house sauce", ar: "صلصة الجبن، بصل أخضر، صلصة البيت" },
        price: 19.75,
      },
      {
        slug: "mozzarella-sticks",
        name: { en: "Mozzarella Sticks", ar: "أصابع الموزاريلا" },
        description: { en: "Served with marinara sauce", ar: "تُقدَّم مع صلصة المارينارا" },
        price: 18.65,
      },
      {
        slug: "chicken-wings",
        name: { en: "Chicken Wings (8)", ar: "أجنحة الدجاج (8)" },
        description: { en: "Choice of Buffalo or BBQ sauce", ar: "اختيارك من صلصة بافلو أو باربكيو" },
        price: 21.95,
        featured: true,
      },
    ],
  },
  {
    slug: "burgers",
    name: { en: "Burgers", ar: "البرغر" },
    items: [
      {
        slug: "classic-beef-burger",
        name: { en: "Classic Beef Burger", ar: "برغر اللحم الكلاسيكي" },
        description: {
          en: "Cheddar, lettuce, tomato, pickles, house sauce; served with fries",
          ar: "شيدر، خس، طماطم، مخلل، صلصة البيت؛ يُقدَّم مع البطاطس",
        },
        price: 25.25,
        featured: true,
      },
      {
        slug: "crispy-chicken-burger",
        name: { en: "Crispy Chicken Burger", ar: "برغر الدجاج المقرمش" },
        description: {
          en: "Lettuce, pickles, spicy mayo; served with fries",
          ar: "خس، مخلل، مايونيز حار؛ يُقدَّم مع البطاطس",
        },
        price: 24.15,
      },
    ],
  },
  {
    slug: "italian",
    name: { en: "Italian", ar: "الإيطالي" },
    items: [
      {
        slug: "chicken-alfredo",
        name: { en: "Chicken Alfredo", ar: "ألفريدو بالدجاج" },
        description: {
          en: "Fettuccine, parmesan cream sauce, grilled chicken",
          ar: "فيتوتشيني، صلصة كريمة البارميزان، دجاج مشوي",
        },
        price: 28.55,
        featured: true,
      },
      {
        slug: "penne-arrabbiata",
        name: { en: "Penne Arrabbiata", ar: "بيني أرابياتا" },
        description: { en: "Tomato, garlic, chili, basil", ar: "طماطم، ثوم، فلفل حار، ريحان" },
        price: 21.95,
      },
    ],
  },
  {
    slug: "salads",
    name: { en: "Salads", ar: "السلطات" },
    items: [
      {
        slug: "caesar-salad",
        name: { en: "Caesar Salad", ar: "سلطة سيزر" },
        description: {
          en: "Romaine, parmesan, croutons, Caesar dressing",
          ar: "خس روماني، بارميزان، خبز محمّص، صلصة سيزر",
        },
        price: 19.75,
      },
      {
        slug: "greek-salad",
        name: { en: "Greek Salad", ar: "سلطة يونانية" },
        description: {
          en: "Cucumber, tomato, feta, olives, oregano",
          ar: "خيار، طماطم، جبن فيتا، زيتون، أوريغانو",
        },
        price: 20.85,
      },
    ],
  },
  {
    slug: "sharing-platters",
    name: { en: "Sharing Platters", ar: "أطباق للمشاركة" },
    items: [
      {
        slug: "fruit-platter",
        name: { en: "Fruit Platter", ar: "طبق الفواكه" },
        description: { en: "Seasonal fruit selection to share", ar: "تشكيلة من فواكه الموسم للمشاركة" },
        price: 29.65,
      },
      {
        slug: "watermelon-white-cheese",
        name: { en: "Watermelon & White Cheese", ar: "بطيخ وجبنة بيضاء" },
        description: { en: "Chilled watermelon with white cheese", ar: "بطيخ مثلّج مع الجبنة البيضاء" },
        price: 21.95,
      },
    ],
  },
  {
    slug: "desserts",
    name: { en: "Desserts", ar: "الحلويات" },
    items: [
      {
        slug: "cheesecake",
        name: { en: "Cheesecake", ar: "تشيز كيك" },
        description: { en: "Classic creamy cheesecake slice", ar: "شريحة تشيز كيك كريمية كلاسيكية" },
        price: 14.25,
      },
      {
        slug: "tiramisu",
        name: { en: "Tiramisu", ar: "تيراميسو" },
        description: { en: "Coffee and mascarpone dessert", ar: "حلوى القهوة والماسكاربوني" },
        price: 15.35,
      },
      {
        slug: "brownie-ice-cream",
        name: { en: "Brownie & Ice Cream", ar: "براوني وآيس كريم" },
        description: { en: "Warm brownie with vanilla ice cream", ar: "براوني دافئ مع آيس كريم الفانيليا" },
        price: 15.35,
      },
      {
        slug: "chocolate-lava-cake",
        name: { en: "Chocolate Lava Cake", ar: "كيكة الشوكولاتة السائلة" },
        description: { en: "Warm cake with a molten center", ar: "كيكة دافئة بقلب ذائب" },
        price: 16.45,
        featured: true,
      },
    ],
  },

  // ── Drinks ────────────────────────────────────────────────────────────
  {
    slug: "hot-coffee",
    name: { en: "Hot Coffee & More", ar: "القهوة الساخنة والمزيد" },
    items: [
      { slug: "espresso", name: { en: "Espresso", ar: "إسبريسو" }, price: 7.3 },
      { slug: "double-espresso", name: { en: "Double Espresso", ar: "إسبريسو مزدوج" }, price: 9.4 },
      { slug: "americano", name: { en: "Americano", ar: "أمريكانو" }, price: 8.35 },
      { slug: "cappuccino", name: { en: "Cappuccino", ar: "كابتشينو" }, price: 9.4 },
      { slug: "cafe-latte", name: { en: "Café Latte", ar: "كافيه لاتيه" }, price: 9.4 },
      { slug: "flat-white", name: { en: "Flat White", ar: "فلات وايت" }, price: 9.4 },
      { slug: "mocha", name: { en: "Mocha", ar: "موكا" }, price: 10.45 },
      { slug: "caramel-macchiato", name: { en: "Caramel Macchiato", ar: "كراميل ماكياتو" }, price: 10.45 },
      { slug: "spanish-latte", name: { en: "Spanish Latte", ar: "سبانش لاتيه" }, price: 11.5 },
      { slug: "cortado", name: { en: "Cortado", ar: "كورتادو" }, price: 8.35 },
      { slug: "hot-chocolate", name: { en: "Hot Chocolate", ar: "شوكولاتة ساخنة" }, price: 9.4 },
      { slug: "arabic-coffee", name: { en: "Arabic Coffee", ar: "قهوة عربية" }, price: 10.45 },
      { slug: "hot-tea", name: { en: "Hot Tea", ar: "شاي ساخن" }, price: 9.4 },
      { slug: "matcha-latte", name: { en: "Matcha Latte", ar: "ماتشا لاتيه" }, price: 10.45 },
    ],
  },
  {
    slug: "iced-coffee",
    name: { en: "Iced Coffee", ar: "القهوة المثلّجة" },
    items: [
      { slug: "iced-americano", name: { en: "Iced Americano", ar: "أمريكانو مثلّج" }, price: 9.4 },
      { slug: "iced-latte", name: { en: "Iced Latte", ar: "لاتيه مثلّج" }, price: 10.45 },
      { slug: "iced-mocha", name: { en: "Iced Mocha", ar: "موكا مثلّجة" }, price: 11.5 },
      { slug: "iced-spanish-latte", name: { en: "Iced Spanish Latte", ar: "سبانش لاتيه مثلّج" }, price: 12.55 },
      { slug: "iced-caramel-macchiato", name: { en: "Iced Caramel Macchiato", ar: "كراميل ماكياتو مثلّج" }, price: 11.5 },
      { slug: "vanilla-iced-latte", name: { en: "Vanilla Iced Latte", ar: "لاتيه مثلّج بالفانيليا" }, price: 11.5 },
      { slug: "caramel-iced-latte", name: { en: "Caramel Iced Latte", ar: "لاتيه مثلّج بالكراميل" }, price: 11.5 },
      { slug: "iced-matcha-latte", name: { en: "Iced Matcha Latte", ar: "ماتشا لاتيه مثلّج" }, price: 11.5 },
    ],
  },
  {
    slug: "refreshers",
    name: { en: "Refreshers", ar: "المنعشات" },
    items: [
      { slug: "fresh-lemon-mint", name: { en: "Fresh Lemon Mint", ar: "ليمون بالنعناع طازج" }, price: 12.55 },
      { slug: "fresh-lemonade", name: { en: "Fresh Lemonade", ar: "ليموناضة طازجة" }, price: 10.45 },
      { slug: "soft-drinks", name: { en: "Soft Drinks", ar: "مشروبات غازية" }, price: 7.3 },
      { slug: "water", name: { en: "Still or Sparkling Water", ar: "مياه عادية أو غازية" }, price: 7.3 },
    ],
  },
  {
    slug: "fruit-blends",
    name: { en: "Fruit Blends", ar: "خلطات الفواكه" },
    items: [
      { slug: "strawberry-banana", name: { en: "Strawberry Banana", ar: "فراولة وموز" }, price: 14.65 },
      { slug: "mango", name: { en: "Mango", ar: "مانجو" }, price: 13.6 },
      { slug: "mixed-berry", name: { en: "Mixed Berry", ar: "توت مشكّل" }, price: 14.65 },
      { slug: "pineapple", name: { en: "Pineapple", ar: "أناناس" }, price: 13.6 },
      { slug: "peach", name: { en: "Peach", ar: "خوخ" }, price: 13.6 },
      { slug: "strawberry", name: { en: "Strawberry", ar: "فراولة" }, price: 13.6 },
    ],
  },

  // ── Hookah ────────────────────────────────────────────────────────────
  {
    slug: "hookah",
    name: { en: "Hookah by Mazaya", ar: "الشيشة من مزايا" },
    items: [
      { slug: "mazaya-hookah", name: { en: "Mazaya Hookah", ar: "شيشة مزايا" }, price: 39.99 },
      { slug: "alkeif-mix", name: { en: "Alkeif Mix", ar: "خلطة الكيف" }, price: 59.99 },
      { slug: "vip-mix", name: { en: "VIP Mix", ar: "خلطة VIP" }, price: 79.99 },
    ],
    list: {
      title: { en: "Mazaya Flavors", ar: "نكهات مزايا" },
      items: [
        { en: "Two Apples Max", ar: "تفاحتين ماكس" },
        { en: "Two Apples Bahraini", ar: "تفاحتين بحريني" },
        { en: "Mint", ar: "نعناع" },
        { en: "Iced Mint", ar: "نعناع مثلّج" },
        { en: "Lemon with Mint", ar: "ليمون بالنعناع" },
        { en: "Orange with Mint", ar: "برتقال بالنعناع" },
        { en: "Gum with Mint", ar: "علكة بالنعناع" },
        { en: "Mastic Gum", ar: "علكة المستكة" },
        { en: "Gum with Cinnamon", ar: "علكة بالقرفة" },
        { en: "Watermelon", ar: "بطيخ" },
        { en: "Blueberry Exotica", ar: "بلوبيري إكزوتيكا" },
        { en: "Grape", ar: "عنب" },
        { en: "Strawberry", ar: "فراولة" },
        { en: "Cherry", ar: "كرز" },
        { en: "Kiwi with Lemon", ar: "كيوي بالليمون" },
        { en: "Peach", ar: "خوخ" },
        { en: "Mango", ar: "مانجو" },
        { en: "Melon", ar: "شمام" },
        { en: "Orange Cream", ar: "أورنج كريم" },
        { en: "English Mix", ar: "إنجلش ميكس" },
        { en: "Killer Queen", ar: "كيلر كوين" },
        { en: "Ruby Crush", ar: "روبي كراش" },
        { en: "Love", ar: "لوف" },
        { en: "Sweet Blue", ar: "سويت بلو" },
      ],
    },
  },
];
