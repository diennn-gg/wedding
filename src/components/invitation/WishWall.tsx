"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WishForm } from "./Forms";

export interface WishCard { id: string; name: string; message: string; ago: string }

const initials = (n: string) => n.trim().split(/\s+/).slice(-2).map((w) => w[0]?.toUpperCase()).join("");

function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full text-xs font-semibold" style={{ width: size, height: size, background: "var(--accent)", color: "var(--on-accent)" }}>{initials(name)}</span>
  );
}

function MarqueeRow({ wishes, reverse }: { wishes: WishCard[]; reverse?: boolean }) {
  const list = [...wishes, ...wishes];
  return (
    <div className="marquee-mask marquee-wrap overflow-hidden py-2">
      <div className={`marquee ${reverse ? "rev" : ""}`}>
        {list.map((w, i) => (
          <article key={`${w.id}-${i}`} className="card flex w-72 shrink-0 flex-col gap-3 p-5 md:w-80" aria-hidden={i >= wishes.length}>
            <p className="line-clamp-3 flex-1 text-sm leading-relaxed">{w.message}</p>
            <div className="flex items-center gap-3">
              <Avatar name={w.name} size={32} />
              <div className="min-w-0"><p className="f-head truncate leading-tight">{w.name}</p><p className="muted text-[11px]">{w.ago}</p></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function WishFeatured({ wishes }: { wishes: WishCard[] }) {
  const n = wishes.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  if (n === 0) return <p className="f-head muted p-8 text-center text-xl italic">Hãy là người đầu tiên gửi lời chúc đến cô dâu chú rể 💕</p>;
  const w = wishes[i];
  return (
    <div className="relative mx-auto max-w-3xl px-4 text-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span className="f-script accent pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 text-[9rem] leading-none opacity-15" aria-hidden>“</span>
      <div className="relative min-h-[16rem] md:min-h-[14rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={w.id} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6 pt-14">
            <blockquote className="f-head line-clamp-6 text-2xl font-light italic leading-relaxed md:text-4xl">{w.message}</blockquote>
            <figcaption className="flex items-center gap-3">
              <Avatar name={w.name} size={44} />
              <span className="text-left"><span className="f-script accent block text-3xl leading-none">{w.name}</span><span className="muted text-xs">{w.ago}</span></span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {n > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <button aria-label="Lời chúc trước" onClick={() => setI((i - 1 + n) % n)} className="btn-line flex h-9 w-9 items-center justify-center !rounded-full">‹</button>
          <div className="flex gap-2">
            {wishes.map((x, k) => (
              <button key={x.id} aria-label={`Lời chúc ${k + 1}`} onClick={() => setI(k)} className="h-2 rounded-full transition-all" style={{ width: k === i ? 28 : 8, background: "var(--accent)", opacity: k === i ? 1 : 0.25 }} />
            ))}
          </div>
          <button aria-label="Lời chúc sau" onClick={() => setI((i + 1) % n)} className="btn-line flex h-9 w-9 items-center justify-center !rounded-full">›</button>
        </div>
      )}
    </div>
  );
}

export function WishMarquee({ wishes }: { wishes: WishCard[] }) {
  const n = wishes.length;
  if (n === 0) return null;
  const half = Math.ceil(n / 2);
  return (
    <div className="space-y-2">
      <MarqueeRow wishes={wishes.slice(0, half)} />
      {n > 1 && <MarqueeRow wishes={n > 3 ? wishes.slice(half) : wishes} reverse />}
      <p className="muted pt-2 text-center text-sm">{n} lời chúc đã được gửi</p>
    </div>
  );
}

export default function WishSection({ siteSlug, wishes, guestName }: { siteSlug: string; wishes: WishCard[]; guestName?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <WishFeatured wishes={wishes} />
      {wishes.length > 0 && <div className="-mx-5 mt-14 md:-mx-10"><WishMarquee wishes={wishes} /></div>}
      <div className="mt-10 text-center">
        <button onClick={() => setOpen(true)} className="btn-solid px-10 py-3.5 tracking-wide">Viết lời chúc</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
            <motion.div initial={{ y: 60, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Gửi lời chúc" className="relative my-auto w-full max-w-lg">
              <button aria-label="Đóng" onClick={() => setOpen(false)} className="absolute -top-2 right-1 z-20 p-2 text-3xl leading-none text-neutral-500 hover:text-neutral-900">×</button>
              <WishForm siteSlug={siteSlug} guestName={guestName} onClose={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
