"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* eslint-disable @next/next/no-img-element */
export default function Band({ src, quote, by }: { src: string; quote: string; by: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 text-center text-white">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[15%] h-[130%]"><img src={src} alt="" loading="lazy" className="h-full w-full object-cover" /></motion.div>
      <div className="absolute inset-0 bg-black/45" />
      <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="relative max-w-3xl">
        <span className="f-script text-7xl leading-none opacity-70">“</span>
        <p className="f-head -mt-6 text-2xl font-light italic leading-relaxed md:text-4xl">{quote}</p>
        <footer className="f-script mt-6 text-3xl">{by}</footer>
      </motion.blockquote>
    </section>
  );
}
