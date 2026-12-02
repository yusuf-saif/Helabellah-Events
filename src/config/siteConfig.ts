export type EventCategory = "Weddings" | "Corporate" | "Social" | "Production";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: EventCategory;
  shortDescription: string;
  deliverables: string[];
  badge?: string;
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
    email: "[domain email]",
    officeHours: "Mon – Sat: 9:00 AM – 6:00 PM · Sun: Closed",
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
    },
    webhookUrl: "",
  },

  navLinks: [
    { label: "Our Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],

  hero: {
    eyebrow: "— LUXURY EVENT PLANNING · ABUJA",
    headlineLead: "CURATING MOMENTS WITH",
    headlineEmphasis: "FLAWLESS PRECISION",
    subheadline:
      "From luxury weddings to high-profile corporate summits in Abuja and beyond, we bring your vision to life from concept to curtain call.",
    primaryCta: "PLAN YOUR EVENT",
    secondaryCta: "EXPLORE OUR WORK",
    slides: [
      {
        id: "slide-1",
        label: "Grand Ballroom Wedding",
        image:
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80",
        category: "Weddings",
      },
      {
        id: "slide-2",
        label: "Diplomatic & Corporate Summit",
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80",
        category: "Corporate",
      },
      {
        id: "slide-3",
        label: "Private Candlelight Gala",
        image:
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1920&q=80",
        category: "Social",
      },
      {
        id: "slide-4",
        label: "Stage & Ambient Lighting",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80",
        category: "Production",
      },
    ],
    chips: ["Weddings", "Corporate", "Social", "Production"] as EventCategory[],
  },

  trustMetrics: [
    { value: "[X]+", label: "Events Delivered" },
    { value: "[X]", label: "Partner Venues in the FCT" },
  ],

  partnerVenues: [
    "[PARTNER VENUE 01]",
    "[PARTNER VENUE 02]",
    "[PARTNER VENUE 03]",
    "[PARTNER VENUE 04]",
  ],

  tickerItems: [
    "Luxury Weddings",
    "Diplomatic Protocol",
    "Stage Architecture",
    "Bespoke Floral Design",
    "Corporate Summits",
    "VIP Guest Concierge",
  ],

  welcome: {
    eyebrow: "— HELLO THERE",
    headingLead: "WELCOME TO",
    headingEmphasis: "HELABELLAH",
    body: "Helabellah Events is an Abuja event architecture and management firm. We blend warm Nigerian hospitality with minute-by-minute technical execution, from traditional weddings in Maitama to high-security diplomatic summits in the Central Business District.",
    values: [
      {
        number: "01",
        title: "Precision",
        description: "Master-engineered run-of-show timelines with zero friction.",
      },
      {
        number: "02",
        title: "Cultural Grace",
        description: "Warm Nigerian hospitality tailored to every tradition.",
      },
      {
        number: "03",
        title: "Flawless Execution",
        description: "Calm onsite command from setup to curtain call.",
      },
    ],
  },

  coreServices: [
    {
      id: "weddings",
      number: "01",
      title: "Weddings",
      category: "Weddings" as EventCategory,
      badge: "POPULAR",
      shortDescription:
        "Venue sourcing, vendor curation, traditional and white wedding coordination, Nikkah.",
      deliverables: [
        "Traditional & White Wedding Architecture",
        "Nikkah & Reception Coordination",
        "Bespoke Floral & Spatial Styling",
      ],
    },
    {
      id: "corporate",
      number: "02",
      title: "Corporate & Government",
      category: "Corporate" as EventCategory,
      shortDescription:
        "Conferences, AGMs, product launches, diplomatic dinners, protocol management.",
      deliverables: [
        "Diplomatic & VIP Protocol",
        "Keynote Stage & AV Production",
        "Delegate Accreditation",
      ],
    },
    {
      id: "social",
      number: "03",
      title: "Social & Milestone",
      category: "Social" as EventCategory,
      shortDescription:
        "Birthdays, anniversaries, bridal showers, private dinners.",
      deliverables: [
        "Thematic Concept & Styling",
        "Fine Dining & Mixology",
        "Private Residence Transformations",
      ],
    },
    {
      id: "production",
      number: "04",
      title: "Production & Day-Of",
      category: "Production" as EventCategory,
      shortDescription:
        "Stage design, ambient lighting, sound engineering, run-of-show.",
      deliverables: [
        "3D Stage & Custom Fabrication",
        "Sound & Ambient Lighting",
        "Minute-by-Minute Cueing",
      ],
    },
    {
      id: "addons",
      number: "05",
      title: "Add-Ons",
      category: "Production" as EventCategory,
      badge: "NEW",
      shortDescription:
        "Guest RSVP and concierge, security and diplomatic protocol, custom decor and stage fabrication, audiovisual and live broadcast.",
      deliverables: [
        "Guest RSVP & Concierge",
        "Security & Diplomatic Protocol",
        "Audiovisual & Live Broadcast",
      ],
    },
  ] satisfies ServiceItem[],

  whyChooseUs: [
    {
      title: "Transparent Budgeting",
      description: "Clear cost planning and vetted vendor contracting.",
    },
    {
      title: "Vetted Vendor Network",
      description: "Abuja's trusted venues, florists, and technical crews.",
    },
    {
      title: "Onsite Command Team",
      description:
        "Every entrance, course, and lighting cue managed on the day.",
    },
  ],

  serviceTiers: [
    {
      id: "coordination",
      name: "Tier 1: Day-Of Coordination",
      tagline:
        "For hosts who have booked their vendors and need seamless onsite execution.",
      priceFromNGN: 850000,
      features: [
        "Vendor handover 4 weeks prior",
        "Master run-of-show & timeline engineering",
        "Full rehearsal direction & cue management",
        "Lead coordinator + 2 onsite assistants",
        "Emergency kit & real-time troubleshooting",
      ],
    },
    {
      id: "partial",
      name: "Tier 2: Partial Planning & Styling",
      tagline:
        "For clients who have secured a venue and need design direction and vendor gap-filling.",
      priceFromNGN: 2200000,
      features: [
        "Everything in Day-Of Coordination",
        "Curated moodboard & spatial styling",
        "Sourcing & vetting of up to 5 vendors",
        "Monthly check-ins & budget tracking",
        "Floorplan & seating architecture",
      ],
    },
    {
      id: "full",
      name: "Tier 3: Bespoke Full-Service Production",
      tagline:
        "End-to-end white-glove planning, budgeting, custom design, and full onsite team.",
      priceFromNGN: 4500000,
      featured: true,
      features: [
        "Unlimited consultations & Lead Producer",
        "Venue scouting & contract negotiation",
        "Custom 3D stage, floral & lighting design",
        "Guest RSVP, protocol & security coordination",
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
      title: "Guest RSVP & Concierge",
      description:
        "Digital invitations, seating allocation, and VIP hotel/airport transfers.",
    },
    {
      title: "Security & Diplomatic Protocol",
      description:
        "Vetted close-protection detail and VVIP arrival choreography.",
    },
    {
      title: "Custom Decor & Stage Fabrication",
      description:
        "Bespoke carpentry, floral installations, and luxury tablescapes.",
    },
    {
      title: "Audiovisual & Live Broadcast",
      description:
        "Line-array acoustics, intelligent lighting, and hybrid streaming.",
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
        "A two-day traditional and white wedding celebration featuring suspended floral chandeliers, custom stage architecture, and seamless 650-guest banquet service.",
      deliverables: [
        "Full-Service Planning",
        "Custom Floral & Stage Design",
        "VIP Protocol & Security",
      ],
      testimonial: {
        quote: "[CLIENT TESTIMONIAL — Replace with verified quote.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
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
        quote: "[CLIENT TESTIMONIAL — Replace with verified quote.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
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
        quote: "[CLIENT TESTIMONIAL — Replace with verified quote.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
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
        quote: "[CLIENT TESTIMONIAL — Replace with verified quote.]",
        author: "[CLIENT NAME]",
      },
      gallerySlots: [
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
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
        "Helabellah Events turned our Abuja wedding into a calm, breathtaking experience. Every transition was effortless, and our families were treated like royalty.",
      clientName: "[CLIENT NAME — Wedding]",
      eventType: "Full-Service Wedding · Maitama",
      avatarLabel: "AK",
      rating: 5,
    },
    {
      id: "t2",
      quote:
        "Their protocol and AV precision for our corporate summit was unmatched. Zero delays, crisp stage production, and complete peace of mind.",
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
    founderName: "[NAME — Founder]",
    founderTitle: "[ROLE — Principal Producer]",
    founderImage:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    team: [
      {
        name: "[NAME — Specialist 01]",
        role: "[ROLE — Lead Event Architect]",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
        bio: "Specializes in multi-day luxury weddings and spatial design.",
      },
      {
        name: "[NAME — Specialist 02]",
        role: "[ROLE — Head of Protocol & Corporate]",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
        bio: "Oversees diplomatic, government, and executive summit logistics.",
      },
      {
        name: "[NAME — Specialist 03]",
        role: "[ROLE — Technical & Stage Director]",
        image:
          "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80",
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
