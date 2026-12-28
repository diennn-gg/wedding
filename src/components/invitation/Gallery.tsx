"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Photo } from "@/types";

/* eslint-disable @next/next/no-img-element */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const n = photos.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {photos.map((p, i) => (
          <motion.button key={p.id} onClick={() => setIdx(i)} aria-label={`Xem ảnh ${i + 1}`}
            initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative mb-3 block w-full overflow-hidden md:mb-4" style={{ borderRadius: "var(--radius)" }}>
            <img src={p.url} alt={p.caption ?? ""} loading="lazy" className="w-full transition duration-700 group-hover:scale-110" />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
              <span className="text-xs text-white">{p.caption || "Phóng to"}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {idx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex flex-col bg-black/95" onClick={() => setIdx(null)}>
            <div className="flex items-center justify-between p-4 text-white/80" onClick={(e) => e.stopPropagation()}>
              <span className="text-sm">{idx + 1} / {n}</span>
              <button aria-label="Đóng" className="p-2 text-3xl leading-none" onClick={() => setIdx(null)}>×</button>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img key={idx} src={photos[idx].url} alt={photos[idx].caption ?? ""}
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
                  onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1); }}
                  onClick={(e) => e.stopPropagation()} className="max-h-[78vh] max-w-[96vw] cursor-grab object-contain select-none" />
              </AnimatePresence>
              <button aria-label="Trước" className="absolute left-2 p-3 text-5xl text-white/80 hover:text-white" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button aria-label="Sau" className="absolute right-2 p-3 text-5xl text-white/80 hover:text-white" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
            </div>
            <div className="flex gap-2 overflow-x-auto p-3" onClick={(e) => e.stopPropagation()}>
              {photos.map((p, i) => (
                <button key={p.id} onClick={() => setIdx(i)} className={`h-14 w-14 shrink-0 overflow-hidden rounded transition ${i === idx ? "opacity-100 ring-2 ring-white" : "opacity-50 hover:opacity-90"}`}>
                  <img src={p.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
