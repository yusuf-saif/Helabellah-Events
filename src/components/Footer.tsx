import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-foreground text-zinc-300 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-dark text-amber-400 border border-amber-500/40 font-serif text-lg font-bold">
              HE
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-white tracking-wide">
                HELABELLAH EVENTS
              </p>
              <p className="text-[11px] uppercase tracking-widest text-zinc-400">
                {siteConfig.brand.legalName}
              </p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Abuja&apos;s premier event architecture &amp; luxury management firm.
            Curating weddings, corporate summits, and milestone celebrations with
            flawless precision.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-serif text-base font-semibold text-white mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-zinc-400 hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-3 text-sm">
          <h3 className="font-serif text-base font-semibold text-white mb-4">
            Abuja Studio
          </h3>
          <p className="flex items-start gap-2.5 text-zinc-400">
            <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{siteConfig.brand.address}</span>
          </p>
          <p className="flex items-center gap-2.5 text-zinc-400">
            <Phone className="h-4 w-4 text-amber-400 shrink-0" />
            <a
              href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.brand.phone}
            </a>
          </p>
          <p className="flex items-center gap-2.5 text-zinc-400">
            <Mail className="h-4 w-4 text-amber-400 shrink-0" />
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.brand.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-zinc-800/80 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-zinc-500">
        © 2026 {siteConfig.brand.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
