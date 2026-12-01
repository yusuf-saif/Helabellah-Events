"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Star,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight,
  Palette,
} from "lucide-react";
import {
  siteConfig,
  EventCategory,
  PortfolioItem,
} from "@/config/siteConfig";
import { useConcierge, EstimatorEventType } from "@/components/ConciergeContext";
import { PortfolioLightbox } from "@/components/PortfolioLightbox";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

const CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Weddings",
  "Corporate",
  "Social",
  "Production",
];

const EVENT_VIBES = [
  {
    id: "royal",
    name: "Royal Traditional",
    eventType: "Wedding" as EstimatorEventType,
    tagline: "Opulent gold-and-ivory grandeur with cultural majesty.",
    swatches: ["#141416", "#F59E0B", "#FAF9F6", "#78350F"],
    signatureTouch: "Suspended floral chandeliers, talking-drum entrance & VIP protocol.",
  },
  {
    id: "blacktie",
    name: "Modern Black-Tie",
    eventType: "Birthday / Private Party" as EstimatorEventType,
    tagline: "Editorial minimalism, candlelight, and live orchestra.",
    swatches: ["#09090B", "#E4E4E7", "#D97706", "#27272A"],
    signatureTouch: "Glasshouse tenting, smoked-glass tablescapes & bespoke mixology.",
  },
  {
    id: "garden",
    name: "Garden Soirée",
    eventType: "Wedding" as EstimatorEventType,
    tagline: "Sunlit alabaster florals and breezy open-air elegance.",
    swatches: ["#FAF9F6", "#166534", "#FBBF24", "#D6D3D1"],
    signatureTouch: "Botanical archways, acoustic strings & sunset champagne tower.",
  },
  {
    id: "summit",
    name: "Executive Summit",
    eventType: "Corporate Event" as EstimatorEventType,
    tagline: "Precision-timed keynotes, LED stages, and diplomatic care.",
    swatches: ["#141416", "#1E1E22", "#F59E0B", "#3F3F46"],
    signatureTouch: "18m curved LED wall, simultaneous translation & VVIP lounge.",
  },
];

const MARQUEE_ITEMS = [
  "ABUJA LUXURY WEDDINGS",
  "DIPLOMATIC PROTOCOL",
  "3D STAGE ARCHITECTURE",
  "BESPOKE FLORAL DESIGN",
  "CORPORATE SUMMITS",
  "VIP GUEST CONCIERGE",
];

function mapCategoryToEstimator(cat: EventCategory): EstimatorEventType {
  switch (cat) {
    case "Weddings":
      return "Wedding";
    case "Corporate":
      return "Corporate Event";
    case "Social":
      return "Birthday / Private Party";
    case "Production":
      return "Day-Of Coordination";
  }
}

