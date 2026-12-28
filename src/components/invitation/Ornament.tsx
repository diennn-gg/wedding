"use client";

import { motion } from "framer-motion";

/** Hand-drawn style flourish that draws itself when scrolled into view. */
export function Flourish({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.6, ease: "easeInOut" as const } };
  return (
    <svg viewBox="0 0 240 24" className={`mx-auto h-6 w-60 ${className}`} style={style} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden>
      <motion.path d="M8 12 C 30 12, 38 4, 56 4 C 70 4, 72 16, 62 16 C 54 16, 56 8, 66 9 C 84 11, 96 12, 114 12" {...draw} />
      <motion.path d="M232 12 C 210 12, 202 4, 184 4 C 170 4, 168 16, 178 16 C 186 16, 184 8, 174 9 C 156 11, 144 12, 126 12" {...draw} />
      <motion.path d="M120 5 L125 12 L120 19 L115 12 Z" fill="currentColor" initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 0.5 }} style={{ transformOrigin: "120px 12px" }} />
    </svg>
  );
}

export function Corner({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" className={`h-14 w-14 ${className}`} style={style} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden>
      <path d="M2 62 V20 C2 10 10 2 20 2 H62" />
      <path d="M10 62 V26 C10 17 17 10 26 10 H62" opacity=".5" />
      <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" />
      <path d="M20 20 C 28 28, 34 22, 30 16 C 26 12, 20 14, 22 20" opacity=".7" />
    </svg>
  );
}
