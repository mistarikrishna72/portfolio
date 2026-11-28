"use client";
import { motion, useScroll } from "motion/react";
import { FolderOpen, Home, Layers, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "story", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "services", label: "Services", icon: Layers },
  { id: "work", label: "Work", icon: FolderOpen },
  { id: "contact", label: "Contact", icon: Send },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("story");
const lockUntil = useRef(0);    
  useEffect(() => {
    const watcher = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting && Date.now() > lockUntil.current) setActive(e.target.id);
  }),
  { rootMargin: "-45% 0px -45% 0px" }
);
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    });
    return () => watcher.disconnect();
  }, []);

  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-gradient-to-r from-violet-400 to-cyan-300" />
      <nav aria-label="Main" className="fixed left-1/2 top-4 z-40 flex -translate-x-1/2 gap-1 rounded-full border border-white/15 bg-black/60 p-1.5 shadow-[0_0_30px_#7c6cff33] backdrop-blur-xl">
        {links.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} onClick={() => { setActive(id); lockUntil.current = Date.now() + 1200; }} aria-label={label} aria-current={active === id ? "true" : undefined}
            className={`relative flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm transition-colors ${active === id ? "text-black" : "text-white/70 hover:text-white"}`}>
            {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white" />}
            <Icon size={17} className="relative" />
            <span className="relative hidden md:inline">{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}