export default function HomePage() {
  const { openConcierge } = useConcierge();
  const [activeCategory, setActiveCategory] = useState<"All" | EventCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeVibeId, setActiveVibeId] = useState(EVENT_VIBES[0].id);

  const filteredPortfolio =
    activeCategory === "All"
      ? siteConfig.portfolio
      : siteConfig.portfolio.filter((p) => p.category === activeCategory);

  const activeTestimonial = siteConfig.testimonials[testimonialIndex];
  const activeVibe =
    EVENT_VIBES.find((v) => v.id === activeVibeId) ?? EVENT_VIBES[0];

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-foreground text-white">
        <img
          src={siteConfig.hero.backgroundImage}
          alt="Luxury Abuja event ballroom curated by Helabellah Events"
          className="absolute inset-0 h-full w-full object-cover animate-hero-zoom"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(20, 20, 22, 0.55)" }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 text-center space-y-7">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-black/45 px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-amber-300 backdrop-blur-xs animate-float-slow">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            {siteConfig.hero.eyebrow}
          </div>
          <h1
            className="animate-fade-up font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]"
            style={{ animationDelay: "120ms" }}
          >
            Curating{" "}
            <span className="italic font-semibold gold-gradient-text">
              Unforgettable Moments
            </span>{" "}
            with Flawless Precision.
          </h1>
          <p
            className="animate-fade-up mx-auto max-w-2xl text-base sm:text-lg text-zinc-200 leading-relaxed"
            style={{ animationDelay: "220ms" }}
          >
            {siteConfig.hero.subheadline}
          </p>
          <div
            className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            style={{ animationDelay: "320ms" }}
          >
            <button
              type="button"
              onClick={() => openConcierge()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full gold-gradient px-7 py-3.5 text-sm font-semibold text-foreground shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              {siteConfig.hero.primaryCta}
            </button>
            <Link
              href="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-black/25 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/15 hover:scale-105 transition-all"
            >
              {siteConfig.hero.secondaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Event Marquee */}
      <div className="bg-foreground text-amber-300 border-y border-amber-500/30 py-3 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono uppercase tracking-[0.25em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-amber-500">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Trust & Metrics Strip */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {siteConfig.trustMetrics.map((metric, idx) => (
            <Reveal key={metric.label} delayMs={idx * 90}>
              <div className="space-y-1">
                <p className="font-mono text-3xl sm:text-4xl font-bold tabular-nums text-foreground">
                  <CountUp value={metric.value} />
                </p>
                <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Event Vibe & Moodboard Selector */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20">
        <Reveal>
          <div className="rounded-3xl border border-border-subtle bg-surface p-7 sm:p-10 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
                  <Palette className="h-3.5 w-3.5" />
                  Interactive Moodboard
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                  Pick Your Event Vibe
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {EVENT_VIBES.map((vibe) => (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => setActiveVibeId(vibe.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      activeVibeId === vibe.id
                        ? "gold-gradient text-foreground shadow-sm scale-105"
                        : "border border-border-subtle bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {vibe.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl bg-background p-6 border border-border-subtle">
              <div className="md:col-span-5 space-y-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {activeVibe.name}
                </h3>
                <p className="text-sm text-muted">{activeVibe.tagline}</p>
                <p className="text-xs text-foreground pt-1">
                  <span className="font-semibold text-gold-hover">
                    Signature Touch:
                  </span>{" "}
                  {activeVibe.signatureTouch}
                </p>
                <div className="flex items-center gap-2 pt-3">
                  {activeVibe.swatches.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-8 w-8 rounded-full border border-black/10 shadow-xs transition-transform hover:scale-110"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <img
                  src="/images/celebration-3d.jpg"
                  alt="3D Stylized Celebration Illustration"
                  className="h-44 w-44 sm:h-52 sm:w-52 rounded-2xl object-cover shadow-lg border border-amber-400/30 animate-float-slow"
                />
              </div>
              <div className="md:col-span-3 flex justify-start md:justify-end">
                <button
                  type="button"
                  onClick={() => openConcierge(activeVibe.eventType)}
                  className="inline-flex items-center gap-1.5 rounded-full gold-gradient px-6 py-3 text-xs font-semibold text-foreground shadow-md hover:scale-105 transition-transform cursor-pointer"
                >
                  Estimate This Vibe
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Core Services Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
                Our Expertise
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
                Bespoke Event Architecture
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold-hover transition-colors"
            >
              View All Packages &amp; Tiers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.coreServices.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 80}>
              <article className="group h-full rounded-2xl border border-border-subtle bg-surface overflow-hidden flex flex-col justify-between hover:border-gold hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(20,20,22,0.7) 0%, rgba(20,20,22,0.1) 60%)",
                    }}
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-black/60 backdrop-blur-xs border border-amber-400/40 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                    {service.number}
                  </span>
                </div>
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-border-subtle flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        openConcierge(mapCategoryToEstimator(service.category))
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-gold-hover transition-colors cursor-pointer"
                    >
                      Inquire About This
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Featured Portfolio Masonry Grid */}
      <section className="bg-surface border-y border-border-subtle py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
                  Selected Works
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
                  Curated Portfolio
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-foreground text-white scale-105"
                        : "border border-border-subtle bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article
                  onClick={() => setSelectedProject(item)}
                  className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-border-subtle hover:border-gold transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 transition-opacity"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(20,20,22,0.88) 10%, rgba(20,20,22,0.15) 70%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-2">
                    <span className="inline-block rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                    <div className="flex items-center justify-between text-xs text-zinc-300 pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-amber-400" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1 font-mono tabular-nums">
                        <Users className="h-3.5 w-3.5 text-amber-400" />
                        {item.guestCount}
                      </span>
                    </div>
                    <p className="pt-1 text-xs font-semibold text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      View Case Study →
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Helabellah 4-Step Execution Framework */}
      <section className="bg-foreground text-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                How We Work
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
                The 4-Step Execution Framework
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.executionFramework.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div className="h-full rounded-2xl border border-zinc-800 bg-surface-dark p-6 space-y-3 hover:border-amber-500/60 hover:-translate-y-1 transition-all duration-300">
                  <span className="font-mono text-2xl font-bold gold-gradient-text">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Testimonials Carousel */}
      <section className="bg-surface border-t border-border-subtle py-20">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
              Client Reflections
            </p>
            <div className="rounded-2xl border border-border-subtle bg-background p-8 sm:p-12 space-y-6">
              <div className="flex justify-center gap-1 text-gold">
                {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-foreground">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {activeTestimonial.clientName}
                </p>
                <p className="text-xs text-muted">{activeTestimonial.eventType}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((i) =>
                    i === 0 ? siteConfig.testimonials.length - 1 : i - 1
                  )
                }
                className="rounded-full border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIndex(
                    (i) => (i + 1) % siteConfig.testimonials.length
                  )
                }
                className="rounded-full border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Pre-Footer Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal>
          <div className="rounded-3xl bg-foreground text-white border border-amber-500/40 p-10 sm:p-16 text-center space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">
              Ready to host an extraordinary event?
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-300">
              Book a private discovery call with our Abuja production desk or
              generate an instant budget estimate in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto rounded-full gold-gradient px-8 py-3.5 text-sm font-semibold text-foreground shadow-md hover:scale-105 transition-transform"
              >
                Book a Free Discovery Call
              </Link>
              <button
                type="button"
                onClick={() => openConcierge()}
                className="w-full sm:w-auto rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Launch AI Estimator
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <PortfolioLightbox
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
