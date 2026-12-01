"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { siteConfig, EventCategory } from "@/config/siteConfig";
import { useConcierge, EstimatorEventType } from "@/components/ConciergeContext";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { Marquee } from "@/components/Marquee";
import { PinnedGallery } from "@/components/PinnedGallery";
import { ParallaxImage } from "@/components/ParallaxImage";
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
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0.35]);

  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processScroll } = useScroll({
    target: processRef,
    offset: ["start center", "end center"],
  });
  const lineScaleY = useTransform(processScroll, [0, 1], [0, 1]);

  const activeTestimonial = siteConfig.testimonials[testimonialIndex];
  const whatsappUrl = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappDefaultMessage
  )}`;

  return (
    <>
      {/* 1. Full-Viewport Hero with Video + Poster Fallback */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-end pb-20 sm:pb-28 bg-foreground text-white overflow-hidden noise-overlay"
      >
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/celebration-3d.jpg"
            className="h-full w-full object-cover animate-ken-burns opacity-50"
          >
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-[#111111]/40"
          />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-32">
          <div className="max-w-5xl space-y-6">
            <p className="eyebrow-label-light">{siteConfig.hero.eyebrow}</p>
            <SplitText
              as="h1"
              text="Quietly Extraordinary Events, Engineered in Abuja."
              italicWord="Extraordinary"
              className="font-serif font-light tracking-[-0.02em] leading-[0.96] text-white"
            />
            <style jsx global>{`
              h1.font-serif {
                font-size: clamp(3.25rem, 8.5vw, 8.25rem);
              }
            `}</style>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[54ch] text-base sm:text-lg text-zinc-300 leading-[1.7]"
            >
              {siteConfig.hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => openConcierge()}
                className="group inline-flex items-center justify-center gap-3 rounded-[4px] bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:bg-gold-light transition-colors cursor-pointer"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:border-gold-light hover:text-gold-light transition-colors"
              >
                {siteConfig.hero.secondaryCta}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 right-8 hidden sm:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-400"
        >
          <span>Scroll</span>
          <span className="h-8 w-px bg-gold/60" />
        </motion.div>
      </section>

      {/* 2. Marquee Band */}
      <Marquee />

      {/* 3. Trust Strip */}
      <section className="border-b hairline-gold bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {siteConfig.trustMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-serif text-4xl sm:text-5xl font-light tabular-nums text-foreground">
                {metric.value}
              </p>
              <p className="eyebrow-label">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Services — Sticky Stacked Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-5">
            <p className="eyebrow-label">Our Expertise</p>
            <SplitText
              text="Bespoke Event Architecture"
              italicWord="Architecture"
              className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.02]"
            />
            <p className="max-w-[44ch] text-base text-body-ink leading-[1.7]">
              Every celebration is engineered from the ground up—blending
              cultural reverence, spatial design, and calm onsite command.
            </p>
            <Link
              href="/services"
              className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-foreground pt-2"
            >
              <span>Explore All Tiers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {siteConfig.coreServices.map((service, idx) => (
              <div
                key={service.id}
                style={{ top: `${96 + idx * 18}px` }}
                className="lg:sticky rounded-[6px] border border-border-subtle bg-surface p-8 sm:p-10 shadow-sm space-y-5"
              >
                <div className="flex items-baseline justify-between border-b hairline-gold pb-4">
                  <span className="font-serif text-5xl font-light text-foreground/20">
                    {service.number}
                  </span>
                  <span className="eyebrow-label">{service.category}</span>
                </div>
                <h3 className="font-serif text-3xl font-normal text-foreground">
                  {service.title}
                </h3>
                <p className="max-w-[56ch] text-sm sm:text-base text-body-ink leading-[1.7]">
                  {service.shortDescription}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openConcierge(mapCategoryToEstimator(service.category))
                  }
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-foreground cursor-pointer"
                >
                  <span>Inquire About This</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Portfolio — Pinned Horizontal Scroll on Desktop */}
      <section className="bg-surface border-y hairline-gold py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="eyebrow-label">Selected Works</p>
            <SplitText
              text="Curated Portfolio"
              italicWord="Portfolio"
              className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.02]"
            />
          </div>
          <Link
            href="/portfolio"
            className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-foreground"
          >
            <span>View Full Archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <PinnedGallery items={siteConfig.portfolio} />
      </section>

      {/* 6. Editorial Imagery Pair */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ParallaxImage
              aspect="4/5"
              hairlineFrame
              placeholderLabel="Abuja Ballroom — Floral Chandelier & Candlelight"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="eyebrow-label">The Helabellah Standard</p>
            <SplitText
              text="Hospitality With Protocol Precision"
              italicWord="Precision"
              className="font-serif text-4xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.05]"
            />
            <p className="max-w-[54ch] text-base text-body-ink leading-[1.7]">
              From Maitama estate weddings to high-security diplomatic summits,
              every cue, floral installation, and VIP arrival is choreographed
              to the second.
            </p>
            <Link
              href="/about"
              className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-foreground"
            >
              <span>Our Story &amp; Team</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Process — Drawing Vertical Gold Line */}
      <section className="bg-foreground text-white py-24 sm:py-32 noise-overlay">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-16">
            <p className="eyebrow-label-light">How We Work</p>
            <SplitText
              text="The 4-Step Execution Framework"
              italicWord="Framework"
              className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.02] text-white"
            />
          </div>

          <div ref={processRef} className="relative pl-8 sm:pl-12 space-y-14">
            <div
              aria-hidden="true"
              className="absolute left-2 top-2 bottom-2 w-px bg-zinc-800"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="absolute left-2 top-2 bottom-2 w-px bg-gold"
            />

            {siteConfig.executionFramework.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[45px] top-2 h-2.5 w-2.5 rounded-full bg-gold"
                  />
                  <span className="font-serif text-3xl font-light text-gold-light">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="max-w-[56ch] text-sm sm:text-base text-zinc-400 leading-[1.7]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Carousel */}
      <section className="bg-surface border-b hairline-gold py-24">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <p className="eyebrow-label">Client Reflections</p>
            <div className="rounded-[6px] border border-border-subtle bg-background p-8 sm:p-14 space-y-6">
              <div className="flex justify-center gap-1 text-gold">
                {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-serif text-2xl sm:text-4xl font-light italic leading-snug text-foreground">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
              <div className="pt-2">
                <p className="text-sm font-semibold text-foreground">
                  {activeTestimonial.clientName}
                </p>
                <p className="text-xs text-muted">
                  {activeTestimonial.eventType}
                </p>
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
                className="rounded-[4px] border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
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
                className="rounded-[4px] border border-border-subtle p-2.5 hover:border-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. Closing CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <Reveal>
          <div className="rounded-[6px] bg-foreground text-white border border-gold/40 p-10 sm:p-16 text-center space-y-6 noise-overlay">
            <p className="eyebrow-label-light">Begin Your Inquiry</p>
            <h2
              className="font-serif font-light text-white"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
            >
              Ready to host an <span className="italic text-gold-light">extraordinary</span> event?
            </h2>
            <p className="mx-auto max-w-[52ch] text-sm sm:text-base text-zinc-300 leading-[1.7]">
              Speak directly with our Abuja production desk or generate an
              indicative budget range in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto rounded-[4px] bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:bg-gold-light transition-colors"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
            <div className="pt-4">
              <a
                href={siteConfig.brand.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-gold-light transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                @helabellahevents
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
