import type { LocalizedText, PrivateDiningSpace } from "./types";

// PLACEHOLDER — pending real room names/capacities/pricing model (PRD
// Section 40, OQ-05: fixed packages vs. fully custom/quote-based).
//
// Capacities are contiguous on purpose (8–14, 15–40, 41–150): every group
// size from 8 (where the reservation form starts steering guests to private
// dining) up to 150 has exactly one room, with no gap and no overlap — the
// 8–150 range quoted across the site (metadata, homepage, FAQ) is literally
// true.
export const privateDiningSpaces: PrivateDiningSpace[] = [
  {
    slug: "the-majlis-room",
    name: { en: "The Majlis Room", ar: "قاعة المجلس" },
    capacityMin: 15,
    capacityMax: 40,
    description: {
      en: "A dedicated private room off the main dining room with its own entrance, views into the open kitchen, and a custom menu built with our chef — named for the traditional gathering room built for unhurried hosting.",
      ar: "قاعة خاصة مستقلة عن صالة الطعام الرئيسية، بمدخل خاص بها، وإطلالة على المطبخ المفتوح، وقائمة مُعدّة بالتعاون مع شيفنا — سُمّيت تيمنًا بالمجلس التقليدي، مكان الضيافة الهادئة بلا استعجال.",
    },
    features: [
      { en: "Dedicated service staff", ar: "طاقم خدمة مخصص" },
      { en: "AV & presentation screen", ar: "شاشة عرض ووسائل سمعية وبصرية" },
      { en: "Customizable menu", ar: "قائمة قابلة للتخصيص" },
      { en: "Wine pairing available", ar: "إمكانية تنسيق النبيذ" },
    ],
  },
  {
    slug: "the-alcove",
    name: { en: "The Alcove", ar: "الزاوية الخاصة" },
    capacityMin: 8,
    capacityMax: 14,
    description: {
      en: "A semi-private alcove adjacent to the main room — full menu access with a quieter, more intimate setting for smaller groups.",
      ar: "زاوية شبه خاصة ملاصقة للصالة الرئيسية — بإمكانية الوصول الكامل للقائمة، وأجواء أكثر هدوءًا وحميمية للمجموعات الصغيرة.",
    },
    features: [
      { en: "Semi-private", ar: "شبه خاصة" },
      { en: "Full à la carte menu", ar: "قائمة كاملة عند الطلب" },
      { en: "Ideal for business dinners", ar: "مثالية لعشاء العمل" },
    ],
  },
  {
    slug: "full-buyout",
    name: { en: "Full Restaurant Buyout", ar: "حجز المطعم بالكامل" },
    capacityMin: 41,
    capacityMax: 150,
    description: {
      en: "The entire restaurant, exclusively yours — for launches, celebrations, and large corporate events. Fully custom menu, bar, and floor plan.",
      ar: "المطعم بأكمله حصريًا لكم — لإطلاق المنتجات، الاحتفالات، والفعاليات المؤسسية الكبرى. قائمة، بار، وتوزيع مساحة مُصمَّمة بالكامل حسب رغبتكم.",
    },
    features: [
      { en: "Exclusive full-restaurant access", ar: "وصول حصري لكامل المطعم" },
      { en: "Custom menu & bar program", ar: "قائمة طعام ومشروبات مخصصة" },
      { en: "Dedicated event lead", ar: "منسّق فعاليات مخصص" },
      { en: "Buyout pricing — quote-based", ar: "التسعير حسب الطلب" },
    ],
  },
];

export const privateDiningPackagesNote: LocalizedText = {
  en: "The rooms and capacities above are illustrative starting points; final pricing is quote-based on menu, beverage program, and date. Ask about seasonal tasting menus for groups.",
  ar: "القاعات والسعات المعروضة أعلاه نقاط انطلاق توضيحية؛ السعر النهائي يُحدَّد حسب القائمة، برنامج المشروبات، والتاريخ. اسألونا عن قوائم التذوق الموسمية للمجموعات.",
};
