export type EventCategory = "Weddings" | "Corporate" | "Social" | "Production";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: EventCategory;
  shortDescription: string;
  deliverables: string[];
  bentoSpan?: "wide" | "standard";
}

export interface ServiceTier {
  id: "coordination" | "partial" | "full";
  name: string;
  tagline: string;
  priceFromNGN: number;
  featured?: boolean;
  features: string[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  location: string;
  venue: string;
  guestCount: number;
  date: string;
  featuredOnHome?: boolean;
  brief: string;
  deliverables: string[];
  testimonial: {
    quote: string;
    author: string;
  };
  gallerySlots: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  avatarLabel: string;
  rating: number;
}

export const siteConfig = {
  brand: {
    name: "Helabellah Events",
    legalName: "Helabellah Empire Ltd",
    tagline: "Abuja's Premier Event Architecture & Management",
    address:
      "A17 Mshel Estate, Teekay Street, Mshel Estate Lugbe, Abuja, FCT, Nigeria",
    phone: "+234 813 126 9444",
    whatsappNumber: "2348131269444",
    whatsappDefaultMessage:
      "Hello Helabellah Events, I would like to inquire about an event.",
    email: "Helabellahempireltd@gmail.com",
    officeHours: "Mon – Sat: 9:00 AM – 6:00 PM WAT",
    responsePromise: "We reply within 24 hours",
    yearFounded: "[YEAR FOUNDED]",
    yearsInBusiness: "[YEARS IN BUSINESS]",
    geo: {
      latitude: 8.9667,
      longitude: 7.3667,
    },
    socials: {
      instagram: "https://instagram.com/helabellahevents",
      facebook: "https://facebook.com/helabellahevents",
      tiktok: "https://tiktok.com/@helabellahevents",
      linkedin: "https://linkedin.com/company/helabellah-events",
    },
    webhookUrl: "",
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    eyebrow: "ABUJA · PROTOCOL-GRADE EVENT ARCHITECTURE",
    headline: "Quietly Extraordinary Events, Engineered in Abuja.",
    subheadline:
      "From royal weddings to diplomatic summits, Helabellah Events pairs warm Nigerian hospitality with architectural precision.",
    primaryCta: "Plan Your Event",
    secondaryCta: "View Our Work",
  },

  trustMetrics: [
    { value: "150+", label: "Events Executed" },
    { value: "100%", label: "On-Time Delivery" },
    { value: "50+", label: "Partner Venues in FCT" },
    { value: "10k+", label: "Guests Hosted" },
  ],

  partnerVenues: [
    "[PARTNER VENUE 01 — e.g. Transcorp Hilton Abuja]",
    "[PARTNER VENUE 02 — e.g. Abuja Continental]",
    "[PARTNER VENUE 03 — e.g. Fraser Suites Abuja]",
    "[PARTNER VENUE 04 — e.g. Maitama Private Estate]",
  ],

  coreServices: [
    {
      id: "weddings",
      number: "01",
      title: "Full-Service Wedding Planning",
      category: "Weddings" as EventCategory,
      bentoSpan: "wide" as const,
      shortDescription:
        "Venue sourcing, vendor curation, traditional & white wedding coordination crafted with cultural grace and modern luxury.",
      deliverables: [
        "Traditional & White Wedding Architecture",
        "Bespoke Decor & Floral Direction",
        "Vendor Contract & Budget Management",
        "Bridal Concierge & Guest Hospitality",
      ],
    },
    {
      id: "corporate",
      number: "02",
      title: "Corporate & Government Events",
      category: "Corporate" as EventCategory,
      bentoSpan: "standard" as const,
      shortDescription:
        "Conferences, AGMs, product launches, diplomatic dinners, and protocol management executed to international standards.",
      deliverables: [
        "Diplomatic & VIP Protocol Management",
        "Keynote Stage, AV & Live Streaming",
        "Delegate Registration & Accreditation",
        "Executive Hospitality & Branding",
      ],
    },
    {
      id: "social",
      number: "03",
      title: "Social & Milestone Celebrations",
      category: "Social" as EventCategory,
      bentoSpan: "standard" as const,
      shortDescription:
        "Luxury birthdays, anniversaries, bridal showers, and private dinners designed around unforgettable guest experiences.",
      deliverables: [
        "Thematic Concept & Spatial Styling",
        "Curated Entertainment & Mixology",
        "Custom Invitations & RSVP Concierge",
        "Intimate & Grand Banquet Production",
      ],
    },
    {
      id: "production",
      number: "04",
      title: "Event Production & Day-Of Coordination",
      category: "Production" as EventCategory,
      bentoSpan: "wide" as const,
      shortDescription:
        "Stage design, ambient lighting, sound engineering, and run-of-show execution for hosts who demand zero friction.",
      deliverables: [
        "3D Stage Design & Custom Fabrication",
        "Concert-Grade Sound & Ambient Lighting",
        "Minute-by-Minute Run-of-Show Cueing",
        "Onsite Crisis & Logistics Command",
      ],
    },
  ] satisfies ServiceItem[],

  serviceTiers: [
    {
      id: "coordination",
      name: "Tier 1: Day-Of Coordination",
      tagline:
        "For hosts who have booked their vendors and need seamless, authoritative onsite execution.",
      priceFromNGN: 850000,
      features: [
        "Comprehensive vendor handover 4 weeks prior",
        "Master run-of-show & timeline engineering",
        "Full rehearsal direction & cue management",
        "Dedicated lead coordinator + 2 onsite assistants",
        "Emergency kit & real-time vendor troubleshooting",
      ],
    },
    {
      id: "partial",
      name: "Tier 2: Partial Planning & Styling",
      tagline:
        "Ideal for clients who have secured a venue and need design direction, vendor gap-filling, and timeline control.",
      priceFromNGN: 2200000,
      features: [
        "Everything in Day-Of Coordination",
        "Curated moodboard & spatial styling direction",
        "Sourcing & vetting of up to 5 remaining vendors",
        "Monthly planning check-ins & budget tracking",
        "Floorplan design & seating architecture",
      ],
    },
    {
      id: "full",
      name: "Tier 3: Bespoke Full-Service Production",
      tagline:
        "End-to-end white-glove planning, budgeting, custom design, and full onsite production team.",
      priceFromNGN: 4500000,
      featured: true,
      features: [
        "Unlimited consultations & dedicated Lead Producer",
        "Complete venue scouting & contract negotiation",
        "Custom 3D stage, floral & lighting architecture",
        "Full guest RSVP, protocol & security coordination",
        "Full onsite command team (6+ specialists)",
      ],
    },
  ] satisfies ServiceTier[],

  serviceComparison: [
    {
      feature: "Master Run-of-Show & Cueing",
      coordination: "Included",
      partial: "Included",
      full: "Included",
    },
    {
      feature: "Vendor Sourcing & Contracting",
      coordination: "Handover only",
      partial: "Up to 5 vendors",
      full: "Unlimited",
    },
    {
      feature: "3D Spatial & Floral Direction",
      coordination: "—",
      partial: "Moodboard",
      full: "Full 3D + Fabrication",
    },
    {
      feature: "Guest RSVP & Protocol Desk",
      coordination: "—",
      partial: "Optional Add-On",
      full: "Included",
    },
    {
      feature: "Onsite Command Team",
      coordination: "3 Specialists",
      partial: "4 Specialists",
      full: "6+ Specialists",
    },
  ],

  serviceFaqs: [
    {
      q: "What deposit is required to secure our event date?",
      a: "A 50% retainer secures your date on our production calendar, with the balance structured across planning milestones prior to show day.",
    },
    {
      q: "How far in advance should we book Helabellah Events?",
      a: "For full-service weddings and summits, we recommend 4–9 months lead time. Day-of coordination can be booked 4–8 weeks prior, subject to availability.",
    },
    {
      q: "Do you produce destination events outside Abuja FCT?",
      a: "Yes. While our studio is headquartered in Abuja, we regularly produce events in Lagos, Kano, Port Harcourt, and international destinations.",
    },
    {
      q: "What is your cancellation or rescheduling policy?",
      a: "Date postponements communicated at least 60 days prior are accommodated based on calendar availability. Retainers cover pre-production hours already committed.",
    },
  ],

  addOnCapabilities: [
    {
      title: "Guest RSVP & Concierge Management",
      description:
        "Digital invitations, seating allocation, dietary tracking, and VIP airport/hotel transfers.",
    },
    {
      title: "Security & Diplomatic Protocol",
      description:
        "Vetted close-protection detail, VVIP arrival choreography, and access-control accreditation.",
    },
    {
      title: "Custom Decor & Stage Fabrication",
      description:
        "Bespoke carpentry, floral installations, LED walls, and luxury tablescape rentals.",
    },
    {
      title: "Audiovisual & Live Broadcast",
      description:
        "Line-array acoustics, intelligent lighting rigs, multi-cam switching, and hybrid streaming.",
    },
  ],

  portfolio: [
    {
      id: "maitama-royal-wedding",
      slug: "maitama-royal-wedding",
      title: "The Maitama Royal Union",
      category: "Weddings",
      location: "Maitama, Abuja FCT",
      venue: "[VENUE NAME — Maitama]",
      guestCount: 650,
      date: "[EVENT DATE]",
      featuredOnHome: true,
      brief:
        "A two-day traditional and white wedding celebration featuring suspended floral chandeliers, custom gold-accented stage architecture, and seamless 650-guest banquet service.",
      deliverables: [
        "Full-Service Planning",
        "Custom Floral & Stage Design",
        "VIP Protocol & Security",
      ],
      testimonial: {
        quote:
          "[CLIENT TESTIMONIAL — Replace with verified quote from this couple.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "[REAL PHOTO 01 — Ceremony]",
        "[REAL PHOTO 02 — Reception]",
        "[REAL PHOTO 03 — Table Styling]",
      ],
    },
    {
      id: "ecowas-energy-summit",
      slug: "ecowas-energy-summit",
      title: "West Africa Energy & Infrastructure Summit",
      category: "Corporate",
      location: "Central Business District, Abuja",
      venue: "[VENUE NAME — CBD Abuja]",
      guestCount: 420,
      date: "[EVENT DATE]",
      featuredOnHome: true,
      brief:
        "High-security diplomatic and corporate summit with simultaneous translation booths, curved LED stage, and executive gala dinner.",
      deliverables: [
        "Diplomatic Protocol",
        "LED Stage & AV Production",
        "Delegate Accreditation",
      ],
      testimonial: {
        quote:
          "[CLIENT TESTIMONIAL — Replace with verified quote from the organizing committee.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "[REAL PHOTO 01 — Keynote Stage]",
        "[REAL PHOTO 02 — Delegate Hall]",
        "[REAL PHOTO 03 — Executive Gala]",
      ],
    },
    {
      id: "asokoro-50th-gala",
      slug: "asokoro-50th-gala",
      title: "Golden Jubilee Soirée",
      category: "Social",
      location: "Asokoro, Abuja FCT",
      venue: "[VENUE NAME — Asokoro]",
      guestCount: 220,
      date: "[EVENT DATE]",
      featuredOnHome: true,
      brief:
        "An intimate black-tie 50th birthday dinner in a private Asokoro residence transformed with glasshouse tenting, ambient candlelight, and a live orchestra.",
      deliverables: [
        "Glasshouse Tenting",
        "Fine Dining & Mixology",
        "Live Orchestra Production",
      ],
      testimonial: {
        quote:
          "[CLIENT TESTIMONIAL — Replace with verified quote from the celebrant.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "[REAL PHOTO 01 — Glasshouse]",
        "[REAL PHOTO 02 — Tablescape]",
        "[REAL PHOTO 03 — Orchestra]",
      ],
    },
    {
      id: "fintech-launch-abuja",
      slug: "fintech-launch-abuja",
      title: "Pan-African Product Launch",
      category: "Production",
      location: "Central Business District, Abuja",
      venue: "[VENUE NAME — Abuja]",
      guestCount: 350,
      date: "[EVENT DATE]",
      brief:
        "Immersive product reveal with synchronized time-coded lighting, brand tunnel, and media press lounge.",
      deliverables: [
        "3D Stage & Lighting Rig",
        "Time-Coded Show Calling",
        "Press & Media Lounge",
      ],
      testimonial: {
        quote:
          "[CLIENT TESTIMONIAL — Replace with verified quote from brand lead.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "[REAL PHOTO 01 — Stage Reveal]",
        "[REAL PHOTO 02 — Lighting Rig]",
        "[REAL PHOTO 03 — Press Lounge]",
      ],
    },
  ] satisfies PortfolioItem[],

  executionFramework: [
    {
      step: "01",
      title: "Discovery & Vision",
      description:
        "We align on your aesthetic, guest experience goals, cultural nuances, and non-negotiables.",
    },
    {
      step: "02",
      title: "Budget & Vendor Architecture",
      description:
        "Transparent cost engineering, venue shortlisting, and contracting Abuja's finest vetted vendors.",
    },
    {
      step: "03",
      title: "Logistics & Rehearsal",
      description:
        "Floorplans, technical riders, protocol briefings, and full-team walkthroughs before show day.",
    },
    {
      step: "04",
      title: "Flawless Showtime",
      description:
        "Our onsite command team cues every entrance, course, and lighting transition to perfection.",
    },
  ],

  testimonials: [
    {
      id: "t1",
      quote:
        "Helabellah Events turned our 600-guest Abuja wedding into a calm, breathtaking experience. Every transition was effortless, and our families were treated like royalty.",
      clientName: "[CLIENT NAME — Wedding]",
      eventType: "Full-Service Wedding · Maitama",
      avatarLabel: "AK",
      rating: 5,
    },
    {
      id: "t2",
      quote:
        "Their protocol and AV precision for our 400-delegate summit was unmatched. Zero delays, crisp stage production, and complete peace of mind for our executive board.",
      clientName: "[CLIENT NAME — Corporate]",
      eventType: "Corporate Summit · Central Business District",
      avatarLabel: "CO",
      rating: 5,
    },
    {
      id: "t3",
      quote:
        "From the glasshouse tenting to the live orchestra cues, my 50th birthday felt like an editorial magazine come to life.",
      clientName: "[CLIENT NAME — Social]",
      eventType: "Milestone Celebration · Asokoro",
      avatarLabel: "FA",
      rating: 5,
    },
  ] satisfies TestimonialItem[],

  about: {
    founderName: "[FOUNDER NAME]",
    founderTitle: "Founder & Principal Producer",
    team: [
      {
        name: "[TEAM MEMBER 01]",
        role: "Lead Event Architect",
        bio: "Specializes in multi-day luxury weddings and spatial design.",
      },
      {
        name: "[TEAM MEMBER 02]",
        role: "Head of Protocol & Corporate",
        bio: "Oversees diplomatic, government, and executive summit logistics.",
      },
      {
        name: "[TEAM MEMBER 03]",
        role: "Technical & Stage Director",
        bio: "Leads 3D stage fabrication, acoustics, and show-calling.",
      },
    ],
    pressAndAwards: [
      "[PRESS / AWARD SLOT 01]",
      "[PRESS / AWARD SLOT 02]",
      "[PRESS / AWARD SLOT 03]",
    ],
  },

  estimatorConfig: {
    ngnPerUsd: 1600,
    baseCostNGN: {
      Wedding: 3500000,
      "Corporate Event": 2800000,
      "Birthday / Private Party": 1800000,
      "Day-Of Coordination": 850000,
    } as Record<string, number>,
    perGuestCostNGN: {
      Wedding: 45000,
      "Corporate Event": 35000,
      "Birthday / Private Party": 30000,
      "Day-Of Coordination": 5000,
    } as Record<string, number>,
    locationMultiplier: {
      "Abuja FCT": 1.0,
      Lagos: 1.15,
      "Other / Destination": 1.25,
    } as Record<string, number>,
    tierMultiplier: {
      "Coordination Only": 0.45,
      "Partial Planning": 0.75,
      "Full Luxury Production": 1.2,
    } as Record<string, number>,
  },
};
