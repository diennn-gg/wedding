"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconHeart, IconMail } from "./Icons";

/* eslint-disable @next/next/no-img-element */
async function post(url: string, body: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return null;
    return (await res.json().catch(() => null))?.error ?? "Có lỗi xảy ra, vui lòng thử lại.";
  } catch {
    return "Không kết nối được, vui lòng thử lại.";
  }
}

function FloatInput({ label, textarea, counter, ...p }: { label: string; textarea?: boolean; counter?: number } & React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls = "peer field !pt-6 !pb-2 placeholder-transparent";
  return (
    <div className="relative">
      {textarea
        ? <textarea {...(p as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} placeholder=" " rows={4} className={`${cls} resize-none`} />
        : <input {...(p as React.InputHTMLAttributes<HTMLInputElement>)} placeholder=" " className={cls} />}
      <label className="pointer-events-none absolute left-4 top-2 origin-left text-[11px] uppercase tracking-wider muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:!top-2 peer-focus:!text-[11px] peer-focus:!uppercase peer-focus:!tracking-wider peer-focus:text-[var(--accent)]">{label}</label>
      {counter !== undefined && <span className="absolute bottom-2 right-3 text-[11px] muted">{counter}/{p.maxLength}</span>}
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20 accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <motion.circle cx="26" cy="26" r="23" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
      <motion.path d="M15 27 l8 8 l15 -17" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
    </svg>
  );
}

function Burst() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <motion.span key={i} className="absolute left-1/2 top-[34%] text-lg accent" initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: Math.round(Math.cos(a) * 130), y: Math.round(Math.sin(a) * 110), opacity: 0, scale: 1.2, rotate: i * 30 }}
            transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}>♥</motion.span>
        );
      })}
    </div>
  );
}

function Success({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="relative space-y-4 py-10 text-center">
      <Burst />
      <Check />
      <h3 className="f-script accent text-5xl">{title}</h3>
      <p className="muted mx-auto max-w-xs leading-relaxed">{children}</p>
    </motion.div>
  );
}

function Submit({ busy, children }: { busy: boolean; children: React.ReactNode }) {
  return (
    <button disabled={busy} className="btn-solid flex w-full items-center justify-center gap-2 py-3.5 tracking-wide disabled:opacity-60">
      {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {busy ? "Đang gửi…" : children}
    </button>
  );
}

export interface RsvpEvent { title: string; when: string; where: string }

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] muted">
        <span className="f-head accent text-xl tracking-normal">{n}</span>{title}<span className="h-px flex-1" style={{ background: "var(--line)" }} />
      </p>
      {children}
    </div>
  );
}

