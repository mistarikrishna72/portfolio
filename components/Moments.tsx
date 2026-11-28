"use client";
import { motion } from "motion/react";
import { Clock, IndianRupee, Link2, MapPin, Utensils } from "lucide-react";

const screen = "relative mx-auto flex min-h-svh max-w-6xl items-end px-6 pb-14 md:items-center md:pb-0";
const chats = ["Price?", "Send menu", "Where are you?", "Open today?", "Price please??", "Hello???"];
const answers = [
  { icon: IndianRupee, text: "Prices" },
  { icon: Utensils, text: "Menu" },
  { icon: MapPin, text: "Location" },
  { icon: Clock, text: "Timings" },
];

export function QuestionStorm() {
  return (
    <section data-scene className={screen}>
      <div className="max-w-lg">
        <motion.span className="inline-block rounded-full bg-red-500 px-4 py-1 text-sm font-bold"
          whileInView={{ rotate: [0, -8, 8, -8, 8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.8 }}>
          99+ unread
        </motion.span>
        <h2 className="mt-4 text-5xl font-black tracking-tighter md:text-8xl">
          Same questions.
          <span className="block bg-gradient-to-r from-rose-400 to-amber-300 bg-clip-text pb-2 text-transparent">All. Day.</span>
        </h2>
      </div>

      <div aria-hidden="true" className="absolute right-4 top-24 w-56 space-y-3 md:right-10 md:top-1/4 md:w-72">
        {chats.map((text, i) => (
          <motion.div key={text}
            className={`w-fit rounded-2xl border border-white/20 bg-zinc-900/90 px-4 py-2 text-sm shadow-[0_10px_30px_#fb718555] md:text-lg ${i % 2 ? "ml-auto" : ""} ${i > 3 ? "hidden md:block" : ""}`}
            style={{ transformPerspective: 800 }}
            initial={{ opacity: 0, x: 200, rotateY: -70, scale: 0.6 }}
            whileInView={{ opacity: 1, x: 0, rotateY: i % 2 ? -12 : 12, scale: 1 }}
            transition={{ delay: i * 0.25, type: "spring", stiffness: 180, damping: 16 }}>
            {text}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function OneLink() {
  return (
    <section data-scene className={screen}>
      <div className="max-w-lg">
        <h2 className="text-5xl font-black tracking-tighter md:text-7xl">
          What if <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">one link</span> answered them?
        </h2>

        <div className="mt-8 flex w-fit items-center gap-3 rounded-full border border-cyan-300/60 bg-black/70 px-6 py-3 font-mono shadow-[0_0_40px_#22d3ee66]">
          <Link2 size={18} className="text-cyan-300" />
          <span>
            {"your-shop.example".split("").map((letter, i) => (
              <motion.span key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.07 }}>
                {letter}
              </motion.span>
            ))}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">
          {answers.map(({ icon: Icon, text }, i) => (
            <motion.div key={text} className="grid place-items-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-4 text-xs backdrop-blur"
              style={{ transformPerspective: 700 }}
              initial={{ opacity: 0, y: -60, rotateX: 90 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 1.7 + i * 0.15, type: "spring" }}>
              <Icon className="text-cyan-300" />
              {text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}