# Project Specification: Helabellah Events (Helabellah Empire Ltd)
**Document Type:** Product Requirements Document (PRD) & AI Coding Agent Design Prompt  
**Client:** Helabellah Empire Ltd (Brand Name: Helabellah Events)  
**Location:** A17 Mshel Estate, Teekay Street, Mshel Estate Lugbe, Abuja, FCT, Nigeria  
**Contact:** +234 813 126 9444 | Helabellahempireltd@gmail.com  
**Project Lead / Developer:** S.A Yusuf (saifyusuf.xyz)

---

## 1. Executive Summary & Goal
Build a high-converting, luxury event planning and event management web application for **Helabellah Events**, based in Abuja, Nigeria. The website must showcase their high-end event curation capabilities (weddings, corporate summits, social celebrations, and stage/decor production), capture qualified leads, integrate with Google Workspace/Analytics, and feature an interactive **AI Event Concierge & Budget Estimator**.

---

## 2. Visual Identity & Design System
The UI must reflect understated luxury, Nigerian hospitality warmth, and organizational precision—derived from the client's existing letterhead emblem.

### 2.1 Color Palette
* **Primary Accent (Helabellah Gold/Amber Gradient):** `linear-gradient(135deg, #FF7A00 0%, #FFB800 50%, #FFD600 100%)`
* **Solid Primary Gold (Buttons / Highlights):** `#F59E0B` (Hover: `#D97706`)
* **Primary Dark (Typography / Dark Sections):** `#141416` (Deep Charcoal)
* **Secondary Dark (Cards / Surfaces in Dark Mode):** `#1E1E22`
* **Background Light (Main Canvas):** `#FAF9F6` (Warm Alabaster / Ivory)
* **Surface White:** `#FFFFFF`
* **Muted Text:** `#52525B`
* **Subtle Borders:** `#E4E4E7`

### 2.2 Typography
* **Headings (Editorial Luxury):** `'Cormorant Garamond'` or `'Playfair Display'`, serif (Weights: 600, 700; tight letter-spacing `-0.02em`).
* **Body & UI Controls (Modern Clean):** `'Plus Jakarta Sans'` or `'Inter'`, sans-serif (Weights: 400, 500, 600).
* **Monospace / Badges / Numbers:** `'JetBrains Mono'` or tabular numerals (`font-variant-numeric: tabular-nums`) for pricing estimates, event metrics, and timelines.

### 2.3 Aesthetic & Motion Rules
* Generous whitespace, editorial asymmetry, subtle glassmorphism on floating navigation bars, and smooth scroll-reveal animations.
* **Strictly avoid** generic SaaS templates, neon gradients, or low-contrast text over busy event photos (always apply a dark vignette overlay `rgba(20, 20, 22, 0.55)` behind hero text).

---

## 3. Information Architecture & Page Flow

```text
/ (Home)
├── /services        (Tiered Event Packages & Service Breakdown)
├── /portfolio       (Filterable Event Gallery & Case Studies)
├── /about           (Brand Story, Abuja FCT Roots, Process & Team)
├── /contact         (Consultation Booking, Google Maps Embed & Direct WhatsApp)
└── [Global Modal/Drawer] AI Event Concierge & Instant Quote Estimator
```

---

## 4. Detailed Section-by-Section Specifications

### 4.1 Global Navigation & Persistent Elements
* **Sticky Navbar:**
  * Left: Helabellah Empire Ltd monogram emblem + wordmark (`HELABELLAH EVENTS`).
  * Center Links: `Home`, `Services`, `Portfolio`, `About`, `Contact`.
  * Right CTA: Primary button `"Plan Your Event"` (triggers AI Event Concierge drawer or scrolls to booking).
* **Floating WhatsApp Action Button (Bottom-Right):**
  * Direct deep link to `https://wa.me/2348131269444?text=Hello%20Helabellah%20Events%2C%20I%20would%20like%20to%20inquire%20about%20an%20event.`

### 4.2 Homepage (`/`)
1. **Hero Section:**
   * Full-viewport (`min-h-[90vh]`) background visual container supporting high-resolution imagery or muted background video loop.
   * Eyebrow badge: `ABUJA'S PREMIER EVENT ARCHITECTURE & MANAGEMENT`
   * H1 Headline: *"Curating Unforgettable Moments with Flawless Precision."*
   * Subheadline: *"From luxury weddings to high-profile corporate summits in Abuja and beyond—Helabellah Events brings your vision to life from concept to curtain call."*
   * Primary CTA: `"Launch AI Event Estimator"` (Gold gradient fill)
   * Secondary CTA: `"Explore Past Events"` (Ghost button with border)
2. **Trust & Metrics Strip:**
   * 4-column stat bar: `150+ Events Executed` | `100% On-Time Delivery` | `50+ Partner Venues in FCT` | `10k+ Guests Hosted`.
3. **Core Services Grid (4 Interactive Cards):**
   * **01. Full-Service Wedding Planning:** Venue sourcing, vendor curation, traditional & white wedding coordination.
   * **02. Corporate & Government Events:** Conferences, AGMs, product launches, diplomatic dinners, and protocol management.
   * **03. Social & Milestone Celebrations:** Luxury birthdays, anniversaries, bridal showers, and private dinners.
   * **04. Event Production & Day-Of Coordination:** Stage design, ambient lighting, sound engineering, and run-of-show execution.
   * *Each card includes an `"Inquire About This"` link that pre-selects that category in the estimator/form.*
