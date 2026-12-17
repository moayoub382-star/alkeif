/**
 * The English dictionary is the schema: ar.ts is typed against
 * `typeof en`, so removing/renaming/adding a key here without mirroring it
 * in ar.ts is a build-time type error, not a silently-missing translation.
 */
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
    statement: "Las Vegas’ Premier Hookah Lounge & International Dining Experience.",
    allRightsReserved: "All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfUse: "Terms of Use",
    accessibilityStatement: "Accessibility Statement",
  },

  hero: {
    eyebrow: "International Cuisine & Premium Hookah",
    title: "Authentic Middle Eastern Restaurant & Luxury Lounge in Las\u00A0Vegas",
    description:
      "International cuisine, authentic Arabic and Mediterranean dishes, premium shisha, signature mocktails, and luxury vibes near the Las Vegas Strip.",
    scroll: "Scroll",
    posterAlt: "The Las Vegas Strip glowing at night, seen from above",
  },

  home: {
    cuisine: {
      eyebrow: "The Menu",
      title: "Cooked with restraint.\nPlated with intent.",
      dishLabel: (name: string, price: string) => `${name}, ${price}`,
    },
    experience: {
      eyebrow: "The Experience",
      statement: "Where Premium Hookah, International Cuisine, and Las Vegas Nightlife Come Together.",
      atmosphere: { label: "Atmosphere", line: "A Luxury Lounge Experience Near the Las Vegas Strip." },
      cuisine: {
        label: "Cuisine",
        line: "Discover International Cuisine, Mediterranean Specialties, Gourmet Burgers, Pasta, and Signature Dishes.",
      },
      hookah: {
        label: "Hookah",
        line: "Experience Premium Hookah, Exclusive Shisha Flavors, and Exceptional Service.",
      },
      hospitality: {
        label: "Hospitality",
        line: "Unforgettable Nights, Exceptional Dining, and World-Class Hospitality.",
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
      title: "Made for unforgettable gatherings.",
      body: "Planning a birthday, a celebration or a group gathering? Tell us about it and our team will help you plan it.",
    },
    reserve: {
      eyebrow: "Reservations",
      title: "Your table\nawaits.",
      body: "Reservations open 60 days out. Same-day availability is often open at the bar.",
      cta: "Reserve a Table",
      groups: "Planning a group event? Private dining",
      imageAlt: "A marble table by the ALKEIF bar, set with a gold lamp and the menu",
    },
    contact: {
      eyebrow: "Visit & Contact",
      title: "Find us at 3650 S Jones Blvd.",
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
      Bar: "Bar",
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
      title: "Our Menu",
      allergyNote: "Please let your server know about any allergies. Prices exclude applicable tax.",
      currentlyUnavailable: "Currently Unavailable",
      categoriesLabel: "Menu categories",
    },
    ourStory: {
      eyebrow: "Our Story",
      title: "An old word for an unhurried evening.",
      philosophyTitle: "The philosophy",
      philosophyP1:
        "ALKEIF takes its name from al-keif — an Arabic word for pleasure taken slowly, without hurry. It started as a rejection of the rushed tasting menu and the loud dining room: good food, from burgers and pasta to sharing platters, served in a room built for staying rather than turning tables.",
      philosophyP2: "You'll find us at 3650 S Jones Blvd, Suite 11, Las Vegas.",
      closing: "Come see it for yourself.",
      diningRoomImageAlt: "Interior of the main dining room",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Food, room, and everything between.",
    },
    reservations: {
      eyebrow: "Reservations",
      title: "Reserve Your Table",
      subtitle: "Join us for an unforgettable dining experience.",
      byPhone: "Prefer to call?",
    },
    privateDining: {
      eyebrow: "Private Dining",
      title: "A room built for your occasion.",
      inquireTitle: "Inquire About Private Dining",
      cta: "Plan your event",
      inquireBody: "Tell us about your event and our team will follow up within 24 hours. Prefer to email? Write to",
    },
    events: {
      eyebrow: "The Calendar",
      title: "Evenings worth planning around.",
      emptyTitle: "Nothing on the calendar right now.",
      emptyDescription:
        "Check back soon. Planning something of your own? We host private events year-round.",
      cta: "Explore Private Dining",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions.",
    },
    locationContact: {
      eyebrow: "Location & Contact",
      title: "Find us at 3650 S Jones Blvd.",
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
        reservationsBody: "Reservations made through this site are subject to our cancellation policy, available on the",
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
          "The dining room, restrooms, and private dining spaces are wheelchair accessible. Contact us in advance for any specific accommodations.",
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
      time: "Time",
      closedThatDay: "Closed today — please choose another date.",
      noTimesToday: "No more tables available today.",
      guests: "Guests",
      guest: "Guest",
      guestsPlural: "Guests",
      decreaseGuests: "Decrease guests",
      increaseGuests: "Increase guests",
      fullName: "Full Name",
      phone: "Phone",
      email: "Email",
      specialRequestsLabel: "Allergies, seating preference, occasion…",
      submit: "Confirm Reservation",
      submitting: "Confirming your reservation…",
      closedDayError: "We're closed that day — please choose another date.",
      timeRequiredError: "Please select a time.",
      correctFields: "Please correct the highlighted fields below.",
      genericError: (phone: string) => `Something went wrong. Please try again, or call us at ${phone}.`,
      largePartyBanner: (threshold: number) =>
        `Groups of ${threshold} or more are best hosted through Private Dining, where we can offer a dedicated space, a custom menu, and dedicated service.`,
      largePartyLink: "Explore Private Dining",
      largePartyContinue: "— or continue below to check standard table availability for your group.",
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
      successBody: (reference: string) => `Request #${reference}. We've received your request and our team will get back to you within 24 hours.`,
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
    siteTitleDefault: (name: string) => `${name} | Middle Eastern Restaurant in Las Vegas`,
    siteDescription: (name: string) =>
      `Experience authentic Middle Eastern cuisine, Mediterranean grills, signature mocktails and luxury dining at ${name} in Las Vegas, NV.`,
    menu: {
      title: "Menu",
      seoTitle: "Menu | Alkeif Middle Eastern Restaurant, Las Vegas",
      description:
        "Browse the Alkeif menu with prices: small bites, burgers, Italian pasta, salads, sharing platters, desserts, specialty coffee and fresh fruit blends.",
    },
    ourStory: {
      title: "Our Story",
      seoTitle: "Our Story | Alkeif Restaurant & Lounge, Las Vegas",
      description: (name: string) =>
        `The story behind ${name}: a Middle Eastern restaurant and luxury lounge on S Jones Blvd in Las Vegas, open late every night.`,
    },
    gallery: {
      title: "Gallery",
      seoTitle: "Photo Gallery | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Photos of ${name} in Las Vegas: the dining room, the bar and the lounge, with warm lighting and marble and gold details.`,
    },
    reservations: {
      title: "Reservations",
      seoTitle: "Reservations | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Reserve a table at ${name} in Las Vegas. Open late: Sunday–Friday until 1 AM, Saturday until 2 AM. Request your table online.`,
    },
    privateDining: {
      title: "Private Dining & Events",
      seoTitle: "Private Event & Birthday Venue in Las Vegas | Alkeif",
      description: (name: string) =>
        `Plan a private event or birthday party at ${name} in Las Vegas. Send an inquiry, call (702) 640-9999 or message us on WhatsApp.`,
    },
    events: {
      title: "Events",
      seoTitle: "Events & Special Nights | Alkeif Restaurant & Lounge",
      description: (name: string) =>
        `Upcoming events and special nights at ${name} in Las Vegas. Planning your own celebration? We host private events year-round.`,
    },
    faq: {
      title: "FAQ",
      seoTitle: "FAQ | Alkeif Restaurant & Lounge Las Vegas",
      description: (name: string) =>
        `Answers about hours, location, reservations, private events and dining at ${name}, 3650 S Jones Blvd, Las Vegas.`,
    },
    locationContact: {
      title: "Location & Hours",
      seoTitle: "Location & Hours | Alkeif Restaurant & Lounge",
      description: (name: string) =>
        `${name}, 3650 S Jones Blvd, Suite 11, Las Vegas, NV 89103. Open Sun–Fri 6 PM–1 AM, Sat 6 PM–2 AM. Call (702) 640-9999.`,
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
