import { dateParts, fmtLongDate } from "@/lib/data";
import type { SiteSettings } from "@/types";
import HeroPhoto from "./HeroPhoto";
import Reveal from "./Reveal";
import WordReveal from "./WordReveal";

function Photo({ src, position = "object-top" }: { src: string | null; position?: string }) {
  return <HeroPhoto src={src} position={position} />;
}

function ScrollCue() {
  return (
    <div className="float-y absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80" aria-hidden>
      <svg width="22" height="32" viewBox="0 0 22 32" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="1" width="20" height="30" rx="10" /><path d="M11 8v6" strokeLinecap="round" /></svg>
    </div>
  );
}

const DateStr = ({ iso, className = "" }: { iso: string | null; className?: string }) =>
  iso ? <p className={className}>{fmtLongDate(iso)}</p> : null;

/* ---------------- Trang Thơ Trắng ---------------- */
function TrangTho({ s }: { s: SiteSettings }) {
  return (
    <section className="relative bg-white lg:grid lg:grid-cols-2 lg:min-h-screen">
      <div className="relative h-[88vh] min-h-[520px] lg:h-auto lg:order-2 overflow-hidden">
        <Photo src={s.hero_image_url} position="object-[36%_20%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/80 to-transparent lg:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-white to-transparent lg:block" />
        <p className="f-script absolute left-5 top-5 text-5xl lg:hidden">Save The Date</p>
      </div>
      <div className="relative -mt-44 px-6 pb-10 text-center lg:order-1 lg:mt-0 lg:flex lg:flex-col lg:items-center lg:justify-center lg:pb-0">
        <Reveal>
          <p className="f-script hidden text-6xl lg:block lg:mb-8">Save The Date</p>
          <h1 className="f-script text-6xl leading-[1.1] md:text-7xl lg:text-8xl">
            <WordReveal text={s.groom_name} inView />
            <span className="block text-4xl md:text-5xl my-1 muted">&amp;</span>
            <WordReveal text={s.bride_name} inView delay={0.3} />
          </h1>
          <DateStr iso={s.wedding_date} className="mt-6 f-label text-xs uppercase tracking-[0.3em] muted" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Nhật Báo Tình Yêu ---------------- */
function NhatBao({ s }: { s: SiteSettings }) {
  const dp = s.wedding_date ? dateParts(s.wedding_date) : null;
  return (
    <section className="px-5 pt-6 pb-12 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="f-label flex justify-between text-[11px] font-bold uppercase tracking-widest md:text-sm">
          <span>Số đặc biệt · Năm thứ nhất</span><span className="hidden sm:inline">Giá: một nụ cười</span>
        </div>
        <div className="mt-2 border-t-2" style={{ borderColor: "var(--ink)" }} />
        <h2 className="f-label py-3 text-center text-3xl font-extrabold uppercase tracking-wide md:text-6xl">Nhật báo tình yêu</h2>
        <div className="border-t-4 border-double" style={{ borderColor: "var(--ink)" }} />
        {s.wedding_date && <p className="f-head py-3 text-center text-lg font-semibold md:text-xl">{fmtLongDate(s.wedding_date)}</p>}
        <div className="border-t" style={{ borderColor: "var(--ink)" }} />

        <div className="mt-8 md:grid md:grid-cols-2 md:items-center md:gap-12">
          <Reveal className="text-center">
            <span className="f-label inline-block bg-[var(--accent)] px-6 py-2 text-sm font-bold uppercase tracking-[0.2em] text-white outline outline-2 outline-offset-2" style={{ outlineColor: "var(--accent)" }}>Tin vui</span>
            <h1 className="f-script mt-5 text-6xl leading-[1.15] md:text-7xl lg:text-8xl" style={{ color: "var(--accent-2)" }}>
              {s.groom_name}
              <span className="block text-4xl my-1" style={{ color: "var(--accent)" }}>&amp;</span>
              {s.bride_name}
            </h1>
            <p className="f-label mt-5 text-lg font-bold uppercase tracking-wide md:text-xl">Chính thức về chung một nhà</p>
          </Reveal>
          <Reveal delay={0.15} className="relative mt-10 md:mt-0">
            <div className="relative aspect-[4/5] border-[6px] bg-white p-2 shadow-xl" style={{ borderColor: "#fff" }}>
              <div className="relative h-full w-full overflow-hidden"><Photo src={s.hero_image_url} position="object-center" /></div>
            </div>
            {dp && (
              <div className="f-label absolute -right-2 -top-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 bg-[#f7f0e1] text-center md:-right-6 md:h-28 md:w-28"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
                <span className="text-xl font-extrabold md:text-2xl">{dp.dd}·{dp.mm}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Hỷ sự</span>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Nâu Vàng Cổ Điển ---------------- */
function NauVang({ s }: { s: SiteSettings }) {
  return (
    <section className="relative h-[92vh] min-h-[560px] overflow-hidden text-white lg:h-screen">
      <Photo src={s.hero_image_url} position="object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/10" />
      <ScrollCue />
      <Reveal className="absolute bottom-20 left-6 right-6 md:left-16 lg:bottom-28">
        <h1 className="f-head text-5xl font-light uppercase leading-[1.05] tracking-wide sm:text-6xl lg:text-8xl">
          {s.groom_name}
          <span className="block"><span className="f-script text-[0.8em] normal-case">&amp;</span> {s.bride_name}</span>
        </h1>
      </Reveal>
    </section>
  );
}

/* ---------------- Sương Sớm Hạnh Phúc ---------------- */
function SuongSom({ s }: { s: SiteSettings }) {
  return (
    <section className="relative h-[92vh] min-h-[560px] overflow-hidden text-white lg:h-screen">
      <Photo src={s.hero_image_url} position="object-top" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/10" />
      <ScrollCue />
      <Reveal className="absolute inset-x-0 bottom-20 px-6 text-center lg:bottom-28">
        <p className="f-script text-6xl sm:text-7xl lg:text-8xl">We get married!</p>
        <h1 className="f-head mt-4 text-2xl font-medium uppercase tracking-[0.2em] sm:text-3xl lg:text-4xl">
          {s.groom_name}<br className="sm:hidden" /><span className="mx-3 f-script normal-case text-[1.3em]">&amp;</span><br className="sm:hidden" />{s.bride_name}
        </h1>
      </Reveal>
    </section>
  );
}

export function Hero({ s }: { s: SiteSettings }) {
  switch (s.template) {
    case "nhat-bao": return <NhatBao s={s} />;
    case "nau-vang": return <NauVang s={s} />;
    case "suong-som": return <SuongSom s={s} />;
    default: return <TrangTho s={s} />;
  }
}

/** Template-specific heading above the invitation text. */
export function Lead({ s, guestName }: { s: SiteSettings; guestName?: string }) {
  const iso = s.wedding_date;
  const dp = iso ? dateParts(iso) : null;
  const guest = guestName && (
    <p className="mt-4">Trân trọng kính mời<br /><span className="f-script text-4xl accent">{guestName}</span></p>
  );
  switch (s.template) {
    case "nau-vang":
      return (
        <div className="text-center">
          <h2 className="f-head text-3xl font-semibold uppercase leading-snug tracking-wide accent sm:text-4xl">Quyết định bên nhau<br />trọn đời.</h2>
          <p className="f-script mt-3 text-5xl muted">Save the date</p>
          {dp && <p className="f-head mt-2 text-5xl font-medium accent tracking-wider">{dp.dd}.{dp.mm}.{dp.y}</p>}
          {guest}
        </div>
      );
    case "suong-som":
      return (
        <div className="text-center">
          <h2 className="f-head text-2xl font-semibold uppercase tracking-wide accent sm:text-3xl">Thư mời tham dự lễ cưới</h2>
          <div className="mx-auto my-5 h-10 w-px" style={{ background: "var(--accent)" }} />
          <p className="muted">Trân trọng kính mời{guestName ? "" : " đến dự buổi lễ cưới của"}</p>
          {guestName && <p className="f-script mt-1 text-4xl accent">{guestName}</p>}
          {guestName && <p className="muted mt-1">đến dự buổi lễ cưới của</p>}
          <p className="f-head mt-3 text-2xl font-medium uppercase tracking-widest">{s.groom_name} &amp; {s.bride_name}</p>
        </div>
      );
    case "nhat-bao":
      return (
        <div className="text-center">
          <p className="f-label text-xs font-bold uppercase tracking-[0.25em] accent">Thông cáo</p>
          <h2 className="f-head mt-2 text-3xl font-bold md:text-4xl">Trân trọng kính mời</h2>
          {guestName && <p className="f-script mt-3 text-4xl" style={{ color: "var(--accent-2)" }}>{guestName}</p>}
        </div>
      );
    default:
      return (
        <div className="text-center">
          <p className="f-script text-5xl muted">Wedding Invitation</p>
          {guest}
        </div>
      );
  }
}
