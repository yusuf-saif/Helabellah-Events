"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/** Content rises out of depth: tilts up from the floor, comes forward and sharpens. */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, y: 60, rotateX: 22, z: -140, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay: delayMs / 1000, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200, transformOrigin: "50% 100%" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
