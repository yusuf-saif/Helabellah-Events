"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Star,
  MessageCircle,
  Phone,
  Sparkles,
  ShieldCheck,
  Award,
  MapPin,
} from "lucide-react";
import { siteConfig, EventCategory } from "@/config/siteConfig";
import { useConcierge, EstimatorEventType } from "@/components/ConciergeContext";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { trackEvent } from "@/lib/analytics";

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
  const [slideIndex, setSlideIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % siteConfig.hero.slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = siteConfig.hero.slides[slideIndex];
  const activeTestimonial = siteConfig.testimonials[testimonialIndex];
  const whatsappUrl = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappDefaultMessage
  )}`;

  return (
    <>
      {/* 1. Full-Width 4-Slide Hero */}
      <section className="relative min-h-[88vh] flex flex-col justify-between bg-plum text-white overflow-hidden">
        {/* Background Slide + Plum-Tinted Gradient Overlay */}
        <div className="absolute inset-0">
          <Image
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.label}
            fill
            priority
            sizes="100vw"
            className="object-cover animate-ken-burns"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#241420]/95 via-[#35202F]/75 to-[#35202F]/55"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-20 pb-10 flex-1 flex flex-col justify-center">
          <div className="max-w-5xl space-y-6">
            <p className="eyebrow-plum-light">{siteConfig.hero.eyebrow}</p>
            <h1
              className="font-extralight uppercase tracking-[0.09em] leading-[1.06] text-white"
              style={{ fontSize: "clamp(2.5rem, 6.2vw, 5.75rem)" }}
            >
              {siteConfig.hero.headlineLead}{" "}
              <span className="font-semibold text-mauve-light">
                {siteConfig.hero.headlineEmphasis}
              </span>
            </h1>
            <p className="max-w-xl text-base sm:text-[17px] text-zinc-200 leading-[1.75]">
              {siteConfig.hero.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openConcierge()}
                className="group h-12 inline-flex items-center gap-2.5 rounded-full mauve-pill-gradient px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href="/portfolio"
                className="h-12 inline-flex items-center gap-2 rounded-full border border-white/40 px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:border-mauve-light hover:text-mauve-light transition-colors"
              >
                {siteConfig.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Chips + Trust Stats (Left) & Slider Controls (Right) */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {siteConfig.hero.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => openConcierge(mapCategoryToEstimator(chip))}
                  className="rounded-full border border-white/25 bg-white/10 backdrop-blur-xs px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white hover:bg-mauve hover:text-plum transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-8 text-xs">
              {siteConfig.trustMetrics.map((m) => (
                <div key={m.label} className="flex items-baseline gap-2">
                  <span className="font-semibold text-lg text-mauve-light tabular-nums">
                    {m.value}
                  </span>
                  <span className="text-zinc-300 uppercase tracking-[0.14em] text-[10px]">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 mr-2">
              {siteConfig.hero.slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    slideIndex === idx ? "w-8 bg-mauve-light" : "w-3 bg-white/35"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIndex((i) =>
                  i === 0 ? siteConfig.hero.slides.length - 1 : i - 1
                )
              }
              className="h-10 w-10 rounded-full border border-white/30 flex items-center justify-center hover:border-mauve-light cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() =>
                setSlideIndex((i) => (i + 1) % siteConfig.hero.slides.length)
              }
              className="h-10 w-10 rounded-full border border-white/30 flex items-center justify-center hover:border-mauve-light cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Mauve Ticker */}
      <Marquee />

      {/* 3. Welcome Section with Rotating Circular Badge */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-[72px] lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="eyebrow-plum">{siteConfig.welcome.eyebrow}</p>
            <h2
              className="font-light uppercase tracking-[0.1em] leading-[1.12] text-foreground"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              {siteConfig.welcome.headingLead}{" "}
              <span className="font-semibold text-mauve">
                {siteConfig.welcome.headingEmphasis}
              </span>
            </h2>

            {/* Rotating Circular Badge */}
            <div className="pt-4">
              <div className="relative h-28 w-28 flex items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full animate-spin-slow"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="badgeCircle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="fill-plum text-[9.5px] uppercase tracking-[0.22em] font-medium">
                    <textPath href="#badgeCircle">
                      PRECISION ✦ ELEGANCE ✦ PROTOCOL ✦
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-serif italic text-xl text-plum">
                  HE
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7 space-y-10">
            <p className="text-[17px] leading-[1.75] text-foreground">
              {siteConfig.welcome.body}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-border-subtle pt-8">
              {siteConfig.welcome.values.map((val) => (
                <div key={val.number} className="space-y-2">
                  <span className="text-xs font-semibold text-mauve tracking-widest">
                    {val.number}
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-plum">
                    {val.title}
                  </h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Services — EVENTS, REFINED */}
      <section className="bg-white border-y border-border-subtle py-[72px] lg:py-[120px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow-plum">— WHAT WE DO</p>
              <h2
                className="font-light uppercase tracking-[0.1em] leading-[1.1]"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
              >
                EVENTS, <span className="font-semibold text-mauve">REFINED</span>
              </h2>
              <p className="text-base text-foreground/80 max-w-xl">
                From weddings to diplomatic galas, every event is planned and
                run by a dedicated production team.
              </p>
            </div>
            <div className="lg:col-span-5 card-plum-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-plum">
                  Not sure where to start?
                </p>
                <p className="text-xs text-foreground/75">
                  Tell us your event and we will point you to the right package,
                  no pressure.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 h-11 inline-flex items-center justify-center gap-2 rounded-full bg-plum px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-mauve hover:text-plum transition-colors"
              >
                ASK ON WHATSAPP
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.coreServices.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 70}>
                <article className="card-plum-surface p-7 h-full flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tracking-widest text-mauve">
                          {service.number}
                        </span>
                        {service.badge && (
                          <span className="rounded-full bg-lavender border border-mauve/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-plum">
                            {service.badge}
                          </span>
                        )}
                      </div>
                      <span className="h-9 w-9 rounded-full bg-lavender border border-border-subtle flex items-center justify-center text-plum">
                        <Sparkles className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="text-lg font-medium uppercase tracking-[0.08em] text-plum">
                      {service.title}
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="divide-y divide-border-subtle border-t border-border-subtle pt-2 text-xs text-foreground/80">
                      {service.deliverables.map((d) => (
                        <li key={d} className="py-2">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openConcierge(mapCategoryToEstimator(service.category))
                    }
                    className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum hover:text-mauve transition-colors cursor-pointer"
                  >
                    Inquire <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/services"
              className="h-12 inline-flex items-center gap-2 rounded-full border border-plum px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum hover:bg-plum hover:text-white transition-colors"
            >
              VIEW ALL SERVICES
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-[72px] lg:py-[120px] space-y-12">
        <div className="space-y-3">
          <p className="eyebrow-plum">— WHY CHOOSE US</p>
          <h2
            className="font-light uppercase tracking-[0.1em] leading-[1.1]"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
          >
            EXECUTION YOU CAN{" "}
            <span className="font-semibold text-mauve">TRUST</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.whyChooseUs.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 80}>
              <div className="card-plum-surface p-7 h-full space-y-3">
                <ShieldCheck className="h-5 w-5 text-mauve" />
                <h3 className="text-base font-semibold uppercase tracking-[0.08em] text-plum">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Process — Deep Plum Band with Thin Gold Dividers */}
      <section className="bg-plum text-white py-[72px] lg:py-[120px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3">
            <p className="eyebrow-plum-light">— OUR PROCESS</p>
            <h2
              className="font-light uppercase tracking-[0.1em] text-white"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              FROM CONCEPT TO{" "}
              <span className="font-semibold text-mauve-light">SHOWTIME</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gold/35 border-y border-gold/35">
            {siteConfig.executionFramework.map((step) => (
              <div key={step.step} className="p-6 sm:p-8 space-y-3">
                <span className="text-xs font-semibold tracking-widest text-gold">
                  {step.step}
                </span>
                <h3 className="text-base font-medium uppercase tracking-[0.08em] text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Team — Arch-Top Portraits (commented out per request)
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-[72px] lg:py-[120px] space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="eyebrow-plum">— OUR SPECIALISTS</p>
            <h2
              className="font-light uppercase tracking-[0.1em]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              MEET THE <span className="font-semibold text-mauve">TEAM</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="h-12 inline-flex items-center justify-center rounded-full bg-plum px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-mauve hover:text-plum transition-colors"
          >
            BOOK WITH A PLANNER
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.about.team.map((member) => (
            <div key={member.name} className="space-y-4 text-center">
              <div className="relative mx-auto w-full max-w-xs aspect-[3/4] rounded-t-full rounded-b-2xl bg-lavender border border-border-subtle overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-plum">{member.name}</h3>
                <p className="text-[11px] uppercase tracking-[0.22em] text-mauve font-medium">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      */}

      {/* 8. Testimonials Carousel */}
      <section className="bg-white border-y border-border-subtle py-[72px] lg:py-[120px]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <p className="eyebrow-plum">— CLIENT REFLECTIONS</p>
          <div className="card-plum-surface p-8 sm:p-12 space-y-6">
            <div className="flex justify-center gap-1 text-gold">
              {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl text-plum leading-snug">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="h-10 w-10 rounded-full bg-plum text-mauve-light flex items-center justify-center text-xs font-semibold">
                {activeTestimonial.avatarLabel}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-plum">
                  {activeTestimonial.clientName}
                </p>
                <p className="text-xs text-foreground/70">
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
              className="h-10 w-10 rounded-full border border-border-subtle flex items-center justify-center hover:border-mauve cursor-pointer"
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
              className="h-10 w-10 rounded-full border border-border-subtle flex items-center justify-center hover:border-mauve cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. Visit The Studio */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-[72px] lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="eyebrow-plum">— VISIT THE STUDIO</p>
            <h2
              className="font-light uppercase tracking-[0.1em]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              YOUR EVENT{" "}
              <span className="font-semibold text-mauve">STARTS HERE</span>
            </h2>
            <p className="text-base text-foreground/80 max-w-md">
              Book your discovery call in a minute on WhatsApp, or give us a
              call. We will take it from there.
            </p>
            <div className="space-y-2 text-sm text-foreground/80">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-mauve shrink-0 mt-1" />
                <span>{siteConfig.brand.address}</span>
              </p>
              <p>{siteConfig.brand.officeHours}</p>
              <p>{siteConfig.brand.email}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_clicked", { source: "visit_section" })
                }
                className="h-12 inline-flex items-center gap-2 rounded-full mauve-pill-gradient px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="h-4 w-4" />
                BOOK ON WHATSAPP
              </a>
              <a
                href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
                className="h-12 inline-flex items-center gap-2 rounded-full border border-plum px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:bg-plum hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                CALL {siteConfig.brand.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[24px] overflow-hidden border border-border-subtle bg-white h-80 sm:h-96">
            <iframe
              title="Helabellah Events Lugbe Abuja Location"
              src="https://www.google.com/maps?q=Mshel+Estate+Lugbe+Abuja+Nigeria&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
