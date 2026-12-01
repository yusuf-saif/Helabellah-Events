import React from "react";
import Link from "next/link";
import { MapPin, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
            About {siteConfig.brand.legalName}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
            Nigerian Hospitality Meets Architectural Precision
          </h1>
          <p className="text-base text-muted leading-relaxed">
            Headquartered in Lugbe, Abuja FCT, <strong>Helabellah Events</strong>{" "}
            was founded to elevate event management in Nigeria&apos;s capital from
            ad-hoc coordination to disciplined, luxury event architecture.
          </p>
          <p className="text-base text-muted leading-relaxed">
            From royal traditional weddings in Maitama to high-security diplomatic
            summits in the Central Business District, our team blends warm Nigerian
            hospitality with minute-by-minute technical execution.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full gold-gradient px-7 py-3 text-sm font-semibold text-foreground shadow-sm hover:opacity-95"
            >
              Schedule a Studio Consultation
            </Link>
          </div>
        </div>

        <div className="relative h-96 sm:h-[460px] rounded-3xl overflow-hidden border border-border-subtle">
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
            alt="Helabellah Events luxury table styling in Abuja"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Clock,
            title: "100% On-Time Delivery",
            desc: "Every vendor call-time, lighting cue, and banquet course runs on a master-engineered run-of-show.",
          },
          {
            icon: ShieldCheck,
            title: "Vetted FCT Partner Network",
            desc: "Direct access to 50+ premier Abuja venues, diplomatic security details, and master artisans.",
          },
          {
            icon: Sparkles,
            title: "Understated Luxury",
            desc: "Editorial styling, bespoke floral & stage fabrication, and calm, white-glove guest care.",
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-border-subtle bg-surface p-7 space-y-3"
          >
            <pillar.icon className="h-6 w-6 text-gold-hover" />
            <h2 className="font-serif text-xl font-bold">{pillar.title}</h2>
            <p className="text-sm text-muted leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border-subtle bg-surface p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-gold-hover shrink-0 mt-1" />
          <div>
            <h3 className="font-serif text-lg font-bold">Abuja Studio</h3>
            <p className="text-sm text-muted">{siteConfig.brand.address}</p>
          </div>
        </div>
        <span className="text-xs font-mono text-muted">
          {siteConfig.brand.officeHours}
        </span>
      </div>
    </div>
  );
}
