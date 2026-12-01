import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-plum text-zinc-200 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-4">
          <div className="leading-none">
            <span className="block font-serif italic text-3xl text-white">
              Helabellah
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.32em] text-mauve-light mt-1">
              EVENTS · ABUJA
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-xs">
            Abuja&apos;s premier event architecture &amp; luxury management firm.
            Weddings, diplomatic summits, and milestone celebrations.
          </p>
          <div className="flex items-center gap-4 pt-2 text-xs font-medium text-mauve-light">
            <a
              href={siteConfig.brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.brand.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              TikTok
            </a>
            <a
              href={siteConfig.brand.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve-light mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve-light mb-4">
            Abuja Studio
          </h3>
          <p className="flex items-start gap-2.5 text-zinc-300">
            <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
            <span>{siteConfig.brand.address}</span>
          </p>
          <p className="text-xs text-zinc-400">{siteConfig.brand.officeHours}</p>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve-light mb-4">
            Get In Touch
          </h3>
          <p className="flex items-center gap-2.5 text-zinc-300">
            <Phone className="h-4 w-4 text-gold shrink-0" />
            <a
              href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.brand.phone}
            </a>
          </p>
          <p className="flex items-center gap-2.5 text-zinc-300">
            <Mail className="h-4 w-4 text-gold shrink-0" />
            <span>{siteConfig.brand.email}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <p>© 2026 {siteConfig.brand.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
