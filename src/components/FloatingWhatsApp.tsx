"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  const url = `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.brand.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Helabellah Events on WhatsApp"
      onClick={() => trackEvent("whatsapp_clicked", { source: "floating_fab" })}
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-plum border border-mauve/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-lg hover:bg-mauve hover:text-plum transition-colors"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
