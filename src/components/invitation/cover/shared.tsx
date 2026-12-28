"use client";

import { motion } from "framer-motion";
import { Corner, Flourish } from "../Ornament";

export interface CoverProps {
  groom: string; bride: string; dateLabel: string; guestName?: string;
  heroImage: string | null; opening: boolean; onOpen: () => void;
}

export const INK = "#4a3b2a";
export const GOLD = "linear-gradient(90deg, #a8873f, #e6c982 50%, #a8873f)";
export const gold = (w = 1) => ({ border: `${w}px solid #c9a45c` });
export const mix = (c: string, a: number, other: string) => `color-mix(in srgb, ${c} ${a}%, ${other})`;
export const PAPER = `var(--noise), linear-gradient(160deg, ${mix("var(--env)", 94, "#fff")}, var(--env) 55%, ${mix("var(--env)", 90, "#000")})`;
export const initial = (n: string) => [...(n.trim().split(/\s+/).pop() ?? "")][0]?.toUpperCase() ?? "";

/** Gold sparks that burst from the seal when the invitation is opened. */
export function Sparks({ top }: { top: string }) {
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <motion.span key={i} className="pointer-events-none absolute left-1/2 z-50 h-[1.4cqw] w-[1.4cqw] rounded-full" style={{ top, background: "#f0d58a", boxShadow: "0 0 8px #f0d58a" }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.round(Math.cos(a) * 170), y: Math.round(Math.sin(a) * 170), opacity: 0, scale: 0.2 }} transition={{ duration: 1.1, ease: "easeOut" }} aria-hidden />
        );
      })}
    </>
  );
}

/** The printed ivory face of the portrait card. */
export function CardArt({ groom, bride, dateLabel, guestName }: Pick<CoverProps, "groom" | "bride" | "dateLabel" | "guestName">) {
  return (
    <div className="absolute inset-0 flex flex-col items-center px-[9cqw] pb-[24cqw] pt-[9cqw] text-center" style={{ color: INK }}>
      <span className="pointer-events-none absolute inset-[3.2cqw]" style={gold(1)} aria-hidden />
      <span className="pointer-events-none absolute inset-[4.6cqw]" style={{ ...gold(1), opacity: 0.45 }} aria-hidden />
      <Corner className="absolute left-[4cqw] top-[4cqw] !h-[13cqw] !w-[13cqw]" style={{ color: "#c9a45c" }} />
      <Corner className="absolute right-[4cqw] top-[4cqw] !h-[13cqw] !w-[13cqw] -scale-x-100" style={{ color: "#c9a45c" }} />
      <Corner className="absolute bottom-[4cqw] left-[4cqw] !h-[13cqw] !w-[13cqw] -scale-y-100" style={{ color: "#c9a45c" }} />
      <Corner className="absolute bottom-[4cqw] right-[4cqw] !h-[13cqw] !w-[13cqw] -scale-100" style={{ color: "#c9a45c" }} />
      <span className="f-label mt-[3cqw] text-[2.6cqw] uppercase tracking-[0.45em]" style={{ color: "#a8873f" }}>Thiệp cưới</span>
      <span className="my-[2.2cqw] flex h-[13cqw] w-[13cqw] items-center justify-center rounded-full" style={gold(1)}>
        <span className="f-script text-[6.4cqw] leading-none" style={{ color: "#a8873f" }}>{initial(groom)}&amp;{initial(bride)}</span>
      </span>
      <p className="f-script text-[12.5cqw] leading-[1.02]" style={{ color: "var(--accent)" }}>{groom}</p>
      <p className="f-script text-[7cqw] leading-none" style={{ color: "#a8873f" }}>&amp;</p>
      <p className="f-script text-[12.5cqw] leading-[1.02]" style={{ color: "var(--accent)" }}>{bride}</p>
      <Flourish className="!h-[4cqw] !w-[42cqw] my-[2.4cqw]" style={{ color: "#c9a45c" }} />
      {dateLabel && <p className="f-head text-[3.8cqw] uppercase tracking-[0.3em]">{dateLabel}</p>}
      <div className="mt-auto">
        <p className="f-label text-[2.3cqw] uppercase tracking-[0.35em] opacity-70">Trân trọng kính mời</p>
        <p className="f-script text-[7.5cqw] leading-tight">{guestName ?? "Quý khách"}</p>
      </div>
    </div>
  );
}

export function Seal({ opening, onOpen, className, children }: { opening: boolean; onOpen: () => void; className: string; children: React.ReactNode }) {
  return (
    <motion.button onClick={onOpen} disabled={opening} aria-label="Mở thiệp" className={`seal absolute z-40 flex items-center justify-center text-white ${className}`}
      animate={opening ? { scale: 1.6, opacity: 0 } : { scale: 1, opacity: 1 }} transition={{ duration: 0.45 }}>
      <span className="ping-ring absolute inset-0 rounded-full" style={{ boxShadow: "0 0 0 2px rgba(255,255,255,.5)" }} aria-hidden />
      {children}
    </motion.button>
  );
}
