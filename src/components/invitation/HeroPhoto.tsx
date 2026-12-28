"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* eslint-disable @next/next/no-img-element */
export default function HeroPhoto({ src, position = "object-top", parallax = true }: { src: string | null; position?: string; parallax?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", parallax ? "10%" : "0%"]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[15%] h-[130%] will-change-transform">
        {src ? (
          <img src={src} alt="" className={`kenburns h-full w-full object-cover ${position}`} />
        ) : (
          <div className="h-full w-full" style={{ background: "linear-gradient(160deg, var(--paper), var(--accent))" }} />
        )}
      </motion.div>
    </div>
  );
}
