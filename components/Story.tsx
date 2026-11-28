"use client";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LivePreview, { Kind } from "@/components/LivePreview";
import { OneLink, QuestionStorm } from "@/components/Moments";
import { me } from "@/lib/data";

type P = [number, number, number];
type Draw = (c: CanvasRenderingContext2D) => void;

// one colour per scene
const hues = [255, 350, 275, 190, 35, 320, 225, 160, 160];

// Draw a shape on a hidden canvas, then turn its pixels into particle positions
function sample(n: number, draw: Draw): P[] {
  const el = document.createElement("canvas");
  el.width = el.height = 400;
  const c = el.getContext("2d")!;
  c.fillStyle = c.strokeStyle = "#fff";
  c.lineWidth = 16;
  c.lineCap = "round";
  draw(c);
  const data = c.getImageData(0, 0, 400, 400).data;
  const hits: [number, number][] = [];
  for (let y = 0; y < 400; y += 3)
    for (let x = 0; x < 400; x += 3) if (data[(y * 400 + x) * 4 + 3] > 128) hits.push([x, y]);
  return Array.from({ length: n }, () => {
    const [x, y] = hits[Math.floor(Math.random() * hits.length)] ?? [200, 200];
    return [(x - 200) / 200, (y - 200) / 200, (Math.random() - 0.5) * 0.15];
  });
}

const word = (text: string): Draw => (c) => {
  const lines = text.toUpperCase().split(" ").filter(Boolean).slice(0, 3);
  c.font = `900 ${lines.length > 1 ? 90 : 120}px Arial`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  lines.forEach((l, i) => c.fillText(l, 200, 200 + (i - (lines.length - 1) / 2) * 100, 390));
};

// Hero: location pin with radar rings
const isPin = (k: number, n: number) => k < n * 0.55;

function live(p: P, k: number, n: number, time: number): P {
  const t = time / 1000;
  if (isPin(k, n)) return [p[0], p[1] + Math.sin(t * 2) * 0.04, p[2]];
  const r = 0.1 + ((p[1] + t * 0.22) % 1) * 1.2;
  return [Math.cos(p[0]) * r, 0.5 + Math.sin(p[0]) * r * 0.28, Math.sin(p[0]) * r * 0.3];
}

// Portal: rings turning in opposite directions
function spin([x, y, z]: P, time: number): P {
  const a = (time / 2000) * (Math.hypot(x, y) > 0.8 ? 1 : -1);
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
}

const shapesFor = (n: number): P[][] => {
  const pin = sample(n, (c) => {
    c.beginPath();
    c.arc(200, 150, 120, Math.PI * 0.8, Math.PI * 2.2);
    c.lineTo(200, 375);
    c.closePath();
    c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(200, 150, 50, 0, Math.PI * 2);
    c.fill();
  });
  const beacon: P[] = pin.map(([x, y, z], k) =>
    isPin(k, n) ? [x * 0.75, y * 0.75 - 0.2, z] : [Math.random() * Math.PI * 2, (k % 4) / 4, 0]
  );
  const question = sample(n, (c) => {
    c.font = "900 380px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("?", 200, 215);
  });
  const portal: P[] = Array.from({ length: n }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const r = [1.05, 0.75, 0.48][i % 3] + (Math.random() - 0.5) * 0.07;
    return [Math.cos(a) * r, Math.sin(a) * r, (i % 3) * 0.2 - 0.2];
  });
  const browser = sample(n, (c) => {
    c.strokeRect(20, 60, 360, 280);
    c.fillRect(20, 105, 360, 8);
    c.fillRect(50, 140, 200, 30);
    [50, 160, 270].forEach((x) => c.fillRect(x, 220, 80, 85));
  });
  const cup = sample(n, (c) => {
    c.fillRect(90, 170, 180, 150);
    c.beginPath(); c.arc(280, 230, 45, -1.5, 1.5); c.stroke();
    [130, 180, 230].forEach((x) => {
      c.beginPath(); c.moveTo(x, 140); c.bezierCurveTo(x - 30, 110, x + 30, 80, x, 40); c.stroke();
    });
  });
  const scissors = sample(n, (c) => {
    [120, 280].forEach((x) => { c.beginPath(); c.arc(x, 310, 45, 0, 7); c.stroke(); });
    c.beginPath(); c.moveTo(145, 270); c.lineTo(290, 40); c.moveTo(255, 270); c.lineTo(110, 40); c.stroke();
  });
  const shirt = sample(n, (c) => {
    c.beginPath();
    [[140, 60], [60, 100], [30, 190], [100, 210], [100, 350], [300, 350], [300, 210], [370, 190], [340, 100], [260, 60], [200, 100]]
      .forEach(([x, y]) => c.lineTo(x, y));
    c.closePath(); c.fill();
  });
  // order matches the scenes below
  return [beacon, question, portal, browser, cup, scissors, shirt, sample(n, word("YOU")), sample(n, word("YOU"))];
};

