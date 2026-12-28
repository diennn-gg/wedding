"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 1000);
  return () => clearInterval(t);
};

const parts = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    ["Ngày", Math.floor(s / 86400)], ["Giờ", Math.floor((s % 86400) / 3600)],
    ["Phút", Math.floor((s % 3600) / 60)], ["Giây", s % 60],
  ] as const;
};

function Num({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1.1em] overflow-hidden align-top">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value} className="inline-block" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>{value}</motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown({ target }: { target: string }) {
  const now = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 1000) * 1000, () => null);
  const diff = now === null ? null : new Date(target).getTime() - now;
  if (diff !== null && diff <= 0) return <p className="f-head text-center text-2xl">Hôm nay là ngày cưới! 💍</p>;
  return (
    <div className="mx-auto grid max-w-md grid-cols-4 gap-2 sm:gap-3">
      {parts(diff ?? 0).map(([label, n], i) => (
        <div key={label} className="card relative overflow-hidden py-4 text-center">
          <p className="f-head accent text-3xl md:text-4xl"><Num value={diff === null ? "--" : String(n).padStart(2, "0")} /></p>
          <p className="muted text-[11px] uppercase tracking-wider">{label}</p>
          {i < 3 && <span className="absolute right-0 top-1/2 h-6 w-px -translate-y-1/2 opacity-20" style={{ background: "var(--ink)" }} />}
        </div>
      ))}
    </div>
  );
}
