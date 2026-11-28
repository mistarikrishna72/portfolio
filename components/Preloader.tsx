"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DURATION = 2600;

export default function Preloader({ initials }: { initials: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    root.style.overflow = "hidden";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Find the pixels that make up the initials
    const el = document.createElement("canvas");
    el.width = el.height = 400;
    const c = el.getContext("2d")!;
    c.font = "900 190px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#fff";
    c.fillText(initials, 200, 200, 380);
    const data = c.getImageData(0, 0, 400, 400).data;
    const hits: [number, number][] = [];
    for (let y = 0; y < 400; y += 3)
      for (let x = 0; x < 400; x += 3)
        if (data[(y * 400 + x) * 4 + 3] > 128) hits.push([(x - 200) / 200, (y - 200) / 200]);

    // Each particle starts far outside and flies to a point in the initials
    const n = window.innerWidth < 768 ? 900 : 1800;
    const dots = Array.from({ length: n }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 2;
      const [tx, ty] = hits[Math.floor(Math.random() * hits.length)] ?? [0, 0];
      return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, tx, ty, delay: Math.random() * 0.25 };
    });

    let frame = 0;
    let start = 0;

    const draw = (time: number) => {
      start ||= time;
      const progress = Math.min(1, (time - start) / DURATION);

      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const scale = Math.min(w, h) * 0.4;

      dots.forEach((d, k) => {
        const f = still ? 1 : Math.min(1, Math.max(0, (progress - d.delay) / 0.55));
        const t = 1 - (1 - f) ** 4; // fast start, soft landing
        const x = w / 2 + (d.x + (d.tx - d.x) * t) * scale;
        const y = h / 2 + (d.y + (d.ty - d.y) * t) * scale;
        const hue = 255 - t * 95 + (k % 40);

        // light trail while flying
        if (t < 0.97 && k % 3 === 0) {
          ctx.strokeStyle = `hsla(${hue}, 95%, 70%, ${(1 - t) * 0.5})`;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + (d.x - d.tx) * (1 - t) * 40, y + (d.y - d.ty) * (1 - t) * 40);
          ctx.stroke();
        }
        ctx.fillStyle = `hsla(${hue}, 95%, 70%, 0.8)`;
        ctx.fillRect(x, y, 2, 2);
      });

      setCount(Math.round(progress * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(draw);
      } else {
        root.style.overflow = "";
        setDone(true);
      }
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = "";
    };
  }, [initials]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-50 bg-black"
        >
          <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
          <p className="absolute inset-x-0 bottom-12 text-center font-mono text-sm tracking-[0.3em] text-white/60">
            {count}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}