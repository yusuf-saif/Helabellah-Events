"use client";

import React, { useState } from "react";
import { MapPin, Users } from "lucide-react";
import {
  siteConfig,
  EventCategory,
  PortfolioItem,
} from "@/config/siteConfig";
import { PortfolioLightbox } from "@/components/PortfolioLightbox";

const CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Weddings",
  "Corporate",
  "Social",
  "Production",
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | EventCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? siteConfig.portfolio
      : siteConfig.portfolio.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
            Portfolio &amp; Case Studies
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
            Crafted Across Abuja &amp; Beyond
          </h1>
          <p className="text-base text-muted">
            Select any event below to inspect the client brief, guest scale, and
            key production deliverables.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedProject(item)}
            className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-border-subtle"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(20,20,22,0.88) 10%, rgba(20,20,22,0.15) 70%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-2">
              <span className="inline-block rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                {item.category}
              </span>
              <h2 className="font-serif text-xl font-bold">{item.title}</h2>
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
            </div>
          </article>
        ))}
      </div>

      <PortfolioLightbox
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
