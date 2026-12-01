"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useConcierge } from "./ConciergeContext";

export function Navbar() {
  const pathname = usePathname();
  const { openConcierge } = useConcierge();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border-subtle shadow-xs"
          : "bg-background/85 backdrop-blur-sm border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-gold-light border border-gold/40 font-serif text-base font-bold tracking-tight">
            HE
          </div>
          <div className="leading-none">
            <span className="block font-serif text-lg font-bold tracking-wide text-foreground">
              Helabellah Events
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
              Abuja · FCT
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {siteConfig.navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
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

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => openConcierge()}
            className="rounded-lg bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-gold hover:text-foreground transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Plan Your Event
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden rounded-lg p-2 text-foreground hover:bg-surface-muted"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-surface px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-3">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-medium ${
                  pathname === link.href
                    ? "text-gold-accessible font-semibold"
                    : "text-foreground"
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
            className="w-full rounded-lg bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Plan Your Event
          </button>
        </div>
      )}
    </header>
  );
}
