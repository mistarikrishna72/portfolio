"use client";
import { motion } from "motion/react";
import { Coffee, Scissors, Shirt, Store } from "lucide-react";

export const kinds = {
  Café: { icon: Coffee, color: "#fbbf24", line: "Fresh and hot, every day.", items: ["Menu", "Order", "Find us"] },
  Salon: { icon: Scissors, color: "#f472b6", line: "Look good. Feel good.", items: ["Services", "Prices", "Enquire"] },
  Textile: { icon: Shirt, color: "#818cf8", line: "New collection is here.", items: ["Catalogue", "Offers", "Ask price"] },
  Other: { icon: Store, color: "#34d399", line: "Welcome to our business.", items: ["About", "Products", "Contact"] },
};
export type Kind = keyof typeof kinds;

type Props = { name: string; kind: Kind; onKind: (k: Kind) => void };

export default function LivePreview({ name, kind, onKind }: Props) {
  const { icon: Icon, color, line, items } = kinds[kind];

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(kinds) as Kind[]).map((k) => (
          <button key={k} type="button" onClick={() => onKind(k)} aria-pressed={k === kind}
            className="rounded-full border border-white/20 px-4 py-1.5 text-sm aria-pressed:bg-white aria-pressed:text-black">
            {k}
          </button>
        ))}
      </div>

      <motion.div key={kind} initial={{ rotateY: -90, opacity: 0 }} animate={{ rotateY: 8, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="mt-4 max-w-sm overflow-hidden rounded-2xl border border-white/20 bg-zinc-950"
        style={{ transformPerspective: 900, boxShadow: `0 20px 60px ${color}55` }}>
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs">
          <strong className="truncate">{name.trim() || "Your Business"}</strong>
          <span className="text-white/40">Sample preview</span>
        </div>
        <div className="flex items-center gap-4 p-4" style={{ background: `linear-gradient(135deg, ${color}55, transparent)` }}>
          <Icon size={34} style={{ color }} />
          <p className="font-bold">{line}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {items.map((item, i) => (
            <motion.span key={item} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }} className="rounded-lg bg-white/10 py-2 text-center text-xs">
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}