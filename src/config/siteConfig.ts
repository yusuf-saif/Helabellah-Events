export type EventCategory = "Weddings" | "Corporate" | "Social" | "Production";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: EventCategory;
  shortDescription: string;
  deliverables: string[];
  image: string;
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
  title: string;
  category: EventCategory;
  location: string;
  guestCount: number;
  date: string;
  image: string;
  brief: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  rating: number;
}

export const siteConfig = {
  brand: {
    name: "Helabellah Events",
    legalName: "Helabellah Empire Ltd",
    tagline: "Abuja's Premier Event Architecture & Management",
    address: "A17 Mshel Estate, Teekay Street, Mshel Estate Lugbe, Abuja, FCT, Nigeria",
    phone: "+234 813 126 9444",
    whatsappNumber: "2348131269444",
    whatsappDefaultMessage:
      "Hello Helabellah Events, I would like to inquire about an event.",
    email: "Helabellahempireltd@gmail.com",
    officeHours: "Mon – Sat: 9:00 AM – 6:00 PM WAT",
    geo: {
      latitude: 8.9667,
      longitude: 7.3667,
    },
    // Replace with live Google Apps Script / Make / Resend webhook URL
    webhookUrl: "",
    // Replace with live Google Calendar Appointment Schedule URL
    calendarBookingUrl: "",
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    eyebrow: "ABUJA'S PREMIER EVENT ARCHITECTURE & MANAGEMENT",
    headline: "Curating Unforgettable Moments with Flawless Precision.",
    subheadline:
      "From luxury weddings to high-profile corporate summits in Abuja and beyond—Helabellah Events brings your vision to life from concept to curtain call.",
    primaryCta: "Launch AI Event Estimator",
    secondaryCta: "Explore Past Events",
    backgroundImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=80",
  },

  trustMetrics: [
    { value: "150+", label: "Events Executed" },
    { value: "100%", label: "On-Time Delivery" },
    { value: "50+", label: "Partner Venues in FCT" },
    { value: "10k+", label: "Guests Hosted" },
  ],

  coreServices: [
    {
      id: "weddings",
      number: "01",
      title: "Full-Service Wedding Planning",
      category: "Weddings" as EventCategory,
      shortDescription:
        "Venue sourcing, vendor curation, traditional & white wedding coordination crafted with cultural grace and modern luxury.",
      deliverables: [
        "Traditional & White Wedding Architecture",
        "Bespoke Decor & Floral Direction",
        "Vendor Contract & Budget Management",
        "Bridal Concierge & Guest Hospitality",
      ],
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "corporate",
      number: "02",
      title: "Corporate & Government Events",
      category: "Corporate" as EventCategory,
      shortDescription:
        "Conferences, AGMs, product launches, diplomatic dinners, and protocol management executed to international standards.",
      deliverables: [
        "Diplomatic & VIP Protocol Management",
        "Keynote Stage, AV & Live Streaming",
        "Delegate Registration & Accreditation",
        "Executive Hospitality & Branding",
      ],
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "social",
      number: "03",
      title: "Social & Milestone Celebrations",
      category: "Social" as EventCategory,
      shortDescription:
        "Luxury birthdays, anniversaries, bridal showers, and private dinners designed around unforgettable guest experiences.",
      deliverables: [
        "Thematic Concept & Spatial Styling",
        "Curated Entertainment & Mixology",
        "Custom Invitations & RSVP Concierge",
        "Intimate & Grand Banquet Production",
      ],
      image:
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "production",
      number: "04",
      title: "Event Production & Day-Of Coordination",
      category: "Production" as EventCategory,
      shortDescription:
        "Stage design, ambient lighting, sound engineering, and run-of-show execution for hosts who demand zero friction.",
      deliverables: [
        "3D Stage Design & Custom Fabrication",
        "Concert-Grade Sound & Ambient Lighting",
        "Minute-by-Minute Run-of-Show Cueing",
        "Onsite Crisis & Logistics Command",
      ],
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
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
      title: "The Maitama Royal Union",
      category: "Weddings",
      location: "Maitama, Abuja FCT",
      guestCount: 650,
      date: "October 2025",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      brief:
        "A two-day traditional and white wedding celebration featuring suspended floral chandeliers, custom gold-accented stage architecture, and seamless 650-guest banquet service.",
      deliverables: [
        "Full-Service Planning",
        "Custom Floral & Stage Design",
        "VIP Protocol & Security",
      ],
    },
    {
      id: "ecowas-energy-summit",
      title: "West Africa Energy & Infrastructure Summit",
      category: "Corporate",
      location: "Transcorp Hilton, Abuja",
      guestCount: 420,
      date: "September 2025",
      image:
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
      brief:
        "High-security diplomatic and corporate summit with simultaneous translation booths, 18m curved LED stage, and executive gala dinner.",
      deliverables: [
        "Diplomatic Protocol",
        "LED Stage & AV Production",
        "Delegate Accreditation",
      ],
    },
    {
      id: "asokoro-50th-gala",
      title: "Golden Jubilee Soirée",
      category: "Social",
      location: "Asokoro, Abuja FCT",
      guestCount: 220,
      date: "August 2025",
      image:
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
      brief:
        "An intimate black-tie 50th birthday dinner in a private Asokoro residence transformed with glasshouse tenting, ambient candlelight, and a 12-piece live orchestra.",
      deliverables: [
        "Glasshouse Tenting",
        "Fine Dining & Mixology",
        "Live Orchestra Production",
      ],
    },
    {
      id: "fintech-launch-abuja",
      title: "PayVantage Pan-African Launch",
      category: "Production",
      location: "Central Business District, Abuja",
      guestCount: 350,
      date: "July 2025",
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
      brief:
        "Immersive product reveal with synchronized time-coded lighting, holographic brand tunnel, and media press lounge.",
      deliverables: [
        "3D Stage & Lighting Rig",
        "Time-Coded Show Calling",
        "Press & Media Lounge",
      ],
    },
    {
      id: "wuse-garden-nikkah",
      title: "Al-Mansur Garden Nikkah",
      category: "Weddings",
      location: "Wuse II, Abuja FCT",
      guestCount: 400,
      date: "May 2025",
      image:
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
      brief:
        "Serene alabaster-and-amber outdoor Nikkah ceremony transitioning into an opulent evening reception.",
      deliverables: [
        "Spatial Styling",
        "Catering & Hospitality",
        "Day-Of Command",
      ],
    },
    {
      id: "diplomatic-awards-night",
      title: "Abuja Diplomatic & Philanthropy Gala",
      category: "Corporate",
      location: "Katampe Extension, Abuja FCT",
      guestCount: 500,
      date: "March 2025",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
      brief:
        "Annual black-tie awards ceremony honoring regional leaders, complete with red-carpet media wall and precision-timed stage transitions.",
      deliverables: [
        "Red Carpet & Media",
        "Award Show Cueing",
        "VIP Table Service",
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
      clientName: "Amina & Ibrahim K.",
      eventType: "Full-Service Wedding · Maitama",
      rating: 5,
    },
    {
      id: "t2",
      quote:
        "Their protocol and AV precision for our 400-delegate summit was unmatched. Zero delays, crisp stage production, and complete peace of mind for our executive board.",
      clientName: "Dr. Chidi Okafor",
      eventType: "Corporate Summit · Central Business District",
      rating: 5,
    },
    {
      id: "t3",
      quote:
        "From the glasshouse tenting to the live orchestra cues, my 50th birthday felt like an editorial magazine come to life. Worth every naira.",
      clientName: "Chief (Mrs.) Folake Adeyemi",
      eventType: "Milestone Celebration · Asokoro",
      rating: 5,
    },
  ] satisfies TestimonialItem[],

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