4. **Featured Portfolio Masonry Grid:**
   * Filter pills (`All`, `Weddings`, `Corporate`, `Social`, `Production`).
   * 6 curated project cards with hover state revealing: Event Title, Venue/Location (e.g., *Abuja, FCT*), Guest Count, and `"View Case Study"` trigger.
5. **The Helabellah 4-Step Execution Framework:**
   * Horizontal step timeline: `01. Discovery & Vision` → `02. Budget & Vendor Architecture` → `03. Logistics & Rehearsal` → `04. Flawless Showtime`.
6. **Client Testimonials Carousel:**
   * Clean editorial quote cards featuring client name, event category, and verified rating.
7. **Pre-Footer Conversion Banner:**
   * Dark charcoal card with gold border accent: *"Ready to host an extraordinary event?"* + `"Book a Free Discovery Call"` button.

### 4.3 Services & Packages Page (`/services`)
* **Tier Comparison Table / Cards:**
  * **Tier 1: Day-Of Coordination** (For hosts who have booked vendors and need seamless execution).
  * **Tier 2: Partial Planning & Styling** (Vendor gap-filling, design direction, timeline management).
  * **Tier 3: Bespoke Full-Service Production** (End-to-end white-glove planning, budgeting, design, and full onsite team).
* **Add-On Capabilities:** Guest RSVP management, security/protocol coordination, custom decor fabrication, and audiovisual production.

### 4.4 Portfolio Page (`/portfolio`)
* Interactive category filter + lightbox/modal detail view for each event showing:
  * Event Overview & Client Brief
  * Guest Count & Location
  * Key Deliverables (Decor, Catering Coordination, Stage/AV)
  * Photo Gallery Grid

### 4.5 Contact & Consultation Page (`/contact`)
* Two-column layout:
  * **Left Column:** Direct contact details (`A17 Mshel Estate, Teekay Street, Mshel Estate Lugbe, FCT, Nigeria`, `+234 813 126 9444`, `Helabellahempireltd@gmail.com`), office hours, and embedded **Google Maps** iframe centered on Lugbe, Abuja.
  * **Right Column:** Multi-field Inquiry Form (Full Name, Email, WhatsApp Number, Event Type, Estimated Guest Count, Target Date, Estimated Budget Range, Event Notes) + option to pick a consultation time slot.

---

## 5. AI Event Concierge & Instant Estimator (Core Interactive Feature)
Implement an interactive slide-over drawer or embedded multi-step wizard named **"Helabellah AI Event Concierge"**:

1. **Step 1 — Event Parameters:**
   * Event Type (`Wedding`, `Corporate Event`, `Birthday / Private Party`, `Day-Of Coordination`)
   * Estimated Guest Count (Slider: `50` to `1,000+`)
   * Target Location (`Abuja FCT`, `Lagos`, `Other / Destination`)
   * Desired Service Tier (`Coordination Only`, `Partial Planning`, `Full Luxury Production`)
2. **Step 2 — Instant AI Summary & Checklist:**
   * Generates a tailored planning timeline (e.g., *6-month prep checklist*), recommended vendor categories, and a dynamic **Estimated Budget Range** in NGN (`₦`) / USD (`$`) based on configurable baseline formulas.
3. **Step 3 — Lead Capture & Handoff:**
   * Prompts user for Name, WhatsApp Number, and Email to email/download their custom event brief or send it straight to Helabellah's WhatsApp (`+234 813 126 9444`) with pre-populated event details.

---

## 6. Google Ecosystem & Technical Integrations
1. **Google Analytics 4 (GA4) & Tag Manager:**
   * Track custom conversion events: `estimator_started`, `estimator_completed`, `consultation_booked`, and `whatsapp_clicked`.
2. **Google Workspace / Webhook Lead Routing:**
   * Form and AI Concierge submissions dispatch structured JSON payloads to a webhook (e.g., Google Apps Script / Make / Resend) that appends a row to a **Google Sheets CRM** and sends an email alert to `Helabellahempireltd@gmail.com`.
3. **Google Calendar Booking Integration:**
   * Support embedding a Google Calendar Appointment Schedule URL or syncing consultation slots.
4. **Local SEO & Schema Markup:**
   * Include `EventPlanner` JSON-LD structured data in `<head>` with business name, phone, email, and Lugbe, Abuja FCT geo-coordinates.
   * Semantic HTML5 tags, descriptive `alt` attributes, OpenGraph social share cards, and Lighthouse performance score > 90.

---

## 7. Instructions for the Coding Agent
* **Framework Preference:** Build using modern responsive HTML5/Tailwind CSS or React/Next.js (TypeScript) with clean, modular components and zero hardcoded broken image links (use clean curated placeholders where client photography is pending).
* **Data Separation:** Store all services, packages, portfolio items, testimonials, and AI estimator pricing multipliers in a single centralized `siteConfig.ts` (or JSON data object) so the developer can easily swap in the client's final copy, photos, and pricing rules upon onboarding completion.
* **Responsiveness:** Mobile-first execution—ensure tables, masonry grids, and the AI Concierge drawer work smoothly on mobile viewports (`375px` up to `1440px+`).