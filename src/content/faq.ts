import type { FaqItem } from "./types";

export const faqItems: FaqItem[] = [
  {
    question: {
      en: "Do I need a reservation, or are walk-ins welcome?",
      ar: "هل أحتاج لحجز مسبق، أم يمكن الحضور مباشرة؟",
    },
    answer: {
      en: "Reservations are recommended, especially Thursday through Sunday. Walk-ins are welcome at the bar as space allows.",
      ar: "يُنصح بالحجز المسبق، خصوصًا من الخميس إلى الأحد. الحضور المباشر مُرحَّب به عند البار حسب توفر المساحة.",
    },
    href: "/reservations",
    linkLabel: { en: "Reserve a table", ar: "احجز طاولة" },
  },
  {
    question: { en: "Is there a dress code?", ar: "هل هناك قواعد للباس؟" },
    answer: {
      en: "We suggest smart casual to upscale attire. We don't require jackets, but most guests dress for the occasion.",
      ar: "نقترح إطلالة أنيقة إلى راقية. لا نشترط ارتداء السترة، لكن معظم ضيوفنا يتأنّقون لتناسب الأجواء.",
    },
  },
  {
    question: {
      en: "Can you accommodate dietary restrictions and allergies?",
      ar: "هل يمكنكم تلبية الاحتياجات الغذائية الخاصة والحساسية؟",
    },
    answer: {
      en: "Yes. Please note allergies or dietary needs when booking, or let your server know at the table.",
      ar: "نعم. يرجى ذكر أي حساسية أو احتياج غذائي عند الحجز، أو إبلاغ النادل عند الطاولة.",
    },
    href: "/menu",
    linkLabel: { en: "View the menu", ar: "استعرض القائمة" },
  },
  {
    question: {
      en: "Do you have private dining or event space?",
      ar: "هل لديكم قاعات للضيافة الخاصة أو الفعاليات؟",
    },
    answer: {
      en: "Yes — we host private events and group gatherings. Tell us about your plans through our private dining inquiry form and our team will follow up.",
      ar: "نعم — نستضيف المناسبات الخاصة والتجمعات الجماعية. أخبرونا عن خططكم عبر نموذج استفسار الضيافة الخاصة وسيتواصل معكم فريقنا.",
    },
    href: "/private-dining",
    linkLabel: { en: "Explore private dining", ar: "استكشف الضيافة الخاصة" },
  },
  {
    question: { en: "What is your cancellation policy?", ar: "ما هي سياسة الإلغاء لديكم؟" },
    answer: {
      en: "We ask for at least 4 hours' notice for parties of up to 6, and 48 hours' notice for parties of 7 or more, so we can offer the table to another guest.",
      ar: "نطلب إشعارًا مسبقًا بـ4 ساعات على الأقل للمجموعات حتى 6 أشخاص، و48 ساعة للمجموعات من 7 أشخاص فأكثر، لنتمكن من إتاحة الطاولة لضيف آخر.",
    },
  },
  {
    question: { en: "Can you accommodate a special occasion?", ar: "هل يمكنكم المساعدة في الاحتفال بمناسبة خاصة؟" },
    answer: {
      en: "Absolutely — note it when you book (birthday, anniversary, or other celebration) and let us know how we can celebrate with you. We're happy to arrange a personalized touch.",
      ar: "بالتأكيد — أخبرونا بذلك عند الحجز (عيد ميلاد، ذكرى سنوية، أو أي احتفال آخر) وكيف يمكننا الاحتفاء معكم. يسعدنا تجهيز لمسة خاصة تناسب مناسبتكم.",
    },
  },
  {
    question: { en: "Is the restaurant accessible?", ar: "هل المطعم مهيأ لذوي الاحتياجات الخاصة؟" },
    answer: {
      en: "Yes. The dining room, restrooms, and private dining spaces are all wheelchair accessible. Please let us know of any specific needs when booking so we can prepare.",
      ar: "نعم. صالة الطعام، دورات المياه، وقاعات الضيافة الخاصة جميعها مهيأة للكراسي المتحركة. يرجى إخبارنا بأي احتياج خاص عند الحجز لنكون مستعدين.",
    },
  },
];
