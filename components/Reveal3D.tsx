"use client";
import { motion } from "motion/react";
import { ReactNode } from "react";

export default function Reveal3D({ children, delay = 0, className = "" }:
  { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 900 }}
      initial={{ opacity: 0, y: 70, rotateX: -45, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}