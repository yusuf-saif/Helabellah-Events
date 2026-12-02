"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { siteConfig, EventCategory } from "@/config/siteConfig";

const CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Weddings",
  "Corporate",
  "Social",
  "Production",
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | EventCategory>(
    "All"
  );

  const filtered =
    activeCategory === "All"
      ? siteConfig.portfolio
      : siteConfig.portfolio.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
            Portfolio &amp; Case Studies
          </p>
          <h1
            className="font-serif font-bold tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
          >
            Crafted Across Abuja &amp; Beyond
          </h1>
          <p className="text-base text-muted">
            Select any event below to open its full case study—brief, venue,
            services delivered, and gallery.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === cat
                  ? "bg-foreground text-white"
                  : "border border-border-subtle bg-surface text-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/portfolio/${item.slug}`}
            className="group rounded-xl border border-border-subtle bg-surface overflow-hidden hover:border-gold transition-colors flex flex-col"
          >
            <div className="relative h-64 bg-surface-muted border-b border-border-subtle overflow-hidden">
              <Image
                src={item.gallerySlots[0]}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-accessible">
                  {item.category}
                </span>
                <h2 className="font-serif text-2xl font-bold text-foreground group-hover:text-gold-accessible transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-muted line-clamp-2">{item.brief}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-muted pt-4 border-t hairline-gold">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {item.location}
                </span>
                <span className="flex items-center gap-1.5 font-mono tabular-nums">
                  <Users className="h-3.5 w-3.5 text-gold" />
                  {item.guestCount}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                  Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
