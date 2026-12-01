"use client";

import React from "react";

interface MarqueeProps {
  items?: string[];
}

const DEFAULT_ITEMS = [
  "Full-Service Wedding Architecture",
  "Diplomatic & Government Protocol",
  "3D Stage & Spatial Design",
  "Bespoke Floral Direction",
  "Executive Summits & AGMs",
  "Day-Of Command",
];

export function Marquee({ items = DEFAULT_ITEMS }: MarqueeProps) {
  return (
    <div className="border-y hairline-gold bg-foreground text-gold-light py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] font-medium">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-gold/60">—</span>
          </span>
        ))}
      </div>
    </div>
  );
}
