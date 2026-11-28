"use client";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

const looks = [
  { color: "#a78bfa", points: ["Mobile-first design", "Clear communication"], chips: ["Next.js", "TypeScript", "Tailwind"] },
  { color: "#22d3ee", points: ["Mobile menu", "WhatsApp ordering", "Location details"], chips: ["Café", "Responsive"] },
  { color: "#f472b6", points: ["Price list", "Enquiry form", "Service gallery"], chips: ["Salon", "Responsive"] },
  { color: "#fbbf24", points: ["Product grid", "Shareable link", "Price enquiry"], chips: ["Textile", "Catalogue"] },
  { color: "#34d399", points: ["Written scope", "Preview link", "Two rounds of changes"], chips: ["Open to projects"] },
];

const item = {
  hide: { opacity: 0, y: 40, rotateX: -70 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6 } },
};

type Props = { index: number; tag: string; title: string; text: string; link?: string };

export default function StoryText({ index, tag, title, text, link }: Props) {
  const look = looks[index % looks.length];
  const Title = index === 0 ? motion.h1 : motion.h2;
  const last = index === looks.length - 1;
  const href = link || (last ? "#contact" : "#work");
  const label = link ? "Open live demo" : last ? "Start a project" : "See my work";

  return (
    <motion.div initial="hide" whileInView="show" viewport={{ amount: 0.4 }}
      transition={{ staggerChildren: 0.08 }} className="relative max-w-lg" style={{ perspective: 900 }}>
      <span aria-hidden="true" className="absolute -top-24 -left-2 -z-10 text-[9rem] font-black leading-none text-transparent opacity-30"
        style={{ WebkitTextStroke: `1px ${look.color}` }}>
        0{index + 1}
      </span>

      <motion.p variants={item} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em]" style={{ color: look.color }}>
        <span className="h-px w-10" style={{ background: look.color }} />{tag}
      </motion.p>

      <Title className="mt-4 text-5xl font-black leading-[0.95] tracking-tighter md:text-7xl">
        {title.split(" ").map((word, i) => (
          <span key={i}>
            <motion.span variants={item} className="inline-block bg-clip-text pb-2 pr-1 text-transparent"
              style={{ backgroundImage: `linear-gradient(160deg, #fff 45%, ${look.color})` }}>
              {word}
            </motion.span>{" "}
          </span>
        ))}
      </Title>

      <motion.p variants={item} className="mt-4 text-lg text-white/70">{text}</motion.p>

      <ul className="mt-6 hidden space-y-2 md:block">
        {look.points.map((point) => (
          <motion.li variants={item} key={point} className="flex items-center gap-3 text-sm text-white/80">
            <Check size={16} style={{ color: look.color }} />{point}
          </motion.li>
        ))}
      </ul>

      <motion.div variants={item} className="mt-6 flex flex-wrap gap-2">
        {look.chips.map((chip) => (
          <span key={chip} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs backdrop-blur">{chip}</span>
        ))}
      </motion.div>

      <motion.div variants={item} className="mt-8">
        <a href={href} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-black"
          style={{ background: look.color, boxShadow: `0 0 35px ${look.color}66` }}>
          {label} <ArrowUpRight size={18} />
        </a>
      </motion.div>
    </motion.div>
  );
}