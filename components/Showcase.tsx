"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Coffee, Scissors, Shirt } from "lucide-react";
import { PointerEvent, useState } from "react";

const demos = [
  { tab: "Café", icon: Coffee, color: "#f59e0b", title: "Your menu, one tap away",
    fit: "For cafés and food shops that take orders on WhatsApp.",
    items: ["Masala chai", "Veg sandwich", "Cold coffee"], action: "Order on WhatsApp" },
  { tab: "Salon", icon: Scissors, color: "#f472b6", title: "Enquiries made simple",
    fit: "For salons that want to show services and collect enquiries.",
    items: ["Haircut", "Facial", "Bridal package"], action: "Send enquiry" },
  { tab: "Textile", icon: Shirt, color: "#818cf8", title: "A catalogue you can share",
    fit: "For textile sellers who send product photos again and again.",
    items: ["Silk sarees", "Dress material", "Dupattas"], action: "Ask for price" },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const still = useReducedMotion();
  const x = useMotionValue(8);
  const y = useMotionValue(-22);
  const rotateX = useSpring(x);
  const rotateY = useSpring(y);
  const d = demos[active];
  const Icon = d.icon;

  function turn(e: PointerEvent<HTMLDivElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    y.set(((e.clientX - b.left) / b.width - 0.5) * 60);
    if (e.pointerType === "mouse") x.set((0.5 - (e.clientY - b.top) / b.height) * 30);
  }

  return (
    <section className="grid items-center gap-10 py-20 md:grid-cols-2">
      <div>
        <h2 className="text-3xl font-semibold">What can I build for you?</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {demos.map((item, i) => (
            <button key={item.tab} onClick={() => setActive(i)} aria-pressed={i === active}
              className="rounded-full border border-white/15 px-4 py-2 text-sm aria-pressed:bg-white aria-pressed:text-black">
              {item.tab}
            </button>
          ))}
        </div>
        <h3 className="mt-8 text-2xl">{d.title}</h3>
        <p className="mt-3 text-zinc-400">{d.fit}</p>
        <p className="mt-4 text-sm text-zinc-500">Concept demo. Drag sideways to turn it.</p>
      </div>

      <div onPointerMove={turn} className="grid h-[540px] touch-pan-y place-items-center" style={{ perspective: 1100 }}>
        <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative h-[460px] w-[230px]">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="absolute inset-0 rounded-[36px] border border-white/20 bg-zinc-800"
              style={{ transform: `translateZ(${-i * 2}px)` }} />
          ))}
          <div className="absolute inset-2 rounded-[30px] bg-zinc-950 p-4" style={{ transform: "translateZ(2px)" }}>
            <div className="mx-auto h-4 w-20 rounded-full bg-black" />
            <div className="mt-5 grid h-32 place-items-center rounded-2xl"
              style={{ background: `linear-gradient(135deg, ${d.color}, #18181b)` }}>
              <Icon size={48} />
            </div>
            {d.items.map((item) => (
              <div key={item} className="mt-3 rounded-xl bg-white/10 p-3 text-sm">{item}</div>
            ))}
          </div>
          <motion.div animate={still ? undefined : { y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}
            className="absolute -right-6 bottom-8 rounded-xl px-4 py-3 text-sm font-semibold text-black shadow-2xl"
            style={{ background: d.color, z: 70 }}>
            {d.action}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}