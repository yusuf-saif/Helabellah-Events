"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { useConcierge } from "./ConciergeContext";

export function Navbar() {
  const pathname = usePathname();
  const { openConcierge } = useConcierge();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparentHero = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        transparentHero
          ? "bg-transparent border-b border-white/10 text-white"
          : "bg-background/90 backdrop-blur-md border-b border-border-subtle text-foreground"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-[4px] border font-serif text-base font-normal tracking-tight transition-colors ${
              transparentHero
                ? "bg-white/10 text-gold-light border-gold/40"
                : "bg-foreground text-gold-light border-gold/40"
            }`}
          >
            HE
          </div>
          <div className="leading-none">
            <span
              className={`block font-serif text-lg font-medium tracking-wide ${
                transparentHero ? "text-white" : "text-foreground"
              }`}
            >
              Helabellah Events
            </span>
            <span
              className={`block text-[10px] font-medium uppercase tracking-[0.26em] ${
                transparentHero ? "text-zinc-300" : "text-muted"
              }`}
            >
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
                className={`editorial-link text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                  active
                    ? transparentHero
                      ? "text-gold-light"
                      : "text-foreground"
                    : transparentHero
                      ? "text-zinc-200 hover:text-white"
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
            className={`rounded-[4px] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              transparentHero
                ? "bg-gold text-foreground hover:bg-gold-light"
                : "bg-foreground text-gold-light hover:bg-gold hover:text-foreground"
            }`}
          >
            Plan Your Event
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="md:hidden rounded-[4px] p-2"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Full-screen Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-foreground text-white flex flex-col justify-between p-6 noise-overlay"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-gold-light">
                Helabellah Events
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
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * idx,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-4xl font-light tracking-tight text-white hover:text-gold-light transition-colors"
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
              className="w-full rounded-[4px] bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground"
            >
              Plan Your Event
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
