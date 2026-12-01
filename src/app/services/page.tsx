"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { formatNGN } from "@/lib/analytics";
import { useConcierge } from "@/components/ConciergeContext";

export default function ServicesPage() {
  const { openConcierge } = useConcierge();
  const [showComparisonMobile, setShowComparisonMobile] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
          Services &amp; Packages
        </p>
        <h1
          className="font-serif font-bold tracking-tight"
          style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
        >
          Tailored Production Tiers
        </h1>
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          Whether you need authoritative day-of command or end-to-end white-glove
          architecture, our packages are structured for transparency and
          zero-friction execution.
        </p>
        <p className="text-xs font-mono text-gold-accessible">
          Note: Prices scale with guest count and venue.
        </p>
      </div>

      {/* Tier Comparison Cards — aligned heights & aligned buttons */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {siteConfig.serviceTiers.map((tier) => (
          <div
            key={tier.id}
            className={`rounded-xl p-8 flex flex-col justify-between border ${
              tier.featured
                ? "bg-foreground text-white border-gold shadow-xl"
                : "bg-surface text-foreground border-border-subtle"
            }`}
          >
            <div className="space-y-5">
              <div className="min-h-7">
                {tier.featured && (
                  <span className="inline-block rounded-md bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground">
                    Most Popular
                  </span>
                )}
              </div>
              <h2 className="font-serif text-2xl font-bold">{tier.name}</h2>
              <p
                className={`text-sm leading-relaxed min-h-12 ${
                  tier.featured ? "text-zinc-300" : "text-muted"
                }`}
              >
                {tier.tagline}
              </p>
              <div className="pt-3 border-t border-current/15">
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
              className={`mt-8 w-full rounded-lg px-6 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                tier.featured
                  ? "bg-gold text-foreground hover:bg-gold-light"
                  : "bg-foreground text-white hover:bg-gold hover:text-foreground"
              }`}
            >
              Estimate This Tier
            </button>
          </div>
        ))}
      </div>

      {/* Add-On Capabilities + Custom Quote Path */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-bold">
              Add-On Capabilities
            </h2>
            <p className="text-sm text-muted">
              Modular specialist services layered onto any planning tier.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-foreground hover:text-white transition-colors"
          >
            Request a Custom Quote (Corporate / Diplomatic / Gov)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.addOnCapabilities.map((addon) => (
            <div
              key={addon.title}
              className="rounded-xl border border-border-subtle bg-surface p-6 space-y-2"
            >
              <h3 className="font-serif text-lg font-bold">{addon.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {addon.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table (Collapsible on Mobile) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-3xl font-bold">Tier Comparison</h2>
          <button
            type="button"
            onClick={() => setShowComparisonMobile((s) => !s)}
            className="md:hidden rounded-lg border border-border-subtle px-3.5 py-2 text-xs font-semibold"
          >
            {showComparisonMobile ? "Hide Table" : "Show Table"}
          </button>
        </div>
        <div
          className={`${
            showComparisonMobile ? "block" : "hidden"
          } md:block overflow-x-auto rounded-xl border border-border-subtle bg-surface`}
        >
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-subtle bg-background text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="p-4 font-semibold">Deliverable</th>
                <th className="p-4 font-semibold">Day-Of</th>
                <th className="p-4 font-semibold">Partial</th>
                <th className="p-4 font-semibold text-gold-accessible">
                  Full-Service
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {siteConfig.serviceComparison.map((row) => (
                <tr key={row.feature}>
                  <td className="p-4 font-medium">{row.feature}</td>
                  <td className="p-4 text-muted">{row.coordination}</td>
                  <td className="p-4 text-muted">{row.partial}</td>
                  <td className="p-4 font-semibold">{row.full}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl space-y-6">
        <h2 className="font-serif text-3xl font-bold">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface">
          {siteConfig.serviceFaqs.map((faq, idx) => {
            const open = openFaqIndex === idx;
            return (
              <div key={faq.q} className="p-5">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaqIndex(open ? null : idx)}
                  className="flex w-full items-center justify-between text-left font-serif text-lg font-semibold cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-gold transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open && (
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
