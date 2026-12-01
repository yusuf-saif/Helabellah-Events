"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import { PortfolioItem } from "@/config/siteConfig";

interface PinnedGalleryProps {
  items: PortfolioItem[];
}

export function PinnedGallery({ items }: PinnedGalleryProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false });

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"]);

  return (
    <div
      ref={targetRef}
      onMouseMove={(e) =>
        setCursorPos({ x: e.clientX, y: e.clientY, active: true })
      }
      onMouseLeave={() => setCursorPos((p) => ({ ...p, active: false }))}
      className="relative lg:h-[220vh]"
    >
      {/* Custom "View" cursor on desktop */}
      {cursorPos.active && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x - 28}px, ${cursorPos.y - 28}px, 0)`,
          }}
          className="hidden lg:flex fixed top-0 left-0 z-50 h-14 w-14 items-center justify-center rounded-full bg-gold text-foreground text-[11px] font-semibold uppercase tracking-widest pointer-events-none transition-transform duration-75"
        >
          View
        </div>
      )}

      {/* Desktop: Pinned horizontal scroll */}
      <div className="hidden lg:flex sticky top-0 h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 pl-8 pr-24">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.slug}`}
              className="group w-[400px] shrink-0 rounded-[6px] border border-border-subtle bg-surface overflow-hidden hover:border-gold transition-colors"
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-[#e9e2d4] via-[#dfd5c3] to-[#d2c5ae] flex items-center justify-center p-6 text-center overflow-hidden">
                <span className="font-serif text-xl italic text-foreground/70 group-hover:scale-105 transition-transform duration-700">
                  {item.gallerySlots[0]}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <span className="eyebrow-label">{item.category}</span>
                <h3 className="font-serif text-2xl font-normal text-foreground">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-muted pt-2 border-t hairline-gold">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {item.location}
                  </span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Users className="h-3.5 w-3.5 text-gold" />
                    {item.guestCount}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Mobile: Vertical stack */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/portfolio/${item.slug}`}
            className="rounded-[6px] border border-border-subtle bg-surface overflow-hidden"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-[#e9e2d4] via-[#dfd5c3] to-[#d2c5ae] flex items-center justify-center p-6 text-center">
              <span className="font-serif text-lg italic text-foreground/70">
                {item.gallerySlots[0]}
              </span>
            </div>
            <div className="p-5 space-y-2">
              <span className="eyebrow-label">{item.category}</span>
              <h3 className="font-serif text-xl font-normal text-foreground">
                {item.title}
              </h3>
              <div className="flex items-center justify-between text-xs text-muted pt-2 border-t hairline-gold">
                <span>{item.location}</span>
                <span>{item.guestCount} Guests</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
