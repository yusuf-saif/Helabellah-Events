"use client";

import React from "react";
import { motion } from "framer-motion";

interface SplitTextProps {
  text: string;
  italicWord?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SplitText({
  text,
  italicWord,
  className = "",
  as = "h2",
}: SplitTextProps) {
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const isItalic =
          italicWord &&
          word.toLowerCase().replace(/[^a-z]/g, "") ===
            italicWord.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
            <motion.span
              className={`inline-block ${isItalic ? "italic text-gold" : ""}`}
              initial={{ y: "105%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
