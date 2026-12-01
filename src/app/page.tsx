"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight,
  Palette,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { siteConfig, EventCategory } from "@/config/siteConfig";
import { useConcierge, EstimatorEventType } from "@/components/ConciergeContext";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";

const EVENT_VIBES = [
  {
    id: "royal",
    name: "Royal Traditional",
    eventType: "Wedding" as EstimatorEventType,
    tagline: "Opulent gold-and-ivory grandeur with cultural majesty.",
    swatches: ["#111111", "#B8923A", "#FAF7F2", "#78350F"],
    signatureTouch:
      "Suspended floral chandeliers, talking-drum entrance & VIP protocol.",
    gallerySlots: [
      "[REAL PHOTO — Royal Stage]",
      "[REAL PHOTO — Traditional Entrance]",
      "[REAL PHOTO — Gold Tablescape]",
    ],
  },
  {
    id: "blacktie",
    name: "Modern Black-Tie",
    eventType: "Birthday / Private Party" as EstimatorEventType,
    tagline: "Editorial minimalism, candlelight, and live orchestra.",
    swatches: ["#111111", "#E5DFD3", "#B8923A", "#27272A"],
    signatureTouch:
      "Glasshouse tenting, smoked-glass tablescapes & bespoke mixology.",
    gallerySlots: [
      "[REAL PHOTO — Glasshouse Tent]",
      "[REAL PHOTO — Candlelight]",
      "[REAL PHOTO — Live Orchestra]",
    ],
  },
  {
    id: "garden",
    name: "Garden Soirée",
    eventType: "Wedding" as EstimatorEventType,
    tagline: "Sunlit alabaster florals and breezy open-air elegance.",
    swatches: ["#FAF7F2", "#166534", "#D4AF5A", "#D6D3D1"],
    signatureTouch:
      "Botanical archways, acoustic strings & sunset champagne tower.",
    gallerySlots: [
      "[REAL PHOTO — Botanical Arch]",
      "[REAL PHOTO — Outdoor Dining]",
      "[REAL PHOTO — Champagne Tower]",
    ],
  },
  {
    id: "summit",
    name: "Executive Summit",
    eventType: "Corporate Event" as EstimatorEventType,
    tagline: "Precision-timed keynotes, LED stages, and diplomatic care.",
    swatches: ["#111111", "#181818", "#B8923A", "#3F3F46"],
    signatureTouch:
      "Curved LED wall, simultaneous translation & VVIP lounge.",
    gallerySlots: [
      "[REAL PHOTO — Keynote Stage]",
      "[REAL PHOTO — Delegate Hall]",
      "[REAL PHOTO — VVIP Lounge]",
    ],
  },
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
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeVibeId, setActiveVibeId] = useState(EVENT_VIBES[0].id);

  const featuredPortfolio = siteConfig.portfolio.filter((p) => p.featuredOnHome);
  const activeTestimonial = siteConfig.testimonials[testimonialIndex];
  const activeVibe =
    EVENT_VIBES.find((v) => v.id === activeVibeId) ?? EVENT_VIBES[0];

  const whatsappUrl = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappDefaultMessage
  )}`;

  return (
    <>
      {/* 1. Full-Screen Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-foreground text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#111111] via-[#1a1815] to-[#111111]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl space-y-7">
            <p className="animate-fade-up text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              {siteConfig.hero.eyebrow}
            </p>
            <h1
              className="animate-fade-up font-serif font-bold tracking-tight leading-[1.05]"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)",
                animationDelay: "100ms",
              }}
            >
              {siteConfig.hero.headline}
            </h1>
            <p
              className="animate-fade-up max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed"
              style={{ animationDelay: "200ms" }}
            >
              {siteConfig.hero.subheadline}
            </p>
            <div
              className="animate-fade-up flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              style={{ animationDelay: "280ms" }}
            >
              <button
                type="button"
                onClick={() => openConcierge()}
                className="rounded-lg bg-gold px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-gold-light transition-colors cursor-pointer"
              >
                {siteConfig.hero.primaryCta}
              </button>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-600 px-7 py-3.5 text-sm font-semibold text-white hover:border-gold-light hover:text-gold-light transition-colors"
              >
                {siteConfig.hero.secondaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip (Data-Driven Stats + Partner Venue Slots) */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {siteConfig.trustMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono text-3xl sm:text-4xl font-bold tabular-nums text-foreground">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-border-subtle pt-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-muted mb-5">
              Trusted Across Abuja&apos;s Premier Venues
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {siteConfig.partnerVenues.map((venue) => (
                <div
                  key={venue}
                  className="rounded-lg border border-dashed border-border-subtle bg-background px-4 py-3 text-center text-xs font-medium text-muted"
                >
                  {venue}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
                Our Expertise
              </p>
              <h2
                className="font-serif font-bold tracking-tight"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
              >
                Bespoke Event Architecture
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold-accessible transition-colors"
            >
              View All Packages &amp; Tiers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {siteConfig.coreServices.map((service, idx) => (
            <Reveal
              key={service.id}
              delayMs={idx * 70}
              className={
                service.bentoSpan === "wide" ? "md:col-span-7" : "md:col-span-5"
              }
            >
              <article className="group h-full rounded-xl border border-border-subtle bg-surface p-7 sm:p-8 flex flex-col justify-between hover:border-gold transition-colors">
                <div className="space-y-4">
                  <span className="font-mono text-xs font-semibold text-gold-accessible">
                    {service.number}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <ul className="pt-2 space-y-1.5 text-xs text-muted">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-gold" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-5 border-t hairline-gold flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      openConcierge(mapCategoryToEstimator(service.category))
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-gold-accessible transition-colors cursor-pointer"
                  >
                    Inquire About This
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Featured Portfolio (3 Large Editorial Cards) */}
      <section className="bg-surface border-y border-border-subtle py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
                  Selected Works
                </p>
                <h2
                  className="font-serif font-bold tracking-tight"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
                >
                  Featured Case Studies
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold-accessible transition-colors"
              >
                Explore Full Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredPortfolio.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80}>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="group block h-full rounded-xl border border-border-subtle bg-background overflow-hidden hover:border-gold transition-colors"
                >
                  <div className="h-60 bg-surface-muted border-b border-border-subtle flex items-center justify-center p-6 text-center">
                    <span className="text-xs font-mono text-muted">
                      {item.gallerySlots[0]}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-accessible">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-gold-accessible transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted line-clamp-2">
                      {item.brief}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted pt-3 border-t hairline-gold">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gold" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1 font-mono tabular-nums">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        {item.guestCount}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Moodboard ("Pick Your Event Vibe") */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="rounded-xl border border-border-subtle bg-surface p-7 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-accessible">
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
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeVibeId === vibe.id
                        ? "bg-foreground text-white"
                        : "border border-border-subtle bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {vibe.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6 rounded-xl bg-background p-6 border border-border-subtle">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeVibe.gallerySlots.map((slot) => (
                  <div
                    key={slot}
                    className="h-44 rounded-lg border border-dashed border-border-subtle bg-surface-muted flex items-center justify-center p-4 text-center text-xs font-mono text-muted"
                  >
                    {slot}
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {activeVibe.name}
                  </h3>
                  <p className="text-sm text-muted">{activeVibe.tagline}</p>
                  <p className="text-xs text-foreground">
                    <span className="font-semibold text-gold-accessible">
                      Signature Touch:
                    </span>{" "}
                    {activeVibe.signatureTouch}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    {activeVibe.swatches.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-8 w-8 rounded-lg border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openConcierge(activeVibe.eventType)}
                    className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-xs font-semibold text-white hover:bg-gold hover:text-foreground transition-colors cursor-pointer"
                  >
                    Estimate This Vibe
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Process Section (4-Step Horizontal Timeline) */}
      <section className="bg-foreground text-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                How We Work
              </p>
              <h2
                className="font-serif font-bold tracking-tight"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
              >
                The 4-Step Execution Framework
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.executionFramework.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="h-full rounded-xl border border-zinc-800 bg-surface-dark p-6 space-y-3 hover:border-gold/60 transition-colors">
                  <span className="font-mono text-2xl font-bold text-gold-light">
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

      {/* 7. Testimonials Carousel */}
      <section className="bg-surface border-b border-border-subtle py-20">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
              Client Reflections
            </p>
            <div className="rounded-xl border border-border-subtle bg-background p-8 sm:p-12 space-y-6">
              <div className="flex justify-center gap-1 text-gold">
                {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-foreground">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3 pt-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-xs font-bold text-gold-light">
                  {activeTestimonial.avatarLabel}
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-foreground">
                    {activeTestimonial.clientName}
                  </p>
                  <p className="text-xs text-muted">
                    {activeTestimonial.eventType}
                  </p>
                </div>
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
                className="rounded-lg border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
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
                className="rounded-lg border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Instagram Feed Placeholder */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-accessible">
              @helabellahevents
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              From the Studio Feed
            </h2>
          </div>
          <a
            href={siteConfig.brand.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold-accessible transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            Follow on Instagram
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((slot) => (
            <a
              key={slot}
              href={siteConfig.brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square rounded-xl border border-dashed border-border-subtle bg-surface-muted flex items-center justify-center p-4 text-center text-xs font-mono text-muted hover:border-gold transition-colors"
            >
              [INSTAGRAM POST 0{slot}]
            </a>
          ))}
        </div>
      </section>

      {/* 9. Strong Closing CTA with WhatsApp */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <Reveal>
          <div className="rounded-xl bg-foreground text-white border border-gold/40 p-10 sm:p-16 text-center space-y-6">
            <h2
              className="font-serif font-bold"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              Ready to host an extraordinary event?
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-300">
              Speak directly with our Abuja production desk or generate an
              indicative budget range in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto rounded-lg bg-gold px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-gold-light transition-colors"
              >
                Book a Discovery Call
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_clicked", { source: "closing_cta" })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-600 px-8 py-3.5 text-sm font-semibold text-white hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
