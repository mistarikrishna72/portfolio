"use client";
import { useEffect } from "react";

const targets = [
  "h1", "h2", "article",
  "#about img", "#about li", "#about .aspect-square",
  "#services .rounded-2xl", "ol .rounded-2xl",
].join(",");

export default function HoverTilt() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current: HTMLElement | null = null;

    const reset = () => {
      if (!current) return;
      current.style.transform = "";
      current.style.boxShadow = "";
      current = null;
    };

    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(targets);
      if (el !== current) reset();
      if (!el) return;
      current = el;

      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      const power = b.width > 500 ? 6 : 14;

      el.style.transition = "transform .15s ease-out, translate .15s, box-shadow .3s, color .2s, border-color .3s";
      el.style.transform = `perspective(800px) rotateX(${-y * power}deg) rotateY(${x * power}deg) scale(1.04)`;
      if (el.matches("article, .rounded-2xl, .aspect-square")) {
        el.style.boxShadow = `${-x * 30}px ${-y * 30}px 45px #7c6cff40`;
      }
    };

    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", reset, { passive: true });

    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", reset);
      reset();
    };
  }, []);

  return null;
}