"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide 3D motion for inner pages: every content block rises out of depth as it
 * scrolls in, and every card tilts toward the pointer with a gold glare.
 * The home page has its own bespoke 3D scenes, so it is skipped.
 */
export function PageFX() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = Array.from(document.querySelectorAll<HTMLElement>("main > div > *, main > div > div > *:not(:only-child)"))
      .filter((el) => el.offsetHeight > 40 && !el.closest(".fx-reveal"));
    blocks.forEach((el, i) => {
      el.classList.add("fx-reveal");
      el.style.transitionDelay = `${(i % 3) * 80}ms`;
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("fx-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    blocks.forEach((el) => io.observe(el));

    const cards = Array.from(document.querySelectorAll<HTMLElement>("main .rounded-xl, main .rounded-2xl"))
      .filter((el) => el.offsetWidth > 160 && el.offsetHeight > 120 && !el.querySelector("input,textarea,select"));
    const cleanups = cards.map((card) => {
      card.classList.add("fx-tilt");
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
        card.style.setProperty("--gx", `${x * 100}%`);
        card.style.setProperty("--gy", `${y * 100}%`);
      };
      const leave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      return () => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
  }, [pathname]);

  return null;
}
