"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { submitLeadToWebhook, trackEvent } from "@/lib/analytics";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    eventType: "Wedding",
    guestCount: "200",
    targetDate: "",
    budgetRange: "₦5M – ₦15M",
    timeSlot: "Morning (10:00 AM – 12:00 PM)",
    notes: "",
    honeypot: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;
    setSubmitting(true);

    await submitLeadToWebhook({
      type: "contact_consultation",
      ...form,
    });

    trackEvent("consultation_booked", {
      event_type: form.eventType,
      budget_range: form.budgetRange,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-hover">
          Contact &amp; Consultation
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
          Begin Your Event Architecture
        </h1>
        <p className="text-base text-muted">
          Reach our Abuja planning desk directly or book a discovery consultation
          below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Details + Google Maps */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border-subtle bg-surface p-7 space-y-5">
            <h2 className="font-serif text-2xl font-bold">Abuja Studio</h2>
            <div className="space-y-4 text-sm text-muted">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold-hover shrink-0 mt-1" />
                <span>{siteConfig.brand.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold-hover shrink-0" />
                <a
                  href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.brand.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold-hover shrink-0" />
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.brand.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-gold-hover shrink-0" />
                <span>{siteConfig.brand.officeHours}</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-border-subtle h-72 bg-zinc-200">
            <iframe
              title="Helabellah Events Lugbe Abuja Location"
              src="https://www.google.com/maps?q=Mshel+Estate+Lugbe+Abuja+Nigeria&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right Column: Multi-field Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-surface p-7 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-serif text-3xl font-bold">
                Consultation Request Received
              </h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Thank you, {form.fullName}. Our Abuja desk will confirm your{" "}
                <strong>{form.timeSlot}</strong> slot via WhatsApp shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) =>
                  setForm({ ...form, honeypot: e.target.value })
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="whatsapp" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm({ ...form, whatsapp: e.target.value })
                    }
                    placeholder="+234 800 000 0000"
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="eventType" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    value={form.eventType}
                    onChange={(e) =>
                      setForm({ ...form, eventType: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  >
                    <option>Wedding</option>
                    <option>Corporate Event</option>
                    <option>Social Celebration</option>
                    <option>Event Production / Day-Of</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="guestCount" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Est. Guests
                  </label>
                  <input
                    id="guestCount"
                    type="number"
                    min={20}
                    value={form.guestCount}
                    onChange={(e) =>
                      setForm({ ...form, guestCount: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm font-mono tabular-nums focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="targetDate" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Target Date
                  </label>
                  <input
                    id="targetDate"
                    type="date"
                    value={form.targetDate}
                    onChange={(e) =>
                      setForm({ ...form, targetDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="budgetRange" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Budget Range
                  </label>
                  <select
                    id="budgetRange"
                    value={form.budgetRange}
                    onChange={(e) =>
                      setForm({ ...form, budgetRange: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  >
                    <option>₦1M – ₦5M</option>
                    <option>₦5M – ₦15M</option>
                    <option>₦15M – ₦35M</option>
                    <option>₦35M+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="timeSlot" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Preferred Consultation Slot
                </label>
                <select
                  id="timeSlot"
                  value={form.timeSlot}
                  onChange={(e) =>
                    setForm({ ...form, timeSlot: e.target.value })
                  }
                  className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                >
                  <option>Morning (10:00 AM – 12:00 PM)</option>
                  <option>Afternoon (1:00 PM – 3:30 PM)</option>
                  <option>Late Afternoon (4:00 PM – 5:30 PM)</option>
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Event Notes &amp; Vision
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about your venue preferences, cultural traditions, or production needs..."
                  className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full gold-gradient px-7 py-3.5 text-sm font-semibold text-foreground shadow-md hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending Inquiry..." : "Request Consultation"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
