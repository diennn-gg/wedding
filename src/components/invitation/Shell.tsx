"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Doors, { DOORS_MS } from "./cover/Doors";
import { IconNote } from "./Icons";
import Petals from "./Petals";
import ScrollUI, { type DockItem } from "./ScrollUI";

interface Props {
  groom: string; bride: string; dateLabel: string; guestName?: string;
  heroImage: string | null; coverImage: string | null; musicUrl: string | null; dock: DockItem[]; children: React.ReactNode;
}

export default function Shell({ groom, bride, dateLabel, guestName, heroImage, coverImage, musicUrl, dock, children }: Props) {
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const openInvitation = () => {
    setOpening(true);
    setTimeout(() => setOpen(true), DOORS_MS);
    // Autoplay is only allowed after this user gesture.
    audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else { a.pause(); setPlaying(false); }
  };

  return (
    <>
      {musicUrl && <audio ref={audio} src={musicUrl} loop preload="auto" />}
      <AnimatePresence>
        {!open && (
          <motion.section key="cover" exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 text-center text-white"
            style={{ background: "var(--cv2)" }}>
            {(coverImage ?? heroImage) && <img src={(coverImage ?? heroImage)!} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_15%]" style={{ filter: "blur(2px) brightness(.9) saturate(1.1)" }} />}
            <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,.35) 100%)" }} aria-hidden />
            <Petals />

            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="relative">
              <Doors groom={groom} bride={bride} dateLabel={dateLabel} guestName={guestName} heroImage={heroImage} opening={opening} onOpen={openInvitation} />
            </motion.div>

            <motion.p animate={{ opacity: opening ? 0 : 0.85 }} transition={{ delay: opening ? 0 : 1.6, duration: 0.8 }} className="relative mt-10 text-[11px] uppercase tracking-[0.35em]">
              Chạm vào con dấu để mở thiệp
            </motion.p>
          </motion.section>
        )}
      </AnimatePresence>
      {children}
      {open && <Petals />}
      {open && <ScrollUI items={dock} />}
      {open && musicUrl && (
        <button onClick={toggle} aria-label={playing ? "Tắt nhạc" : "Bật nhạc"}
          className="fixed right-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 shadow-lg backdrop-blur accent">
          <span className={playing ? "inline-block animate-spin [animation-duration:4s]" : "opacity-60"}><IconNote /></span>
        </button>
      )}
    </>
  );
}
