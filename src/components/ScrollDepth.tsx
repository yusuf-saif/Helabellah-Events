"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Wraps a whole section so it swings up from a tilted plane as it scrolls into view
 * and recedes back into depth as it leaves: the page reads as stacked 3D stages.
 */
export function ScrollDepth({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });
  const rotateX = useTransform(p, [0, 0.3, 0.7, 1], [14, 0, 0, -8]);
  const scale = useTransform(p, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.94]);
  const opacity = useTransform(p, [0, 0.2, 0.85, 1], [0.3, 1, 1, 0.6]);

  return (
    <div ref={ref} style={{ perspective: "1600px" }} className="overflow-x-clip">
      <motion.div style={reduced ? undefined : { rotateX, scale, opacity, transformOrigin: "50% 50%" }}>
        {children}
      </motion.div>
    </div>
  );
}
