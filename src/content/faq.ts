import type { FaqItem } from "./types";

export const faqItems: FaqItem[] = [
  {
    question: { en: "How late is Al Keif open?" },
    answer: { en: "We open at 6 PM every evening. Sunday through Friday we close at 1 AM the following morning. On Saturday we stay open until 2 AM." },
    href: "/location-contact",
    linkLabel: { en: "Get directions to 3650 S Jones Blvd, Suite 11" },
  },
  {
    question: { en: "What kind of food and drinks are on the menu?" },
    answer: { en: "Our international fusion menu includes sharing platters, burgers, pasta and desserts, alongside fresh coffee and handcrafted smoothies." },
    href: "/menu",
    linkLabel: { en: "Browse dishes and prices" },
  },
  {
    question: { en: "Can I watch a particular game?" },
    answer: { en: "Please check with us before you travel. Tell us the teams, date and kickoff time so we can confirm the game and seating availability." },
    href: "/events",
    linkLabel: { en: "Plan a game night" },
  },
  {
    question: {
      en: "Do I need a reservation, or are walk-ins welcome?",
    },
    answer: {
      en: "Reservations are recommended, especially Thursday through Sunday. Walk-ins are welcome in the lounge as space allows.",
    },
    href: "/reservations",
    linkLabel: { en: "Reserve a table" },
  },
  {
    question: { en: "Is there a dress code?" },
    answer: {
      en: "We suggest smart casual to upscale attire. We don't require jackets, but most guests dress for the occasion.",
    },
  },
  {
    question: {
      en: "Can you accommodate dietary restrictions and allergies?",
    },
    answer: {
      en: "Yes. Please note allergies or dietary needs when booking, or let your server know at the table.",
    },
    href: "/menu",
    linkLabel: { en: "View the menu" },
  },
  {
    question: {
      en: "Do you have private dining or event space?",
    },
    answer: {
      en: "Yes — we host private events and group gatherings. Tell us about your plans through our private dining inquiry form and our team will follow up.",
    },
    href: "/private-dining",
    linkLabel: { en: "Explore private dining" },
  },
  {
    question: { en: "What is your cancellation policy?" },
    answer: {
      en: "We ask for at least 4 hours' notice for parties of up to 6, and 48 hours' notice for parties of 7 or more, so we can offer the table to another guest.",
    },
  },
  {
    question: { en: "Can you accommodate a special occasion?" },
    answer: {
      en: "Absolutely — note it when you book (birthday, anniversary, or other celebration) and let us know how we can celebrate with you. We're happy to arrange a personalized touch.",
    },
  },
  {
    question: { en: "Is the restaurant accessible?" },
    answer: {
      en: "Yes. The dining room, restrooms, and private dining spaces are all wheelchair accessible. Please let us know of any specific needs when booking so we can prepare.",
    },
  },
];
