"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

export interface DockItem { id: string; label: string; icon: React.ReactNode }

export default function ScrollUI({ items }: { items: DockItem[] }) {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [show, setShow] = useState(false);
  const [active, setActive] = useState("");
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 320));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left" aria-hidden>
        <div className="h-full w-full" style={{ background: "var(--accent)" }} />
      </motion.div>
      <AnimatePresence>
        {show && (
          <motion.nav initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full border border-white/60 bg-white/80 p-1.5 shadow-xl backdrop-blur-md">
            {items.map((i) => (
              <a key={i.id} href={`#${i.id}`} aria-label={i.label} title={i.label}
                className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors md:h-10 md:w-auto md:gap-2 md:px-4"
                style={{ color: active === i.id ? "var(--on-accent)" : "var(--ink)" }}>
                {active === i.id && <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-full" style={{ background: "var(--accent)" }} transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <span className="relative">{i.icon}</span>
                {active === i.id && <span className="relative hidden whitespace-nowrap text-sm md:inline">{i.label}</span>}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
