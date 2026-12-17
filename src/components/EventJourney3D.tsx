"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, MotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

const STAGES = [
  { n: "01", title: "The Vision", copy: "A private consultation where your story, culture and guest list become a brief.", hour: "T-180 days" },
  { n: "02", title: "The Design", copy: "Mood boards, floor plans and floral concepts rendered before a single chair is placed.", hour: "T-90 days" },
  { n: "03", title: "The Production", copy: "Vendors, staging, lighting and protocol rehearsed to a minute-by-minute run-of-show.", hour: "T-7 days" },
  { n: "04", title: "Curtain Call", copy: "Calm onsite command while you are fully present in your moment.", hour: "Showtime" },
];

/**
 * Pinned section where the event timeline turns on a 3D carousel as you scroll:
 * time drives rotation, so each stage of planning swings to the front in turn.
 */
export function EventJourney3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const rotate = useTransform(p, [0, 1], [0, -270]);
  const barWidth = useTransform(p, [0, 1], ["0%", "100%"]);
  const images = siteConfig.hero.slides;

  return (
    <section ref={ref} className="relative h-[320vh] bg-[#1a0e17] text-white">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
          <p className="eyebrow-plum-light">— THE FOURTH DIMENSION IS TIME</p>
          <h2 className="mt-3 font-extralight uppercase tracking-[0.08em]" style={{ fontSize: "clamp(1.9rem, 4vw, 3.5rem)" }}>
            Every event, <span className="font-semibold text-mauve-light">engineered in time</span>
          </h2>
          <div className="mt-6 h-px w-full bg-white/15">
            <motion.div style={{ width: barWidth }} className="h-px bg-mauve-light" />
          </div>
        </div>

        <div className="relative flex-1" style={{ perspective: "1400px" }}>
          <motion.div
            className="absolute left-1/2 top-1/2 h-[52vh] w-[min(78vw,380px)]"
            style={{ transformStyle: "preserve-3d", rotateY: rotate, x: "-50%", y: "-50%" }}
          >
            {STAGES.map((s, i) => (
              <Face key={s.n} i={i} stage={s} img={images[i % images.length].image} rotate={rotate} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Face({
  i,
  stage,
  img,
  rotate,
}: {
  i: number;
  stage: (typeof STAGES)[number];
  img: string;
  rotate: MotionValue<number>;
}) {
  // Brighten whichever face is turned toward the viewer.
  const opacity = useTransform(rotate, (r) => {
    const d = Math.abs((((r + i * 90) % 360) + 540) % 360 - 180);
    return 0.25 + 0.75 * Math.max(0, 1 - d / 90);
  });

  return (
    <motion.article
      style={{
        opacity,
        transform: `rotateY(${i * 90}deg) translateZ(min(46vw, 330px))`,
        backfaceVisibility: "hidden",
      }}
      className="absolute inset-0 overflow-hidden rounded-3xl ring-1 ring-white/15 shadow-2xl"
    >
      <Image src={img} alt="" fill sizes="380px" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e17] via-[#1a0e17]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7 space-y-3">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-mauve-light">
          <span>{stage.n}</span>
          <span>{stage.hour}</span>
        </div>
        <h3 className="font-serif text-3xl">{stage.title}</h3>
        <p className="text-sm text-zinc-300 leading-relaxed">{stage.copy}</p>
      </div>
    </motion.article>
  );
}
