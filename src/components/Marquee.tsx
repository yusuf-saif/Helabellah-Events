"use client";

import React from "react";
import { siteConfig } from "@/config/siteConfig";

export function Marquee() {
  return (
    <div className="border-y border-border-subtle bg-lavender py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8 text-[11px] uppercase tracking-[0.26em] font-medium text-plum">
        {[...siteConfig.tickerItems, ...siteConfig.tickerItems].map(
          (item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-mauve">✦</span>
            </span>
          )
        )}
      </div>
    </div>
  );
}
