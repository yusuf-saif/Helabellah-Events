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
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700 transition-all hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
