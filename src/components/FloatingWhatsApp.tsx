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
      className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-lg bg-foreground/95 border border-gold/40 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-gold hover:text-foreground transition-colors"
    >
      <MessageCircle className="h-4 w-4 text-gold-light" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
