"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { Sparkles3D } from "./Sparkles3D";

// Where each event "memory" floats in the 3D room (x/y in vw/vh, z in px).
const LAYOUT = [
  { x: -30, y: -16, z: -300, rot: 14, w: 26 },
  { x: 30, y: -12, z: -700, rot: -12, w: 24 },
  { x: -24, y: 20, z: -1100, rot: 10, w: 22 },
  { x: 26, y: 22, z: -1500, rot: -16, w: 24 },
];

/**
 * Scroll-through 3D hero: the visitor "walks into" the event. Scrolling moves the
 * camera forward through floating event photos (time as the 4th dimension),
 * the pointer tilts the room, and gold confetti drifts at depth.
 */
export function Hero3D({ onPlan }: { onPlan: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const cameraZ = useTransform(p, [0, 1], [0, reduced ? 0 : 1900]);
  const titleScale = useTransform(p, [0, 0.35], [1, 1.6]);
  const titleOpacity = useTransform(p, [0, 0.25, 0.4], [1, 1, 0]);
  const titleBlur = useTransform(p, [0.2, 0.4], ["blur(0px)", "blur(12px)"]);
  const finaleOpacity = useTransform(p, [0.7, 0.9], [0, 1]);
  const finaleY = useTransform(p, [0.7, 0.9], [60, 0]);
  const lightsOpacity = useTransform(p, [0, 1], [0.35, 0.8]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [8, -8]), { stiffness: 60, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      className="relative h-[260vh] bg-plum text-white"
      onPointerMove={(e) => {
        if (reduced) return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "1000px" }}>
        {/* Stage lighting: two sweeping spotlights */}
        <motion.div aria-hidden="true" style={{ opacity: lightsOpacity }} className="absolute inset-0">
          <div className="spotlight spotlight-left" />
          <div className="spotlight spotlight-right" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#1a0e17_85%)]" />
        </motion.div>

        {/* 3D room of floating event moments */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", rotateX: rotX, rotateY: rotY }}
        >
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", z: cameraZ }}>
            {siteConfig.hero.slides.map((slide, i) => {
              const l = LAYOUT[i % LAYOUT.length];
              return (
                <div
                  key={slide.id}
                  className="absolute left-1/2 top-1/2 float-slow"
                  style={{
                    width: `${l.w}vw`,
                    transform: `translate(-50%,-50%) translate3d(${l.x}vw, ${l.y}vh, ${l.z}px) rotateY(${l.rot}deg)`,
                    animationDelay: `${i * -1.7}s`,
                  }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15">
                    <Image src={slide.image} alt="" fill sizes="30vw" className="object-cover" priority={i < 2} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                    <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-mauve-light">
                      {slide.category} · {slide.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        <Sparkles3D />

        {/* Opening title: grows and dissolves as you step into the room */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity, filter: titleBlur }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <p className="eyebrow-plum-light mb-6">{siteConfig.hero.eyebrow}</p>
          <h1
            className="font-extralight uppercase tracking-[0.09em] leading-[1.02]"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
          >
            {siteConfig.hero.headlineLead}
            <br />
            <span className="shimmer-text font-semibold">{siteConfig.hero.headlineEmphasis}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-[17px] text-zinc-200 leading-[1.75]">
            {siteConfig.hero.subheadline}
          </p>
          <div className="mt-12 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-300">
            Scroll to step inside
            <span className="scroll-cue" />
          </div>
        </motion.div>

        {/* Finale: the doors open, call to action */}
        <motion.div
          style={{ opacity: finaleOpacity, y: finaleY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <p className="font-serif italic text-2xl sm:text-3xl text-mauve-light">Concept to curtain call.</p>
          <h2
            className="mt-3 font-extralight uppercase tracking-[0.12em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)" }}
          >
            Your moment, <span className="font-semibold">architected.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4 pointer-events-auto">
            <button
              type="button"
              onClick={onPlan}
              className="group h-12 inline-flex items-center gap-2.5 rounded-full mauve-pill-gradient px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum cursor-pointer"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <Link
              href="/portfolio"
              className="h-12 inline-flex items-center rounded-full border border-white/40 px-7 text-[11px] font-semibold uppercase tracking-[0.2em] hover:border-mauve-light hover:text-mauve-light transition-colors"
            >
              {siteConfig.hero.secondaryCta}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