const stories = [
  { tag: "Demo concept · Café", before: "Menu sent as photos, again and again.", after: "One link with the menu and WhatsApp ordering." },
  { tag: "Demo concept · Salon", before: "“What are your charges?” all day.", after: "A clear price list and enquiry button." },
  { tag: "Demo concept · Textile", before: "Product photos lost in old chats.", after: "A catalogue customers can browse anytime." },
];

const screen = "relative mx-auto flex min-h-svh max-w-6xl items-end px-6 pb-14 md:items-center md:pb-0";
const big = "glow text-4xl font-black tracking-tighter md:text-7xl";

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <section data-scene className={screen}>
      <motion.div className="w-full max-w-lg" style={{ transformPerspective: 900 }}
        initial={{ opacity: 0, y: 60, rotateX: -35 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ amount: 0.4 }} transition={{ duration: 0.7 }}>
        {children}
      </motion.div>
    </section>
  );
}

export default function Story() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const shapes = useRef<P[][]>([]);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<Kind>("Café");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const story = storyRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = window.innerWidth < 768 ? 1100 : 2400;
    shapes.current = shapesFor(n);
    const stars = Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random()]);
    const born = performance.now();
    let frame = 0, mx = -999, my = -999;
    let wave = { x: 0, y: 0, start: -9999 };

    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = my = -999; };
    const tap = (e: PointerEvent) => { move(e); wave = { x: e.clientX, y: e.clientY, start: performance.now() }; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", tap);
    window.addEventListener("pointerup", leave);
    window.addEventListener("pointercancel", leave);

    const draw = (time: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const tops = Array.from(story.querySelectorAll<HTMLElement>("[data-scene]"), (el) => el.getBoundingClientRect().top);
      let i = 0;
      while (i < tops.length - 2 && tops[i + 1] <= 0) i++;
      const f = Math.min(1, Math.max(0, -tops[i] / (tops[i + 1] - tops[i])));
      const t = f * f * (3 - 2 * f);
      const past = Math.min(1, Math.max(0, (h - story.getBoundingClientRect().bottom) / (h * 0.6)));
      canvas.style.opacity = String(1 - past * 0.85);

      stars.forEach(([x, y, d]) => {
        ctx.fillStyle = `rgba(255,255,255,${0.2 + d * 0.4})`;
        ctx.fillRect(x * w, (((y * h - window.scrollY * d * 0.15) % h) + h) % h, d * 1.8, d * 1.8);
      });

      const turn = still ? 0 : Math.sin(time / 2200) * 0.3;
      const wide = w > 768;
      const scale = Math.min(w, h) * (wide ? 0.4 : 0.34);
      const cx = wide ? w * 0.68 : w / 2;
      const cy = wide ? h / 2 : h * 0.3;
      const hue = hues[i] + (hues[i + 1] - hues[i]) * t;
      const burst = still ? 0 : Math.sin(t * Math.PI) * 0.4;
      const age = (time - wave.start) / 700;
      // particles slam together after the preloader
      const intro = still ? 1 : Math.min(1, Math.max(0, (time - born - 2600) / 1100));
      const clock = still ? 0 : time;

      for (let k = 0; k < n; k++) {
        const at = (j: number) =>
          j === 0 ? live(shapes.current[0][k], k, n, clock)
          : j === 2 ? spin(shapes.current[2][k], clock)
          : shapes.current[j][k];
        const a = at(i), b = at(i + 1);
        const spread = 1 + burst * ((k % 17) / 17);
        const x = (a[0] + (b[0] - a[0]) * t) * spread;
        const y = (a[1] + (b[1] - a[1]) * t) * spread;
        const z = a[2] + (b[2] - a[2]) * t;
        const rx = x * Math.cos(turn) + z * Math.sin(turn);
        const rz = z * Math.cos(turn) - x * Math.sin(turn);
        const s = 3 / Math.max(1, 3 - rz); // never negative
        const zoom = 1 + (1 - intro) ** 3 * (2 + (k % 9));
        let sx = cx + rx * s * scale * zoom, sy = cy + y * s * scale * zoom, near = 0;

        // vortex around the cursor
        const dx = sx - mx, dy = sy - my, dist = Math.hypot(dx, dy);
        if (!still && dist < 150) {
          near = (1 - dist / 150) ** 2;
          const angle = near * 0.9, grow = 1 + near * 0.25;
          sx = mx + (dx * Math.cos(angle) - dy * Math.sin(angle)) * grow;
          sy = my + (dx * Math.sin(angle) + dy * Math.cos(angle)) * grow;
        }
        // shockwave on click or tap
        if (!still && age > 0 && age < 1) {
          const wx = sx - wave.x, wy = sy - wave.y, d = Math.hypot(wx, wy) || 1;
          const push = (Math.max(0, 1 - Math.abs(d - age * 400) / 60) * 40 * (1 - age)) / d;
          sx += wx * push;
          sy += wy * push;
        }
        const size = 1.8 * s * (1 + near * 2);
        ctx.fillStyle = `hsla(${hue + (k % 40)}, 95%, 70%, 0.8)`;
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
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
      window.removeEventListener("pointerup", leave);
      window.removeEventListener("pointercancel", leave);
    };
  }, []);

  // Rebuild the particle word when the visitor types
  useEffect(() => {
    const all = shapes.current;
    if (!all.length) return;
    all[7] = all[8] = sample(all[0].length, word(name.trim() || "YOU"));
  }, [name]);

  const business = kind === "Other" ? "business" : kind.toLowerCase();
  const message = `Hi, I saw your portfolio. I need a website for my ${business}${name.trim() ? `, ${name.trim()}` : ""}.`;

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 h-lvh w-full" />
      <div id="story" ref={storyRef} className="relative">
        <section data-scene className={screen}>
          <div className="max-w-xl">
            <h1 className="text-5xl font-black leading-none tracking-tighter md:text-8xl">
              {["Your", "customers", "are", "looking", "for", "you."].map((w, i) => (
                <motion.span key={w} className="glow mr-3 inline-block pb-2"
                  initial={{ opacity: 0, scale: 2.5 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 3 + i * 0.14, type: "spring", stiffness: 220, damping: 18 }}>
                  {w}
                </motion.span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.1 }}>
              <p className="mt-4 text-xl text-white/70">Can they find you?</p>
              <p className="mt-8 animate-pulse text-sm uppercase tracking-[0.3em]">Scroll ↓</p>
              <a href="#work" className="mt-4 inline-block text-sm text-white/60 underline">Skip to work</a>
            </motion.div>
          </div>
        </section>

        <QuestionStorm />
        <OneLink />

        <Scene>
          <h2 className={big}>So we build it.</h2>
          <div className="mt-6 w-64 space-y-2 rounded-2xl border border-white/20 bg-black/60 p-3">
            {["h-6 w-1/2 bg-white", "h-20 w-full bg-cyan-400", "h-3 w-3/4 bg-white/40", "h-8 w-28 bg-violet-400"].map((c, i) => (
              <motion.div key={c} className={`rounded ${c}`}
                initial={{ opacity: 0.1, scaleX: 0.2, originX: 0 }} whileInView={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.3 + i * 0.3 }} />
            ))}
          </div>
        </Scene>

        {stories.map((s) => (
          <Scene key={s.tag}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">{s.tag}</p>
            <p className="mt-5 text-white/50">Before</p>
            <p className="text-xl text-white/60">{s.before}</p>
            <p className="mt-5 text-white/50">After</p>
            <h2 className="glow text-3xl font-black tracking-tighter md:text-5xl">{s.after}</h2>
          </Scene>
        ))}

        <Scene>
          <h2 className="glow text-3xl font-black tracking-tighter md:text-6xl">Now, your turn.</h2>
          <label htmlFor="biz" className="mt-4 block text-white/60">Type your business name</label>
          <input id="biz" value={name} maxLength={18} onChange={(e) => setName(e.target.value)} placeholder="e.g. Chai Corner"
            className="mt-3 w-full rounded-full border border-white/30 bg-black/60 px-6 py-3 text-lg outline-none focus:border-white" />
          <LivePreview name={name} kind={kind} onKind={setKind} />
        </Scene>

        <Scene>
          <h2 className={big}>Let&apos;s put {name.trim() || "your business"} online.</h2>
          <a href={`https://wa.me/${me.phone}?text=${encodeURIComponent(message)}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-black">
            <MessageCircle size={20} /> Message me on WhatsApp
          </a>
        </Scene>
      </div>
    </>
  );
}