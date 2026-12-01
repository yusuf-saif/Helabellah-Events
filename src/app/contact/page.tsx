"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { trackEvent } from "@/lib/analytics";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    eventType: "",
    guestCount: "",
    targetDate: "",
    budgetRange: "",
    notes: "",
    botField: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappDefaultMessage
  )}`;

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Mshel+Estate+Lugbe+Abuja+Nigeria";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.botField) return;
    if (!form.fullName.trim() || !form.email.trim() || !form.whatsapp.trim()) {
      setError("Please complete your name, email, and WhatsApp number.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        fullName: form.fullName,
        email: form.email,
        whatsapp: form.whatsapp,
        eventType: form.eventType,
        guestCount: form.guestCount,
        targetDate: form.targetDate,
        budgetRange: form.budgetRange,
        notes: form.notes,
      });

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      trackEvent("consultation_booked", {
        event_type: form.eventType || "Unspecified",
        budget_range: form.budgetRange || "Unspecified",
      });
      setSubmitted(true);
    } catch {
      setError("Unable to send right now. Please message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-accessible">
          Contact &amp; Consultation
        </p>
        <h1
          className="font-serif font-bold tracking-tight"
          style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
        >
          Begin Your Event Architecture
        </h1>
        <p className="text-base text-muted">
          Reach our Abuja planning desk directly or submit your inquiry below.{" "}
          <strong className="text-foreground">
            {siteConfig.brand.responsePromise}.
          </strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Studio Details + WhatsApp + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-border-subtle bg-surface p-7 space-y-5">
            <h2 className="font-serif text-2xl font-bold">Abuja Studio</h2>
            <div className="space-y-4 text-sm text-muted">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                <span>{siteConfig.brand.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.brand.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.brand.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-gold shrink-0" />
                <span>{siteConfig.brand.officeHours}</span>
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_clicked", { source: "contact_page" })
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-white hover:bg-gold hover:text-foreground transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Directly on WhatsApp
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-border-subtle bg-surface">
            <div className="h-64 w-full bg-surface-muted">
              <iframe
                title="Helabellah Events Lugbe Abuja Location"
                src="https://www.google.com/maps?q=Mshel+Estate+Lugbe+Abuja+Nigeria&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-4 flex items-center justify-between border-t border-border-subtle">
              <span className="text-xs text-muted">Lugbe, Abuja FCT</span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-gold-accessible"
              >
                Open in Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Netlify Form */}
        <div className="lg:col-span-7 rounded-xl border border-border-subtle bg-surface p-7 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-muted text-gold">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-serif text-3xl font-bold">
                Inquiry Received
              </h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Thank you, {form.fullName}. Our Abuja desk will respond within
                24 hours via email or WhatsApp.
              </p>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out:
                  <input
                    name="bot-field"
                    value={form.botField}
                    onChange={(e) =>
                      setForm({ ...form, botField: e.target.value })
                    }
                  />
                </label>
              </p>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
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
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    placeholder="+234 800 000 0000"
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm({ ...form, whatsapp: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="eventType"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={form.eventType}
                    onChange={(e) =>
                      setForm({ ...form, eventType: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate / Diplomatic">
                      Corporate / Diplomatic
                    </option>
                    <option value="Social Celebration">
                      Social Celebration
                    </option>
                    <option value="Event Production / Day-Of">
                      Event Production / Day-Of
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="guestCount"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Est. Guests
                  </label>
                  <input
                    id="guestCount"
                    name="guestCount"
                    type="number"
                    min={20}
                    placeholder="e.g. 250"
                    value={form.guestCount}
                    onChange={(e) =>
                      setForm({ ...form, guestCount: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm font-mono tabular-nums focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="targetDate"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Target Date
                  </label>
                  <input
                    id="targetDate"
                    name="targetDate"
                    type="date"
                    value={form.targetDate}
                    onChange={(e) =>
                      setForm({ ...form, targetDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    value={form.budgetRange}
                    onChange={(e) =>
                      setForm({ ...form, budgetRange: e.target.value })
                    }
                    className="w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  >
                    <option value="">Select budget</option>
                    <option value="Under ₦1M">Under ₦1M</option>
                    <option value="₦1M – ₦5M">₦1M – ₦5M</option>
                    <option value="₦5M – ₦15M">₦5M – ₦15M</option>
                    <option value="₦15M – ₦30M">₦15M – ₦30M</option>
                    <option value="₦30M+">₦30M+</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Event Notes &amp; Vision
                </label>
                <textarea
                  id="notes"
                  name="notes"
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
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-gold hover:text-foreground transition-colors disabled:opacity-60 cursor-pointer"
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
