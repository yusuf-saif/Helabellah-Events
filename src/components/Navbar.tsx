"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useConcierge } from "./ConciergeContext";

export function Navbar() {
  const pathname = usePathname();
  const { openConcierge } = useConcierge();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand Monogram + Wordmark */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-amber-400 border border-amber-500/40 font-serif text-lg font-bold tracking-tighter group-hover:border-amber-400 transition-colors">
            HE
          </div>
          <div className="leading-none">
            <span className="block font-serif text-lg font-bold tracking-wide text-foreground">
              HELABELLAH
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-muted">
              EVENTS · ABUJA
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-foreground underline decoration-gold decoration-2 underline-offset-8"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => openConcierge()}
            className="inline-flex items-center gap-2 rounded-full gold-gradient px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Plan Your Event
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden rounded-lg p-2 text-foreground hover:bg-zinc-200/60"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-surface px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-3">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-medium ${
                  pathname === link.href ? "text-gold-hover font-semibold" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openConcierge();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full gold-gradient px-5 py-3 text-sm font-semibold text-foreground"
          >
            <Sparkles className="h-4 w-4" />
            Plan Your Event
          </button>
        </div>
      )}
    </header>
  );
}
