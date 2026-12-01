import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-foreground text-zinc-300 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-dark text-gold-light border border-gold/40 font-serif text-lg font-bold">
              HE
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-white tracking-wide">
                {siteConfig.brand.name}
              </p>
              <p className="text-[11px] uppercase tracking-widest text-zinc-400">
                Abuja · Nigeria
              </p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Abuja&apos;s premier event architecture &amp; luxury management firm.
            Curating weddings, diplomatic summits, and milestone celebrations
            with architectural precision.
          </p>
          <div className="flex items-center gap-4 pt-2 text-xs font-medium text-zinc-400">
            <a
              href={siteConfig.brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-gold-light transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.brand.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-gold-light transition-colors"
            >
              Facebook
            </a>
            <a
              href={siteConfig.brand.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="hover:text-gold-light transition-colors"
            >
              TikTok
            </a>
            <a
              href={siteConfig.brand.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-gold-light transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-serif text-base font-semibold text-white mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-zinc-400 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <h3 className="font-serif text-base font-semibold text-white mb-4">
            Abuja Studio
          </h3>
          <p className="flex items-start gap-2.5 text-zinc-400">
            <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
            <span>{siteConfig.brand.address}</span>
          </p>
          <p className="flex items-center gap-2.5 text-zinc-400">
            <Phone className="h-4 w-4 text-gold-light shrink-0" />
            <a
              href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.brand.phone}
            </a>
          </p>
          <p className="flex items-center gap-2.5 text-zinc-400">
            <Mail className="h-4 w-4 text-gold-light shrink-0" />
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.brand.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-zinc-800/80 py-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © 2026 {siteConfig.brand.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-zinc-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
