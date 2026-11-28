"use client";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";

const calm = "motion-reduce:transform-none! motion-reduce:opacity-100!";

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.6"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const rotateX = useTransform(p, [0, 1], [25, 0]);
  const y = useTransform(p, [0, 1], [60, 0]);
  const opacity = useTransform(p, [0, 1], [0.2, 1]);
  return (
    <div ref={ref} style={{ perspective: 1000 }}>
      <motion.div style={{ rotateX, y, opacity }} className={calm}>{children}</motion.div>
    </div>
  );
}

export function HeroTilt({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const rotateX = useTransform(scrollY, [0, 450], [30, 0]);
  const scale = useTransform(scrollY, [0, 450], [0.92, 1]);
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div style={{ rotateX, scale }} className={calm}>{children}</motion.div>
    </div>
  );
}