import { fullAddress, site, street } from "@/content/site";
import { hoursSummary, openingTime } from "@/lib/businessHours";

export const en = {
  common: {
    skipToContent: "Skip to content",
    optional: "(optional)",
    home: "Home",
    reserveATable: "Reserve a Table",
    reserveATableAria: "Reserve a table for dinner",
    callAria: (name: string, phone: string) => `Call ${name} at ${phone}`,
    callUs: "Call",
    viewMenu: "View Menu",
    getDirections: "Get Directions",
    addressAria: "Open our address in Google Maps (opens in a new tab)",
    mapTitle: "Our location on Google Maps",
    social: {
      heading: "Follow us",
      tiktok: "Follow us on TikTok",
      instagram: "Follow us on Instagram",
      facebook: "Follow us on Facebook",
      whatsapp: "Chat with us on WhatsApp",
      googleMaps: "Find us on Google Maps",
    },
    close: "Close",
    loading: "Loading…",
    days: {
      Monday: "Monday",
      Tuesday: "Tuesday",
      Wednesday: "Wednesday",
      Thursday: "Thursday",
      Friday: "Friday",
      Saturday: "Saturday",
      Sunday: "Sunday",
    },
    daysShort: {
      Monday: "Mon",
      Tuesday: "Tue",
      Wednesday: "Wed",
      Thursday: "Thu",
      Friday: "Fri",
      Saturday: "Sat",
      Sunday: "Sun",
    },
    months: {
      January: "January",
      February: "February",
      March: "March",
      April: "April",
      May: "May",
      June: "June",
      July: "July",
      August: "August",
      September: "September",
      October: "October",
      November: "November",
      December: "December",
    },
    dietary: {
      V: "Vegetarian",
      VG: "Vegan",
      GF: "Gluten-Free",
      Nuts: "Contains Nuts",
      Spicy: "Spicy",
    },
  },

  nav: {
    home: "Home",
    about: "About",
    menu: "Menu",
    gallery: "Gallery",
    contact: "Contact",
    reserve: "Reserve",
    privateDining: "Private Dining",
    events: "Events",
    faq: "FAQ",
    reservations: "Reservations",
    // The toggle is icon-only (no "Menu" text): "Menu" is the food menu here,
    // and a second control with that label would be ambiguous.
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    primaryLabel: "Primary",
    mobileLabel: "Mobile navigation",
    homeAria: (name: string) => `${name} — home`,
    langSwitcherLabel: "Language",
  },

  footer: {
    explore: "Explore",
    visit: "Visit",
    hours: "Hours",
    connect: "Connect",
    navLabel: "Footer",
    statement: "International dining & late-night lounge in Las Vegas.",
    allRightsReserved: "All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfUse: "Terms of Use",
    accessibilityStatement: "Accessibility Statement",
  },

  hero: {
    eyebrow: "Las Vegas · Open late",
    title: "Your New Favorite Spot in Las Vegas.",
    description:
      `International fusion, handcrafted smoothies and fresh coffee. Join us at our Las Vegas restaurant & lounge from ${openingTime} nightly.`,
    scroll: "Scroll",
    posterAlt: "Al Keif’s illuminated sign above marble tables and patterned chairs in the Las Vegas dining room",
  },

  home: {
    cuisine: {
      eyebrow: "The Menu",
      title: "Explore Our Menu.",
      dishLabel: (name: string, price: string) => `${name}, ${price}`,
    },
    experience: {
      eyebrow: "The Experience",
      hookah: { label: "Hookah", line: "Join us in our Las Vegas shisha lounge for Alkeif Mix or Mazaya Hookah." },
      statement: "Stay for coffee. Settle in for the evening.",
      atmosphere: { label: "Atmosphere", line: "Cream armchairs, marble tables and the warm glow of gold lamps." },
      cuisine: {
        label: "Cuisine",
        line: "Share a platter, order a burger or finish with chocolate lava cake.",
      },
      hospitality: {
        label: "Hospitality",
        line: "Bring friends for the game or gather around the table for a birthday.",
      },
      cta: "Our story",
      imageAlt: "The ALKEIF lounge with cream armchairs, marble and gold accents",
    },
    gallery: {
      eyebrow: "The Gallery",
      title: "Moments from the room.",
      cta: "View the full gallery",
      regionLabel: "Gallery highlights — scroll horizontally",
    },
    // Only the Private Dining *page* reads these (title, body, unit); the
    // homepage no longer carries a Private Dining section.
    privateDining: {
      title: "Private dining in Las Vegas.",
      body: "Planning a birthday, a celebration or a group gathering? Tell us about it and our team will help you plan it.",
    },
    reserve: {
      eyebrow: "Reservations",
      title: "Your table\nawaits.",
      body: `Reservations open ${site.reservations.maxAdvanceDays} days out. Call to check same-day availability.`,
      cta: "Reserve a Table",
      groups: "Planning a group event? Private dining",
      imageAlt: "A marble table in the ALKEIF lounge, set with a gold lamp and the menu",
    },
    contact: {
      eyebrow: "Visit & Contact",
      title: `Find us at ${site.address.line1}.`,
      more: "Map & message form",
    },
  },

  locationHours: {
    eyebrow: "Find Us",
    openNow: "Open now",
    closedNow: "Closed now",
    closed: "Closed",
    today: "Today",
    getDirections: "Get Directions →",
    mapAria: (name: string) => `Get directions to ${name}, opens in Google Maps`,
  },

  gallery: {
    filterLabel: "Filter gallery by category",
    categories: {
      All: "All",
      Food: "Food",
      Interior: "Interior",
      Exterior: "Exterior",
      Lounge: "Lounge",
      Events: "Events",
    },
    openInFullView: (alt: string) => `Open ${alt} in full view`,
    imageCounter: (current: number, total: number) => `${current} of ${total}`,
    previousImage: "Previous image",
    nextImage: "Next image",
  },

  mapPreview: {
    getDirectionsAria: (name: string) => `Get directions to ${name}, opens in Google Maps`,
  },

  pages: {
    menu: {
      eyebrow: "ALKEIF",
      title: "Dining & hookah menu",
      allergyNote: "Please let your server know about any allergies. Prices are in USD.",
      currentlyUnavailable: "Currently Unavailable",
      categoriesLabel: "Menu categories",
    },
    ourStory: {
      eyebrow: "Our Story",
      title: "An old word for an unhurried evening.",
      philosophyTitle: "The philosophy",
      philosophyP1:
        "ALKEIF takes its name from al-keif — an Arabic word for pleasure taken slowly, without hurry. Share a platter with friends, stay for a burger or pasta, and linger over fresh coffee.",
      philosophyP2: `You'll find us at ${street}, ${site.address.city}.`,
      closing: "Come see it for yourself.",
      diningRoomImageAlt: "Interior of the main dining room",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Inside Al Keif.",
    },
    reservations: {
      eyebrow: "Reservations",
      title: "Reserve Your Table",
      subtitle: "Send a request and our team will confirm availability.",
      byPhone: "Prefer to call?",
    },
    privateDining: {
      eyebrow: "Private Dining",
      title: "Private dining & birthdays in Las Vegas.",
      inquireTitle: "Inquire About Private Dining",
      cta: "Plan your event",
      inquireBody: "Tell us about your event and our team will follow up directly. Prefer to email? Write to",
    },
    events: {
      eyebrow: "Gather at Al Keif",
      title: "Game nights & private events.",
      emptyTitle: "Watching the game?",
      emptyDescription:
        "Call with the teams and start time to check which sporting events we’re showing and ask about seating for your group.",
      cta: "Explore Private Dining",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions.",
    },
    locationContact: {
      eyebrow: "Location & Contact",
      title: `Find us at ${site.address.line1}.`,
      addressTitle: "Address",
      contactTitle: "Contact",
      general: "General",
      reservationsLabel: "Reservations",
      email: "Email",
      hoursTitle: "Hours",
      pacificTime: "Pacific Time",
      sendMessageTitle: "Send a Message",
      sendMessageBody: "For reservations, use the",
      sendMessageLink: "reservations page",
      sendMessageSuffix: "instead — you'll get a faster answer.",
    },
    legal: {
      legal: "Legal",
      placeholderNotice: "Placeholder — pending final review by legal counsel. Do not treat as binding.",
      accessibilityPlaceholderNotice:
        "Placeholder — pending final review by legal counsel. Do not treat as binding, and note that full WCAG 2.2 AA conformance below is a goal we are actively working toward, not yet an audited, verified claim.",
      privacyPolicy: {
        title: "Privacy Policy",
        intro: (legalName: string, name: string) =>
          `${legalName} ("${name}," "we," "us") collects the information you provide when making a reservation, submitting a private dining inquiry, or contacting us: your name, phone number, email address, and any details you choose to share (allergies, special requests, event details).`,
        usageTitle: "How We Use Your Information",
        usageBody:
          "We use this information solely to fulfill reservations and inquiries, communicate with you about your visit or event, and improve our service. We do not sell guest data to third parties.",
        retentionTitle: "Data Retention",
        retentionBody:
          "Reservation and inquiry records are retained for as long as needed to provide service and meet legal/accounting requirements, after which they are deleted or anonymized.",
        contactTitle: "Contact",
        contactBody: "Questions about this policy can be sent to",
      },
      terms: {
        title: "Terms of Use",
        intro: (legalName: string) =>
          `By using this website you agree to use it only for lawful purposes. All content — text, photography, and design — is the property of ${legalName} unless otherwise noted, and may not be reproduced without permission.`,
        reservationsTitle: "Reservations",
        reservationsBody: "Online requests require staff confirmation. See our cancellation policy on the",
        reservationsLink: "FAQ page",
        liabilityTitle: "Limitation of Liability",
        liabilityBody:
          "Information on this site (menu items, pricing, hours) is subject to change without notice. We make reasonable efforts to keep it current.",
      },
      accessibility: {
        title: "Accessibility Statement",
        introBefore: (name: string) =>
          `${name} is committed to ensuring digital accessibility for guests of all abilities. We aim to conform to `,
        wcag: "WCAG 2.2 Level AA",
        introAfter:
          " across this website, including full keyboard operability, screen-reader support, and sufficient color contrast.",
        feedbackTitle: "Feedback",
        feedbackBody: "If you encounter an accessibility barrier anywhere on this site, please let us know at",
        feedbackOr: "or by phone at",
        feedbackSuffix: "We take accessibility feedback seriously and will work to address issues promptly.",
        physicalTitle: "Physical Accessibility",
        physicalBody:
          "Contact us before your visit to check wheelchair access to the dining room, restrooms and event spaces or discuss specific accommodations.",
      },
    },
  },

  forms: {
    reservation: {
      sectionDetails: "Reservation Details",
      sectionContact: "Contact Information",
      sectionRequest: "Special Request",
      date: "Date",
      today: "Today",
      tomorrow: "Tomorrow",
      time: "Time (Las Vegas)",
      closedThatDay: "Closed today — please choose another date.",
      noTimesToday: "No more online request times today.",
      guests: "Guests",
      guest: "Guest",
      guestsPlural: "Guests",
      decreaseGuests: "Decrease guests",
      increaseGuests: "Increase guests",
      fullName: "Full Name",
      phone: "Phone",
      email: "Email",
      specialRequestsLabel: "Allergies, seating preference, occasion…",
      submit: "Send reservation request",
      submitting: "Sending your request…",
      closedDayError: "We're closed that day — please choose another date.",
      timeRequiredError: "Please select a time.",
      correctFields: "Please correct the highlighted fields below.",
      genericError: (phone: string) => `Something went wrong. Please try again, or call us at ${phone}.`,
      largePartyBanner: (threshold: number) =>
        `Groups of ${threshold} or more are best hosted through Private Dining, where we can offer a dedicated space, a custom menu, and dedicated service.`,
      largePartyLink: "Explore Private Dining",
      largePartyContinue: "— or continue below to request a standard table for your group.",
      confirmed: "Request Received",
      allSet: "We've received your reservation request and will contact you to confirm it.",
      confirmationNumber: "Request number",
      dateLabel: "Date",
      timeLabel: "Time",
      partySizeLabel: "Guests",
      emailConfirmationNote: "Your reservation isn't final until we confirm it with you by phone or email.",
      addToCalendar: "Add to Calendar",
      icsSummary: (name: string) => `Reservation request at ${name} (pending confirmation)`,
      icsDescription: (partySize: number, confirmationNumber: string) =>
        `Party of ${partySize}. Request ${confirmationNumber} — not confirmed yet.`,
    },
    contact: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      subject: "Subject",
      selectOne: "Select one",
      generalInquiry: "General Inquiry",
      feedback: "Feedback",
      pressMedia: "Media / Press",
      other: "Other",
      message: "Message",
      submit: "Send Message",
      submitting: "Sending…",
      correctFields: "Please correct the highlighted fields below.",
      genericError: (phone: string, email: string) => `Something went wrong. Please try again, call us at ${phone}, or email ${email}.`,
      successTitle: "Message Sent",
      successHeading: "Thanks for reaching out.",
      successBody: "We'll get back to you shortly.",
    },
    privateDining: {
      fullName: "Full Name",
      company: "Company / Organization",
      email: "Email",
      phone: "Phone",
      eventType: "Event Type",
      selectOne: "Select one",
      corporate: "Corporate",
      birthday: "Birthday",
      weddingAdjacent: "Wedding-Adjacent",
      holidayParty: "Holiday Party",
      other: "Other",
      guestCount: "Estimated Guest Count",
      preferredDate: "Preferred Date(s)",
      flexibleDates: "I'm flexible on dates",
      budget: "Budget Range",
      preferNotToSay: "Prefer not to say",
      under2500: "Under $2,500",
      range2500to5000: "$2,500–$5,000",
      range5000to10000: "$5,000–$10,000",
      over10000: "$10,000+",
      contactMethod: "Preferred Contact Method",
      contactEmail: "Email",
      contactPhone: "Phone",
      additionalDetails: "Additional Details",
      submit: "Submit Inquiry",
      submitting: "Submitting…",
      correctFields: "Please correct the highlighted fields below.",
      genericError: (phone: string, email: string) => `Something went wrong submitting your inquiry. Please try again, call us at ${phone}, or email ${email}.`,
      successTitle: "Inquiry Received",
      successHeading: "Thank you — we'll be in touch soon.",
      successBody: (reference: string) => `Request #${reference}. We've received your request and our team will get back to you directly.`,
    },
  },

  notFound: {
    eyebrow: "404",
    title: "This table isn't set.",
    description: "The page you're looking for doesn't exist, or has moved.",
    backHome: "Back to Home",
    viewMenu: "View Menu",
    reserveATable: "Reserve a Table",
  },

  errorPage: {
    eyebrow: "Something went wrong",
    title: "We hit a snag on our end.",
    descriptionBefore: "Please try again, or call us directly at ",
    descriptionAfter: " for a time-sensitive reservation.",
    tryAgain: "Try Again",
    backHome: "Back to Home",
  },

  meta: {
    siteTitleDefault: (name: string) => `${name} | Las Vegas Dining & Hookah`,
    siteDescription: (name: string) =>
      `Visit ${name} in Las Vegas for late-night international fusion, handcrafted smoothies, fresh coffee and hookah. Request a table.`,
    menu: {
      title: "Menu",
      seoTitle: "Food, Coffee & Hookah Menu | Alkeif Las Vegas",
      description:
        "Compare cash and non-cash prices at Alkeif’s Las Vegas restaurant and hookah lounge. Explore burgers, pasta, fruit blends, coffee and Mazaya Happy Hour.",
    },
    ourStory: {
      title: "Our Story",
      seoTitle: "Our Story | Alkeif Restaurant & Lounge, Las Vegas",
      description: (name: string) =>
        `The story behind ${name}: an international fusion restaurant and lounge on S Jones Blvd in Las Vegas, open late every night.`,
    },
    gallery: {
      title: "Gallery",
      seoTitle: "Photo Gallery | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Photos of ${name} in Las Vegas: the dining room, the beverage counter and the lounge, with warm lighting and marble and gold details.`,
    },
    reservations: {
      title: "Reservations",
      seoTitle: "Reservations | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Reserve a table at ${name} in Las Vegas. ${hoursSummary}. Staff will confirm your request.`,
    },
    privateDining: {
      title: "Private Dining & Events",
      seoTitle: "Private Event & Birthday Venue in Las Vegas | Alkeif",
      description: (name: string) =>
        `Plan a private event or birthday party at ${name} in Las Vegas. Send an inquiry, call ${site.contact.phoneDisplay} or message us on WhatsApp.`,
    },
    events: {
      title: "Events",
      seoTitle: "Sports & Private Events in Las Vegas | Alkeif",
      description: (name: string) =>
        `Ask about sporting events at ${name} in Las Vegas, plan a birthday dinner or inquire about venue rental for a private gathering.`,
    },
    faq: {
      title: "FAQ",
      seoTitle: "FAQ | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Answers about hours, location, reservations, private events and dining at ${name}, ${street}, ${site.address.city}.`,
    },
    locationContact: {
      title: "Location & Hours",
      seoTitle: "Las Vegas Location & Hours | Alkeif Restaurant & Lounge",
      description: (name: string) =>
        `${name}, ${fullAddress}. ${hoursSummary}. Call ${site.contact.phoneDisplay}.`,
    },
    privacyPolicy: {
      title: "Privacy Policy",
      seoTitle: "Privacy Policy | Alkeif Restaurant & Lounge",
      description: (name: string) => `How ${name} collects, uses, and protects guest information.`,
    },
    terms: {
      title: "Terms of Use",
      seoTitle: "Terms of Use | Alkeif Restaurant & Lounge",
      description: (name: string) => `Terms of use for the ${name} website.`,
    },
    accessibility: {
      title: "Accessibility Statement",
      seoTitle: "Accessibility Statement | Alkeif Restaurant & Lounge",
      description: (name: string) => `${name}'s commitment to digital accessibility.`,
    },
  },
};
