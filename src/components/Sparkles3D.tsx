"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas layer of drifting gold confetti and glints, drawn with fake depth
 * (size, speed and blur scale with z) so it reads as a 3D celebration space.
 */
export function Sparkles3D({ density = 90 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#E9C98B", "#F5E6C8", "#D8A7C4", "#FFFFFF"];
    const parts = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.9 + 0.1,
      r: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      kind: Math.random() < 0.6 ? 0 : 1, // 0 = confetti ribbon, 1 = glint
      c: colors[Math.floor(Math.random() * colors.length)],
      tw: Math.random() * Math.PI * 2,
    }));

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (!reduced) {
          p.y += 0.0006 + p.z * 0.0016;
          p.x += Math.sin(p.tw) * 0.0003;
          p.r += p.vr;
          p.tw += 0.02;
          if (p.y > 1.05) {
            p.y = -0.05;
            p.x = Math.random();
          }
        }
        const px = (p.x + mx * 0.04 * p.z) * w;
        const py = (p.y + my * 0.04 * p.z) * h;
        const s = 1.5 + p.z * 5;
        ctx.globalAlpha = 0.25 + p.z * 0.6 * (0.6 + 0.4 * Math.sin(p.tw * 2));
        ctx.fillStyle = p.c;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.r);
        if (p.kind === 0) {
          // ribbon flips in 3D: scaleX follows a cosine
          ctx.scale(Math.cos(p.tw * 1.5), 1);
          ctx.fillRect(-s / 2, -s * 0.9, s, s * 1.8);
        } else {
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * s * 1.4, Math.sin(a) * s * 1.4);
            ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.35, Math.sin(a + Math.PI / 4) * s * 0.35);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
