"use client";

import React from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { formatNGN } from "@/lib/analytics";
import { useConcierge } from "@/components/ConciergeContext";

export default function ServicesPage() {
  const { openConcierge } = useConcierge();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
          Services &amp; Packages
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
          Tailored Production Tiers
        </h1>
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          Whether you need authoritative day-of command or end-to-end white-glove
          architecture, our packages are structured for transparency and zero-friction
          execution.
        </p>
      </div>

      {/* Tier Comparison Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {siteConfig.serviceTiers.map((tier) => (
          <div
            key={tier.id}
            className={`rounded-2xl p-8 flex flex-col justify-between border ${
              tier.featured
                ? "bg-foreground text-white border-amber-500/60 shadow-xl"
                : "bg-surface text-foreground border-border-subtle"
            }`}
          >
            <div className="space-y-5">
              {tier.featured && (
                <span className="inline-block rounded-full gold-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground">
                  Most Popular
                </span>
              )}
              <h2 className="font-serif text-2xl font-bold">{tier.name}</h2>
              <p
                className={`text-sm leading-relaxed ${
                  tier.featured ? "text-zinc-300" : "text-muted"
                }`}
              >
                {tier.tagline}
              </p>
              <div className="pt-2 border-t border-current/10">
                <p className="text-xs uppercase tracking-wider opacity-70">
                  Starting From
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums mt-1">
                  {formatNGN(tier.priceFromNGN)}
                </p>
              </div>
              <ul className="space-y-3 pt-2">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openConcierge()}
              className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity cursor-pointer ${
                tier.featured
                  ? "gold-gradient text-foreground hover:opacity-95"
                  : "bg-foreground text-white hover:opacity-90"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Estimate This Tier
            </button>
          </div>
        ))}
      </div>

      {/* Add-On Capabilities */}
      <div className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-3xl font-bold">
            Add-On Capabilities
          </h2>
          <p className="text-sm text-muted">
            Modular specialist services that can be layered onto any planning tier.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.addOnCapabilities.map((addon) => (
            <div
              key={addon.title}
              className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-2"
            >
              <h3 className="font-serif text-lg font-bold">{addon.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {addon.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
