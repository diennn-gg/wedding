"use client";

import { motion } from "framer-motion";
import { CardArt, GOLD, PAPER, Seal, Sparks, gold, initial, type CoverProps } from "./shared";

export const DOORS_MS = 900;

function Door({ side, opening, art }: { side: "left" | "right"; opening: boolean; art: React.ReactNode }) {
  const left = side === "left";
  return (
    <motion.div className="absolute top-0 z-30 h-full w-1/2" style={{ [left ? "left" : "right"]: 0, transformOrigin: left ? "left center" : "right center", transformStyle: "preserve-3d" }}
      animate={{ rotateY: opening ? (left ? -115 : 115) : 0 }} transition={{ duration: 0.8, delay: 0.05, ease: [0.65, 0, 0.35, 1] }}>
      <div className="absolute inset-0 overflow-hidden" style={{ background: PAPER, backfaceVisibility: "hidden", boxShadow: "inset 0 0 40px rgba(120,90,40,.18)" }}>
        <div className="absolute top-0 h-full w-[200%]" style={{ [left ? "left" : "right"]: 0 }}>{art}</div>
        <span className="absolute inset-y-0 w-[6%]" style={{ [left ? "right" : "left"]: 0, background: `linear-gradient(${left ? "270deg" : "90deg"}, rgba(0,0,0,.18), transparent)` }} aria-hidden />
      </div>
      <div className="env-lining absolute inset-0" style={{ backgroundColor: "var(--lining)", backfaceVisibility: "hidden", transform: "rotateY(180deg)", boxShadow: "inset 0 0 30px rgba(0,0,0,.25)" }} />
    </motion.div>
  );
}

export default function Doors(p: CoverProps) {
  const { groom, bride, dateLabel, heroImage, opening } = p;
  const art = <CardArt groom={groom} bride={bride} dateLabel={dateLabel} guestName={p.guestName} />;
  return (
    <motion.div className={opening ? "" : "float-y"} animate={opening ? { scale: 1.7, opacity: 0 } : { scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, delay: opening ? 0.4 : 0, ease: [0.4, 0, 0.2, 1] }}>
      <div className="relative aspect-[4/5] w-[min(80vw,50vh)] md:w-[min(90vw,50vh)]" style={{ perspective: 2000, containerType: "inline-size" }}>
        <div className="absolute -bottom-6 left-[6%] right-[6%] h-8 rounded-[50%] bg-black/60 blur-2xl" aria-hidden />
        <div className="absolute inset-0 z-10 overflow-hidden bg-black" style={{ boxShadow: "0 20px 50px -10px rgba(0,0,0,.6)" }}>
          {heroImage && (
            <motion.img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
              initial={{ scale: 1.25 }} animate={opening ? { scale: 1 } : { scale: 1.25 }} transition={{ duration: 1, delay: 0.05, ease: "easeOut" }} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
          <span className="pointer-events-none absolute inset-[3cqw]" style={gold(1)} aria-hidden />
          <div className="absolute inset-x-0 bottom-[8cqw] text-center text-white" style={{ textShadow: "0 2px 12px rgba(0,0,0,.5)" }}>
            <p className="f-label text-[2.3cqw] uppercase tracking-[0.4em] opacity-90">Save the date</p>
            <p className="f-script text-[9cqw] leading-tight">{groom} <span className="text-[5.5cqw]">&amp;</span> {bride}</p>
            {dateLabel && <p className="f-head text-[3.2cqw] uppercase tracking-[0.3em]">{dateLabel}</p>}
          </div>
        </div>
        <Door side="left" opening={opening} art={art} />
        <Door side="right" opening={opening} art={art} />
        <motion.span className="pointer-events-none absolute inset-y-0 left-1/2 z-[35] w-px" style={{ background: GOLD }} animate={{ opacity: opening ? 0 : 0.8 }} aria-hidden />
        {opening && <Sparks top="87%" />}
        <Seal opening={opening} onOpen={p.onOpen} className="bottom-[5cqw] left-1/2 h-[17cqw] w-[17cqw] -translate-x-1/2">
          <span className="f-script text-[6cqw] leading-none">{initial(groom)}{initial(bride)}</span>
        </Seal>
      </div>
    </motion.div>
  );
}
