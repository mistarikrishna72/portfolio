"use client";
import { useEffect, useRef } from "react";

type P = [number, number, number];

function sample(n: number, draw: (c: CanvasRenderingContext2D) => void): P[] {
  const el = document.createElement("canvas");
  el.width = el.height = 400;
  const c = el.getContext("2d")!;
  c.fillStyle = c.strokeStyle = "#fff";
  c.lineWidth = 10;
  draw(c);
  const data = c.getImageData(0, 0, 400, 400).data;
  const hits: [number, number][] = [];
  for (let y = 0; y < 400; y += 3)
    for (let x = 0; x < 400; x += 3) if (data[(y * 400 + x) * 4 + 3] > 128) hits.push([x, y]);
  return Array.from({ length: n }, () => {
    const [x, y] = hits[Math.floor(Math.random() * hits.length)];
    return [(x - 200) / 200, (y - 200) / 200, (Math.random() - 0.5) * 0.15];
  });
}

export default function Particles({ initials }: { initials: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = window.innerWidth < 768 ? 1100 : 2400;

    const galaxy: P[] = Array.from({ length: n }, (_, i) => {
      const r = Math.pow(Math.random(), 0.6) * 1.2;
      const a = r * 5 + (i % 3) * 2.09 + Math.random() * 0.6;
      return [Math.cos(a) * r, Math.sin(a) * r * 0.55, Math.sin(a) * r * 0.6];
    });
    const browser = sample(n, (c) => {
      c.strokeRect(20, 70, 360, 260);
      c.fillRect(20, 110, 360, 6);
      c.fillRect(50, 140, 190, 24);
      [50, 160, 270].forEach((x) => c.fillRect(x, 230, 80, 70));
    });
    const phone = sample(n, (c) => {
      c.strokeRect(110, 20, 180, 360);
      c.fillRect(135, 70, 130, 90);
      [185, 230, 275].forEach((y) => c.fillRect(135, y, 130, 25));
    });
    const grid = sample(n, (c) => {
      for (let x = 40; x < 340; x += 115)
        for (let y = 60; y < 340; y += 150) c.fillRect(x, y, 90, 100);
    });
    const mark = sample(n, (c) => {
      c.font = "900 190px Arial";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(initials, 200, 200, 380);
    });

    const shapes = [galaxy, browser, phone, grid, mark];
    const hues = [255, 190, 320, 35, 160];
    let frame = 0, mx = -999, my = -999;
    const point = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = my = -999; };
    window.addEventListener("pointermove", point);
    window.addEventListener("pointerup", leave);
    window.addEventListener("pointercancel", leave);
    const stars = Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random()]);
let wave = { x: 0, y: 0, start: -9999 };
const tap = (e: PointerEvent) => { wave = { x: e.clientX, y: e.clientY, start: performance.now() }; };
window.addEventListener("pointerdown", tap);
    const draw = (time: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
stars.forEach(([x, y, d]) => {
  const drift = still ? 0 : window.scrollY * d * 0.15;
  const blink = still ? 0.4 : 0.25 + Math.abs(Math.sin(time / 900 + d * 20)) * 0.5;
  ctx.fillStyle = `rgba(255,255,255,${blink})`;
  ctx.fillRect(x * w, (((y * h - drift) % h) + h) % h, d * 1.8, d * 1.8);
});
      const story = document.getElementById("story");
      const end = Math.max(1, (story?.offsetHeight ?? h) - window.innerHeight);
      const pos = Math.min(1, Math.max(0, window.scrollY / end)) * (shapes.length - 1);
      const past = Math.min(1, Math.max(0, (window.scrollY - end) / (h * 0.6)));
      canvas.style.opacity = String(1 - past * 0.85);

      const i = Math.min(Math.floor(pos), shapes.length - 2);
      const f = pos - i;
      const t = f * f * (3 - 2 * f);
      const burst = still ? 0 : Math.sin(t * Math.PI) * 0.5;
      const turn = still ? 0 : Math.sin(time / 2200) * 0.35;
      const wide = w > 768;
      const scale = Math.min(w, h) * (wide ? 0.4 : 0.34);
      const cx = wide ? w * 0.68 : w / 2;
      const cy = wide ? h / 2 : h * 0.32;
      const hue = hues[i] + (hues[i + 1] - hues[i]) * t;

      for (let k = 0; k < n; k++) {
        const a = shapes[i][k], b = shapes[i + 1][k];
        const spread = 1 + burst * ((k % 17) / 17);
        const x = (a[0] + (b[0] - a[0]) * t) * spread;
        const y = (a[1] + (b[1] - a[1]) * t) * spread;
        const z = a[2] + (b[2] - a[2]) * t;
        const rx = x * Math.cos(turn) + z * Math.sin(turn);
        const rz = z * Math.cos(turn) - x * Math.sin(turn);
        const s = 3 / (3 - rz);
        let sx = cx + rx * s * scale, sy = cy + y * s * scale;
       let near = 0;
const dx = sx - mx, dy = sy - my, dist = Math.hypot(dx, dy);
if (!still && dist < 150) {
  near = (1 - dist / 150) ** 2;
  const angle = near * 0.9;
  const grow = 1 + near * 0.25;
  sx = mx + (dx * Math.cos(angle) - dy * Math.sin(angle)) * grow;
  sy = my + (dx * Math.sin(angle) + dy * Math.cos(angle)) * grow;
  if (k % 5 === 0) {
    ctx.strokeStyle = `hsla(${hue}, 95%, 75%, ${near * 0.6})`;
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(sx, sy);
    ctx.stroke();
  }
}
       const age = (time - wave.start) / 700;
if (!still && age > 0 && age < 1) {
  const wx = sx - wave.x, wy = sy - wave.y, d = Math.hypot(wx, wy) || 1;
  const push = (Math.max(0, 1 - Math.abs(d - age * 400) / 60) * 40 * (1 - age)) / d;
  sx += wx * push;
  sy += wy * push;
}
ctx.fillStyle = `hsla(${hue + (k % 40)}, 95%, 70%, 0.8)`;
const size = 1.8 * s * (1 + near * 2);
ctx.fillRect(sx, sy, size, size);
if (k % 14 === 0) {
  ctx.fillStyle = `hsla(${hue}, 95%, 70%, 0.12)`;
  ctx.beginPath();
  ctx.arc(sx, sy, 7 * s, 0, Math.PI * 2);
  ctx.fill();
}
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", point);
      window.removeEventListener("pointerup", leave);
      window.removeEventListener("pointercancel", leave);
      window.removeEventListener("pointerdown", tap);
    };
  }, [initials]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 h-lvh w-full" />;
}