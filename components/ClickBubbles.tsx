"use client";
import { useEffect } from "react";

export default function ClickBubbles() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pop = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("a, button, summary");
      if (!el) return;

      // jelly bounce
      el.animate(
        { scale: ["1", "0.88", "1.1", "0.96", "1.02", "1"] },
        { duration: 550, easing: "ease-out" }
      );

      // keyboard clicks have no pointer position, so use the button centre
      const box = el.getBoundingClientRect();
      const x = e.detail ? e.clientX : box.left + box.width / 2;
      const y = e.detail ? e.clientY : box.top + box.height / 2;

      for (let i = 0; i < 10; i++) {
        const bubble = document.createElement("span");
        const size = 6 + Math.random() * 10;
        const angle = (i / 10) * Math.PI * 2;
        const distance = 30 + Math.random() * 35;

        bubble.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;
          border-radius:50%;pointer-events:none;z-index:100;border:1.5px solid #a78bfa;background:#22d3ee55;`;
        document.body.appendChild(bubble);

        bubble.animate(
          [
            { translate: "0 0", scale: "0.4", opacity: 1 },
            { translate: `${Math.cos(angle) * distance}px ${Math.sin(angle) * distance}px`, scale: "1.3", opacity: 0 },
          ],
          { duration: 600, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }
        ).onfinish = () => bubble.remove();
      }
    };

    document.addEventListener("click", pop);
    return () => document.removeEventListener("click", pop);
  }, []);

  return null;
}