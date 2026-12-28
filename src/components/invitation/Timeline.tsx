"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { StoryItem } from "@/types";

/* eslint-disable @next/next/no-img-element */
export default function Timeline({ items }: { items: StoryItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <ol ref={ref} className="relative mx-auto max-w-4xl">
      <span className="absolute bottom-0 left-4 top-0 w-px opacity-20 md:left-1/2" style={{ background: "var(--ink)" }} aria-hidden />
      <motion.span style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-[2px] origin-top md:left-1/2 md:-translate-x-px" aria-hidden>
        <span className="block h-full w-full" style={{ background: "var(--accent)" }} />
      </motion.span>
      {items.map((it, i) => {
        const left = i % 2 === 0;
        return (
          <li key={it.id} className="relative pb-16 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span className="absolute left-4 top-2 z-10 -translate-x-1/2 md:left-1/2" aria-hidden>
              <span className="ping-ring absolute inset-0 rounded-full" style={{ background: "var(--accent)", opacity: 0.4 }} />
              <span className="relative block h-4 w-4 rounded-full border-4 border-white" style={{ background: "var(--accent)", boxShadow: "0 0 0 1px var(--accent)" }} />
            </span>
            <motion.div initial={{ opacity: 0, x: left ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}>
              {it.date_label && <p className="f-script accent text-4xl">{it.date_label}</p>}
              <h3 className="f-head text-2xl font-semibold md:text-3xl">{it.title}</h3>
              {it.content && <p className="muted mt-2 whitespace-pre-line leading-relaxed">{it.content}</p>}
              {it.image_url && (
                <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.1, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
                  className="mt-5 overflow-hidden" style={{ borderRadius: "var(--radius)" }}>
                  <img src={it.image_url} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" />
                </motion.div>
              )}
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
