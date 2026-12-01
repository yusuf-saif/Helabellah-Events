"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxImageProps {
  placeholderLabel: string;
  aspect?: "3/4" | "16/9" | "4/5" | "square";
  hairlineFrame?: boolean;
  className?: string;
}

const ASPECT_MAP = {
  "3/4": "aspect-[3/4]",
  "16/9": "aspect-video",
  "4/5": "aspect-[4/5]",
  square: "aspect-square",
};

export function ParallaxImage({
  placeholderLabel,
  aspect = "4/5",
  hairlineFrame = false,
  className = "",
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {hairlineFrame && (
        <div
          aria-hidden="true"
          className="absolute -inset-2 translate-x-2 translate-y-2 rounded-[6px] border border-gold/40 pointer-events-none"
        />
      )}
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)", scale: 1.12 }}
        whileInView={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden rounded-[6px] bg-gradient-to-br from-[#e9e2d4] via-[#dfd5c3] to-[#d2c5ae] ${ASPECT_MAP[aspect]}`}
      >
        <motion.div
          style={{ y }}
          className="absolute inset-0 flex items-center justify-center p-6 text-center"
        >
          <div className="space-y-1.5">
            <span className="block font-serif text-lg italic text-foreground/60">
              Helabellah Archive
            </span>
            {isDev && (
              <span className="block text-[11px] font-medium text-muted">
                REPLACE: {placeholderLabel}
              </span>
            )}
          </div>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none"
        />
      </motion.div>
    </div>
  );
}
