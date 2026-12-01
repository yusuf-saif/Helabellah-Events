"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Clock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
    <header className="sticky top-0 z-40">
      {/* Top Utility Bar */}
      <div className="bg-plum text-zinc-200 text-[11px] py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <span className="flex items-center gap-1.5 tracking-wide">
            <Clock className="h-3 w-3 text-gold" />
            {siteConfig.brand.officeHours}
          </span>
          <a
            href={`tel:${siteConfig.brand.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-1.5 font-medium hover:text-mauve-light transition-colors"
          >
            <Phone className="h-3 w-3 text-gold" />
            {siteConfig.brand.phone}
          </a>
        </div>
      </div>

      {/* Main White Nav */}
      <div
        className={`border-b border-border-subtle transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-xs"
            : "bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
          <Link href="/" className="leading-none group">
            <span className="block font-serif italic text-2xl sm:text-3xl font-normal text-plum">
              Helabellah
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.32em] text-foreground/70 mt-0.5">
              EVENTS · ABUJA
            </span>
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
                  className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${
                    active
                      ? "text-plum font-semibold underline decoration-mauve decoration-2 underline-offset-8"
                      : "text-foreground/75 hover:text-plum"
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
              className="h-12 rounded-full bg-plum px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-mauve hover:text-plum transition-colors cursor-pointer"
            >
              Plan Your Event
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="md:hidden rounded-full p-2 text-plum"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-plum text-white flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif italic text-2xl text-mauve-light">
                Helabellah
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-zinc-300 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-5">
              {siteConfig.navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl font-light uppercase tracking-[0.14em] text-white hover:text-mauve-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openConcierge();
              }}
              className="h-12 w-full rounded-full mauve-pill-gradient text-xs font-semibold uppercase tracking-[0.2em] text-plum"
            >
              Plan Your Event
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
