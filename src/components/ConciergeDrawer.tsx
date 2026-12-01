"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Send,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";
import { useConcierge, EstimatorEventType } from "./ConciergeContext";
import { siteConfig } from "@/config/siteConfig";
import {
  formatNGN,
  formatUSD,
  submitLeadToWebhook,
  trackEvent,
} from "@/lib/analytics";

const EVENT_TYPES: EstimatorEventType[] = [
  "Wedding",
  "Corporate Event",
  "Birthday / Private Party",
  "Day-Of Coordination",
];

const LOCATIONS = ["Abuja FCT", "Lagos", "Other / Destination"] as const;
const TIERS = [
  "Coordination Only",
  "Partial Planning",
  "Full Luxury Production",
] as const;

export function ConciergeDrawer() {
  const { isOpen, preselectedEventType, closeConcierge } = useConcierge();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [eventType, setEventType] =
    useState<EstimatorEventType>(preselectedEventType);
  const [guestCount, setGuestCount] = useState<number>(250);
  const [location, setLocation] = useState<string>("Abuja FCT");
  const [tier, setTier] = useState<string>("Full Luxury Production");

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEventType(preselectedEventType);
  }, [preselectedEventType]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const estimate = useMemo(() => {
    const cfg = siteConfig.estimatorConfig;
    const base = cfg.baseCostNGN[eventType] ?? 2500000;
    const perGuest = cfg.perGuestCostNGN[eventType] ?? 30000;
    const locMult = cfg.locationMultiplier[location] ?? 1.0;
    const tierMult = cfg.tierMultiplier[tier] ?? 1.0;

    const midpointNGN = Math.round(
      (base + guestCount * perGuest) * locMult * tierMult
    );
    const lowNGN = Math.round(midpointNGN * 0.85);
    const highNGN = Math.round(midpointNGN * 1.18);

    const lowUSD = Math.round(lowNGN / cfg.ngnPerUsd);
    const highUSD = Math.round(highNGN / cfg.ngnPerUsd);

    const timeline =
      eventType === "Day-Of Coordination"
        ? "4–6 Weeks Prep & Handover"
        : guestCount >= 400
          ? "6–9 Months Full Architecture"
          : "3–6 Months Curated Planning";

    const vendors =
      eventType === "Corporate Event"
        ? [
            "Venue & Protocol Security",
            "LED Stage & AV Engineering",
            "Executive Catering",
            "Delegate Accreditation",
          ]
        : [
            "Luxury Venue & Tenting",
            "Bespoke Floral & Decor",
            "Fine Catering & Mixology",
            "Sound, Lighting & Media",
          ];

    return { lowNGN, highNGN, lowUSD, highUSD, timeline, vendors };
  }, [eventType, guestCount, location, tier]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeConcierge();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setSubmitting(true);

    await submitLeadToWebhook({
      type: "ai_concierge_estimate",
      name,
      whatsapp,
      email,
      eventType,
      guestCount,
      location,
      tier,
      estimatedRangeNGN: `${formatNGN(estimate.lowNGN)} – ${formatNGN(estimate.highNGN)}`,
    });

    trackEvent("estimator_completed", {
      event_type: eventType,
      guest_count: guestCount,
      location,
      tier,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  const whatsappBriefUrl = useMemo(() => {
    const text = `Hello Helabellah Events! I just generated an Event Brief via the AI Concierge:
• Name: ${name || "Prospective Client"}
• Event: ${eventType}
• Guests: ${guestCount}${guestCount >= 1000 ? "+" : ""}
• Location: ${location}
• Tier: ${tier}
• Est. Budget: ${formatNGN(estimate.lowNGN)} – ${formatNGN(estimate.highNGN)} (${formatUSD(estimate.lowUSD)} – ${formatUSD(estimate.highUSD)})`;
    return `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [name, eventType, guestCount, location, tier, estimate]);

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    closeConcierge();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={closeConcierge}
      onClick={handleBackdropClick}
      aria-labelledby="concierge-title"
      className="fixed inset-0 m-0 ml-auto h-dvh max-h-dvh w-full max-w-xl bg-surface text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs open:flex open:flex-col p-0 border-l border-border-subtle"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 bg-plum text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full mauve-pill-gradient text-plum">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 id="concierge-title" className="text-base uppercase tracking-[0.14em] font-light">
              Helabellah <span className="font-semibold text-mauve-light">Estimator</span>
            </h2>
            <p className="text-[11px] text-zinc-300">
              Indicative Budget &amp; Planning Brief
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close Event Concierge"
          className="rounded-full p-2 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Step Indicator */}
      <div className="grid grid-cols-3 border-b border-border-subtle bg-lavender px-6 py-3 text-[11px] uppercase tracking-[0.15em] font-medium">
        {[
          { n: 1, label: "1. Parameters" },
          { n: 2, label: "2. Estimate" },
          { n: 3, label: "3. Save & Send" },
        ].map((item) => (
          <div
            key={item.n}
            className={`flex items-center gap-1.5 ${
              step >= item.n ? "text-plum font-semibold" : "text-foreground/50"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                step >= item.n ? "bg-mauve" : "bg-zinc-300"
              }`}
            />
            {item.label}
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-6">
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 rounded-xl border border-amber-500/30 bg-amber-50/50 p-3.5">
              <img
                src="/images/concierge-mascot.jpg"
                alt="Helabellah AI Event Concierge"
                className="h-14 w-14 rounded-full object-cover border-2 border-gold shadow-sm shrink-0"
              />
              <p className="text-xs text-foreground leading-relaxed">
                <strong>Hi! I&apos;m your Helabellah Concierge.</strong> Tell me
                about your event below for an instant Abuja-calibrated budget
                &amp; vendor brief.
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
                Event Type
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {EVENT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEventType(type)}
                    className={`rounded-lg border px-3.5 py-3 text-left text-sm font-medium transition-all ${
                      eventType === type
                        ? "border-gold bg-amber-50/70 text-foreground ring-1 ring-gold"
                        : "border-border-subtle bg-surface hover:border-zinc-400"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="guest-slider"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Estimated Guest Count
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  {guestCount}
                  {guestCount >= 1000 ? "+" : ""} Guests
                </span>
              </div>
              <input
                id="guest-slider"
                type="range"
                min={50}
                max={1000}
                step={25}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-muted mt-1 font-mono tabular-nums">
                <span>50</span>
                <span>250</span>
                <span>500</span>
                <span>750</span>
                <span>1,000+</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
                Target Location
              </label>
              <div className="grid grid-cols-3 gap-2">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocation(loc)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-all ${
                      location === loc
                        ? "border-gold bg-amber-50/70 text-foreground ring-1 ring-gold"
                        : "border-border-subtle bg-surface hover:border-zinc-400"
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
                Desired Service Tier
              </label>
              <div className="space-y-2">
                {TIERS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all flex items-center justify-between ${
                      tier === t
                        ? "border-gold bg-amber-50/70 text-foreground ring-1 ring-gold"
                        : "border-border-subtle bg-surface hover:border-zinc-400"
                    }`}
                  >
                    <span>{t}</span>
                    {tier === t && <CheckCircle2 className="h-4 w-4 text-gold" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="rounded-[22px] bg-plum p-6 text-white border border-mauve/40">
              <p className="text-[11px] uppercase tracking-[0.25em] text-mauve-light font-medium mb-1">
                Indicative Production Range
              </p>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                {formatNGN(estimate.lowNGN)} – {formatNGN(estimate.highNGN)}
              </p>
              <p className="font-mono text-sm text-zinc-400 tabular-nums mt-1">
                Approx. {formatUSD(estimate.lowUSD)} – {formatUSD(estimate.highUSD)} USD
              </p>
              <p className="text-[11px] text-zinc-400 italic mt-2">
                Indicative estimate only; final quote after your discovery call.
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-xs text-zinc-300">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-amber-400" />
                  <span>{guestCount} Guests</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  <span>{location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-400" />
                  <span>{estimate.timeline.split(" ")[0]}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-background p-5 space-y-3">
              <h3 className="font-serif text-lg font-semibold">
                Recommended Planning Timeline
              </h3>
              <p className="text-sm text-muted">
                For a <strong>{eventType}</strong> in <strong>{location}</strong> under{" "}
                <strong>{tier}</strong>, we recommend:
              </p>
              <p className="inline-block rounded-md bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                {estimate.timeline}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-background p-5 space-y-3">
              <h3 className="font-serif text-lg font-semibold">
                Core Vendor Architecture
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {estimate.vendors.map((v) => (
                  <li
                    key={v}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {step === 3 && !submitted && (
          <form id="concierge-lead-form" onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-muted">
              Enter your details to lock in this estimate and send your custom brief
              directly to our Abuja planning desk.
            </p>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <div>
              <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                Full Name *
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amina Mohammed"
                className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
            <div>
              <label htmlFor="c-whatsapp" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                WhatsApp Number *
              </label>
              <input
                id="c-whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                Email Address *
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
          </form>
        )}

        {step === 3 && submitted && (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold">
              Your Event Brief is Ready
            </h3>
            <p className="text-sm text-muted max-w-sm mx-auto">
              Thank you, {name}. Our lead producer will reach out shortly. You can also
              send this brief straight to our WhatsApp desk now.
            </p>
            <a
              href={whatsappBriefUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_clicked", { source: "concierge_handoff" })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full gold-gradient px-6 py-3 text-sm font-semibold text-foreground shadow-md hover:opacity-95 transition-opacity"
            >
              <Send className="h-4 w-4" />
              Send Brief via WhatsApp
            </a>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="border-t border-border-subtle bg-background px-6 py-4 flex items-center justify-between">
        {step > 1 && !submitted ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        ) : (
          <span />
        )}

        {step === 1 && (
          <button
            type="button"
            onClick={() => setStep(2)}
            className="h-12 inline-flex items-center gap-2 rounded-full mauve-pill-gradient px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:opacity-95 transition-opacity cursor-pointer"
          >
            Generate Estimate
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {step === 2 && (
          <button
            type="button"
            onClick={() => setStep(3)}
            className="h-12 inline-flex items-center gap-2 rounded-full mauve-pill-gradient px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:opacity-95 transition-opacity cursor-pointer"
          >
            Save &amp; Send Brief
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {step === 3 && !submitted && (
          <button
            type="submit"
            form="concierge-lead-form"
            disabled={submitting}
            className="h-12 inline-flex items-center gap-2 rounded-full mauve-pill-gradient px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer"
          >
            {submitting ? "Submitting..." : "Lock In Estimate"}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {submitted && (
          <button
            type="button"
            onClick={resetAndClose}
            className="text-sm font-medium text-muted hover:text-foreground"
          >
            Done
          </button>
        )}
      </div>
    </dialog>
  );
}
