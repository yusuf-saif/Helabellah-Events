import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
      {/* Two-Column Storytelling + Founder Portrait Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
            About {siteConfig.brand.name}
          </p>
          <h1
            className="font-serif font-bold tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
          >
            Nigerian Hospitality Meets Architectural Precision
          </h1>
          <p className="text-base text-muted leading-relaxed">
            Founded in {siteConfig.brand.yearFounded} and headquartered in
            Abuja, <strong>{siteConfig.brand.name}</strong> was built to elevate
            event management in Nigeria&apos;s capital from ad-hoc coordination
            to disciplined, protocol-grade event architecture.
          </p>
          <p className="text-base text-muted leading-relaxed">
            With {siteConfig.brand.yearsInBusiness} of hands-on production, our
            studio pairs warm Nigerian hospitality with minute-by-minute
            technical execution across weddings, diplomatic summits, and private
            milestones.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-gold hover:text-foreground transition-colors"
            >
              Schedule a Studio Consultation
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-[420px] rounded-t-full rounded-b-2xl border border-border-subtle bg-lavender overflow-hidden">
            <Image
              src={siteConfig.about.founderImage}
              alt={siteConfig.about.founderName}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="text-center pt-4">
            <p className="font-serif text-lg font-bold text-foreground">
              {siteConfig.about.founderName}
            </p>
            <p className="text-xs text-muted">{siteConfig.about.founderTitle}</p>
          </div>
        </div>
      </div>

      {/* Values */}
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
            className="rounded-xl border border-border-subtle bg-surface p-7 space-y-3"
          >
            <pillar.icon className="h-6 w-6 text-gold" />
            <h2 className="font-serif text-xl font-bold">{pillar.title}</h2>
            <p className="text-sm text-muted leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      {/* Team Grid */}
      <div className="space-y-8">
        <h2 className="font-serif text-3xl font-bold">Leadership &amp; Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.about.team.map((member) => (
            <div
              key={member.name}
              className="rounded-xl border border-border-subtle bg-surface overflow-hidden"
            >
              <div className="relative h-56 bg-lavender border-b border-border-subtle overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-1.5">
                <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-accessible">
                  {member.role}
                </p>
                <p className="text-sm text-muted pt-1">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Press / Awards & Partner Venues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-xl border border-border-subtle bg-surface p-7 space-y-4">
          <h2 className="font-serif text-2xl font-bold">Press &amp; Recognition</h2>
          <div className="space-y-2.5">
            {siteConfig.about.pressAndAwards.map((slot) => (
              <div
                key={slot}
                className="rounded-lg border border-dashed border-border-subtle bg-background px-4 py-3 text-xs font-mono text-muted"
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-7 space-y-4">
          <h2 className="font-serif text-2xl font-bold">Partner Venues</h2>
          <div className="space-y-2.5">
            {siteConfig.partnerVenues.map((venue) => (
              <div
                key={venue}
                className="rounded-lg border border-dashed border-border-subtle bg-background px-4 py-3 text-xs font-mono text-muted"
              >
                {venue}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-gold shrink-0 mt-1" />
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
