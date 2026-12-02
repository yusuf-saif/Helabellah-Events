import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Users, Calendar, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function generateStaticParams() {
  return siteConfig.portfolio.map((item) => ({ slug: item.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = siteConfig.portfolio.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <div className="space-y-4">
        <span className="inline-block rounded-md bg-surface-muted px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-accessible">
          {item.category}
        </span>
        <h1
          className="font-serif font-bold tracking-tight"
          style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
        >
          {item.title}
        </h1>
        <div className="flex flex-wrap gap-6 text-sm text-muted pt-2 border-b hairline-gold pb-6">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-gold" />
            {item.venue} · {item.location}
          </span>
          <span className="flex items-center gap-1.5 font-mono tabular-nums">
            <Users className="h-4 w-4 text-gold" />
            {item.guestCount} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-gold" />
            {item.date}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold">Client Brief</h2>
        <p className="text-base text-muted leading-relaxed">{item.brief}</p>
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold">Services Delivered</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {item.deliverables.map((d) => (
            <div
              key={d}
              className="flex items-center gap-2.5 rounded-xl border border-border-subtle bg-surface p-4 text-sm font-medium"
            >
              <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
              <span>{d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold">Event Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {item.gallerySlots.map((slot, idx) => (
            <div
              key={slot}
              className="relative h-56 rounded-xl border border-border-subtle bg-surface-muted overflow-hidden"
            >
              <Image
                src={slot}
                alt={`${item.title} gallery ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-8 space-y-3">
        <p className="font-serif text-xl italic text-foreground">
          &ldquo;{item.testimonial.quote}&rdquo;
        </p>
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-accessible">
          — {item.testimonial.author}
        </p>
      </div>
    </div>
  );
}