export function RsvpForm({ siteSlug, guestSlug, guestName, dateLabel, photo, events = [] }: {
  siteSlug: string; guestSlug?: string; guestName?: string; dateLabel?: string; photo?: string | null; events?: RsvpEvent[];
}) {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [size, setSize] = useState(1);
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(guestName ?? "");

  const tile = (v: boolean, title: string, sub: string, icon: React.ReactNode) => {
    const on = attending === v;
    return (
      <button type="button" role="radio" aria-checked={on} onClick={() => setAttending(v)}
        className="relative flex flex-col items-center gap-1 rounded-2xl border-2 px-3 py-5 text-center transition-all hover:-translate-y-0.5"
        style={{ borderColor: on ? "var(--accent)" : "var(--line)", background: on ? "color-mix(in srgb, var(--accent) 9%, transparent)" : "transparent" }}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full transition-colors" style={{ background: on ? "var(--accent)" : "color-mix(in srgb, var(--accent) 10%, transparent)", color: on ? "var(--on-accent)" : "var(--accent)" }}>{icon}</span>
        <span className="f-head text-lg font-semibold">{title}</span>
        <span className="muted text-xs">{sub}</span>
        {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full text-[11px]" style={{ background: "var(--accent)", color: "var(--on-accent)" }}>✓</motion.span>}
      </button>
    );
  };

  return (
    <div className="card relative grid overflow-hidden md:grid-cols-5" style={{ transform: "none" }}>
      {/* left: photo + what you are replying to */}
      <div className="relative min-h-[16rem] md:col-span-2 md:min-h-full">
        {photo ? <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0" style={{ background: "var(--accent)" }} />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
        <div className="relative flex h-full flex-col justify-end gap-4 p-6 text-white md:p-8">
          <p className="f-script text-4xl leading-tight md:text-5xl">Sự hiện diện của bạn là niềm vinh hạnh của chúng mình</p>
          {events.length > 0 && (
            <ul className="space-y-2 border-t border-white/30 pt-4 text-sm">
              {events.map((e) => (
                <li key={e.title} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" /><span><b className="font-medium">{e.title}</b> · {e.when}<br /><span className="text-white/70">{e.where}</span></span></li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* perforation */}
      <div className="relative md:col-span-3">
        <span className="absolute -left-px top-0 hidden h-full border-l-2 border-dashed md:block" style={{ borderColor: "var(--line)" }} aria-hidden />
        <span className="absolute -left-3 -top-3 hidden h-6 w-6 rounded-full md:block" style={{ background: "var(--paper, var(--bg))" }} aria-hidden />
        <span className="absolute -bottom-3 -left-3 hidden h-6 w-6 rounded-full md:block" style={{ background: "var(--paper, var(--bg))" }} aria-hidden />
        <span className="absolute right-5 top-5 z-10 rotate-6 border-2 border-dashed px-2 py-3 text-center text-[9px] uppercase leading-tight tracking-widest accent opacity-80" style={{ borderColor: "var(--accent)" }} aria-hidden>
          <IconHeart /><span className="mt-1 block">Thiệp<br />hồi âm</span>
        </span>

        <AnimatePresence mode="wait" initial={false}>
          {state === "done" ? (
            <motion.div key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex h-full min-h-[24rem] flex-col items-center justify-center gap-5 p-8 text-center">
              <Burst />
              <motion.div initial={{ scale: 2.4, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.2 }}
                className="rounded-md border-4 px-6 py-2 text-3xl font-bold uppercase tracking-[0.2em] accent" style={{ borderColor: "var(--accent)" }}>Đã nhận</motion.div>
              <h3 className="f-script accent text-5xl">{attending ? "Hẹn gặp bạn!" : "Cảm ơn bạn!"}</h3>
              <p className="muted max-w-xs leading-relaxed">
                {attending ? `Chúng mình đã ghi nhận ${size} khách${dateLabel ? ` cho ngày ${dateLabel}` : ""}. Rất mong được đón tiếp bạn.` : "Tiếc là bạn không đến được. Chúng mình vẫn rất biết ơn tấm lòng của bạn."}
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" exit={{ opacity: 0, y: -10 }} className="space-y-7 p-6 pt-8 md:p-10" onSubmit={async (e) => {
              e.preventDefault();
              if (attending === null) { setError("Bạn vui lòng chọn sẽ đến hay không nhé."); return; }
              const f = new FormData(e.currentTarget);
              setState("sending"); setError(null);
              const err = await post("/api/rsvp", { name, attending, party_size: attending ? size : 1, message: msg, website: f.get("website"), guest_slug: guestSlug, site_slug: siteSlug });
              if (err) { setError(err); setState("idle"); } else setState("done");
            }}>
              <div className="pr-20">
                <p className="f-script accent text-5xl leading-none">Bạn sẽ đến chứ?</p>
                <p className="muted mt-2 text-sm">Phản hồi giúp chúng mình chuẩn bị chu đáo nhất.</p>
              </div>

              <Step n="01" title="Bạn là ai">
                <FloatInput label="Tên của bạn" name="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
              </Step>

              <Step n="02" title="Phản hồi của bạn">
                <div className="grid grid-cols-2 gap-3" role="radiogroup">
                  {tile(true, "Mình sẽ đến", "Rất mong gặp bạn", <IconHeart />)}
                  {tile(false, "Tiếc quá, mình bận", "Gửi lời chúc từ xa", <IconMail />)}
                </div>
              </Step>

              <AnimatePresence initial={false}>
                {attending && (
                  <motion.div key="seats" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="-mx-1 overflow-hidden px-1">
                    <Step n="03" title="Số người tham dự">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {Array.from({ length: 8 }, (_, i) => (
                          <button type="button" key={i} aria-label={`${i + 1} người`} onClick={() => setSize(i + 1)} className="transition-transform hover:-translate-y-1" style={{ color: i < size ? "var(--accent)" : "var(--line)" }}>
                            <svg width="34" height="34" viewBox="0 0 24 24" fill={i < size ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>
                          </button>
                        ))}
                        <span className="f-head accent ml-2 text-2xl">{size} <span className="muted text-sm">người</span></span>
                      </div>
                    </Step>
                  </motion.div>
                )}
              </AnimatePresence>

              <Step n={attending ? "04" : "03"} title="Lời nhắn">
                <FloatInput label="Gửi lời nhắn đến cô dâu chú rể (không bắt buộc)" textarea maxLength={1000} value={msg} onChange={(e) => setMsg(e.target.value)} counter={msg.length} />
              </Step>

              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
              <Submit busy={state === "sending"}>Gửi thiệp hồi âm</Submit>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const SUGGESTIONS = ["Trăm năm hạnh phúc 💕", "Sớm có tin vui nhé!", "Mãi bên nhau bạc đầu 🥂", "Luôn yêu thương nhau"];

export function WishForm({ siteSlug, guestName, onClose }: { siteSlug: string; guestName?: string; onClose?: () => void }) {
  const [name, setName] = useState(guestName ?? "");
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="notebook relative overflow-hidden rounded-md shadow-xl" style={{ transform: "rotate(-0.6deg)" }}>
      <span className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 flex w-10 flex-col justify-around py-10" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="mx-auto h-4 w-4 rounded-full" style={{ background: "var(--bg)", boxShadow: "inset 1px 2px 3px rgba(0,0,0,.35)" }} />)}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <div key="ok" className="pb-6 pl-14 pr-4"><Success title="Cảm ơn bạn!">Trang giấy của bạn đã được gửi và sẽ được đăng lên sổ lưu bút sau khi duyệt. 💕</Success>{onClose && <button onClick={onClose} className="btn-line mx-auto block px-8 py-2 text-sm">Đóng</button>}</div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0 }} className="relative space-y-3 py-7 pl-16 pr-6 md:pr-8" onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setState("sending"); setError(null);
            const err = await post("/api/wish", { name, message: msg, website: f.get("website"), site_slug: siteSlug });
            if (err) { setError(err); setState("idle"); } else setState("done");
          }}>
            <div>
              <p className="f-script accent text-4xl leading-none md:text-5xl">Gửi lời chúc</p>
              <p className="f-hand mt-1 text-lg text-neutral-500">Viết vài dòng thật lòng cho đôi mình nhé…</p>
            </div>
            <label className="f-hand flex items-baseline gap-2 text-xl text-neutral-600">
              <span className="shrink-0">Người gửi:</span>
              <input name="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="tên của bạn"
                className="f-hand w-full border-0 border-b border-dashed bg-transparent px-1 text-2xl text-neutral-800 outline-none placeholder:text-neutral-300 focus:border-solid" style={{ borderColor: "var(--accent)" }} />
            </label>
            <div className="relative">
              <textarea required maxLength={1000} value={msg} onChange={(e) => setMsg(e.target.value)} rows={6} placeholder="Chúc hai bạn…"
                className="ruled f-hand w-full resize-none border-0 bg-transparent px-1 text-2xl text-neutral-800 outline-none placeholder:text-neutral-300" />
              <span className="absolute bottom-0 right-1 text-[11px] text-neutral-400">{msg.length}/1000</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((x) => (
                <button type="button" key={x} onClick={() => setMsg(x)} className="f-hand rounded-md bg-black/5 px-3 py-0.5 text-lg text-neutral-600 transition hover:-translate-y-0.5 hover:bg-black/10">{x}</button>
              ))}
            </div>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
            <div className="flex items-center justify-end gap-4 pt-2">
              <p className="f-hand text-xl text-neutral-500">{state === "sending" ? "Đang niêm phong…" : "Niêm phong & gửi"}</p>
              <button disabled={state === "sending"} aria-label="Gửi lời chúc" className="seal flex h-16 w-16 items-center justify-center text-white disabled:opacity-60"><IconHeart /></button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
