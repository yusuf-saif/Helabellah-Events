"use client";

import React, { useEffect, useRef } from "react";
import { X, MapPin, Users, Calendar, CheckCircle2 } from "lucide-react";
import { PortfolioItem } from "@/config/siteConfig";
import { useConcierge } from "./ConciergeContext";

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioLightbox({ item, onClose }: PortfolioLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { openConcierge } = useConcierge();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="lightbox-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-3xl rounded-2xl bg-surface text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-xs p-0 overflow-hidden"
    >
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(20,20,22,0.85), rgba(20,20,22,0.2))",
          }}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 rounded-full bg-black/50 p-2 text-white hover:bg-black/80 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="absolute bottom-5 left-6 right-6 text-white">
          <span className="inline-block rounded-full bg-amber-500/20 border border-amber-400/50 px-3 py-0.5 text-xs font-semibold text-amber-300 mb-2">
            {item.category}
          </span>
          <h2 id="lightbox-title" className="font-serif text-2xl sm:text-3xl font-bold">
            {item.title}
          </h2>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[calc(90dvh-20rem)]">
        <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-muted border-b border-border-subtle pb-4">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-gold" />
            {item.location}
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

        <div>
          <h3 className="font-serif text-lg font-semibold mb-2">
            Event Overview &amp; Client Brief
          </h3>
          <p className="text-sm text-muted leading-relaxed">{item.brief}</p>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold mb-3">
            Key Deliverables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {item.deliverables.map((d) => (
              <div
                key={d}
                className="flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-3 py-2 text-xs font-medium"
              >
                <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              openConcierge(
                item.category === "Weddings"
                  ? "Wedding"
                  : item.category === "Corporate"
                    ? "Corporate Event"
                    : item.category === "Social"
                      ? "Birthday / Private Party"
                      : "Day-Of Coordination"
              );
            }}
            className="rounded-full gold-gradient px-6 py-2.5 text-sm font-semibold text-foreground shadow-sm hover:opacity-95"
          >
            Plan a Similar Event
          </button>
        </div>
      </div>
    </dialog>
  );
}
