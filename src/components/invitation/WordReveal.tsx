"use client";

import { motion } from "framer-motion";

/** Word-level blur/slide-in. Per-word (not per-letter) so connected script fonts keep their joins. */
export default function WordReveal({ text, className, delay = 0, stagger = 0.14, inView = false }: {
  text: string; className?: string; delay?: number; stagger?: number; inView?: boolean;
}) {
  const words = text.split(" ");
  const anim = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span key={i} className="inline-block"
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          {...(inView ? { whileInView: anim, viewport: { once: true } } : { animate: anim })}
          transition={{ duration: 1.1, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}>
          {w}{i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
