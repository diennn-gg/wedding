import { dateParts, fmtDate, fmtTime, timeAgo, type InvitationData } from "@/lib/data";
import Band from "./Band";
import Calendar from "./Calendar";
import Countdown from "./Countdown";
import CopyButton from "./CopyButton";
import { fontClasses } from "./fonts";
import { RsvpForm } from "./Forms";
import WishSection from "./WishWall";
import Gallery from "./Gallery";
import { Hero, Lead } from "./Hero";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Shell from "./Shell";
import Timeline from "./Timeline";
import { IconCalendar, IconGift, IconGlass, IconHeart, IconHome, IconImage, IconMail, IconNote, IconRing } from "./Icons";

const QUOTE = "Tình yêu không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.";
const EVENT_ICON: Record<string, React.ReactNode> = { ceremony: <IconRing />, party: <IconGlass />, other: <IconCalendar /> };
const EVENT_LABEL: Record<string, string> = { ceremony: "Lễ", party: "Tiệc", other: "Sự kiện" };

function Section({ id, paper, children }: { id: string; paper?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`px-5 py-16 md:px-10 md:py-24 ${paper ? "paper" : ""}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

export default function Invitation({ data, guestName, guestSlug }: { data: InvitationData; guestName?: string; guestSlug?: string }) {
  const { settings: s, events, story, photos, banks, wishes } = data;
  const mapHref = (e: (typeof events)[number]) =>
    e.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue_name} ${e.address}`)}`;

  const dock = [
    { id: "intro", label: "Thiệp", icon: <IconHome />, on: true },
    { id: "events", label: "Sự kiện", icon: <IconCalendar />, on: events.length > 0 },
    { id: "story", label: "Chuyện tình", icon: <IconHeart />, on: story.length > 0 },
    { id: "album", label: "Album", icon: <IconImage />, on: photos.length > 0 },
    { id: "rsvp", label: "RSVP", icon: <IconMail />, on: true },
    { id: "wishes", label: "Lưu bút", icon: <IconNote />, on: true },
    { id: "gift", label: "Mừng cưới", icon: <IconGift />, on: banks.length > 0 },
  ].filter((d) => d.on).map((d) => ({ id: d.id, label: d.label, icon: d.icon }));

  const bandPhoto = photos[1]?.url ?? photos[0]?.url ?? s.hero_image_url;

  return (
    <div className={`invitation ${fontClasses}`} data-template={s.template}>
      <Shell groom={s.groom_name} bride={s.bride_name} guestName={guestName}
        dateLabel={s.wedding_date ? fmtDate(s.wedding_date) : ""}
        heroImage={s.hero_image_url} coverImage={s.cover_image_url ?? photos[1]?.url ?? null} musicUrl={s.music_url} dock={dock}>
        <Hero s={s} />

        <Section id="intro">
          <div className={`grid gap-14 ${s.wedding_date ? "lg:grid-cols-2 lg:items-center lg:gap-20" : ""}`}>
            <Reveal className="space-y-6">
              <Lead s={s} guestName={guestName} />
              {s.invitation_text && (
                <p className="mx-auto max-w-xl whitespace-pre-line text-center leading-relaxed md:text-lg">{s.invitation_text}</p>
              )}
            </Reveal>
            {s.wedding_date && (
              <Reveal delay={0.1} className="space-y-10">
                <Calendar iso={s.wedding_date} />
                <Countdown target={s.wedding_date} />
              </Reveal>
            )}
          </div>
        </Section>

        {events.length > 0 && (
          <Section id="events" paper>
            <SectionTitle title="Sự kiện" kicker="Lịch trình" />
            <div className={`grid gap-6 ${events.length === 1 ? "mx-auto max-w-lg" : "md:grid-cols-2"} ${events.length >= 3 ? "lg:grid-cols-3" : ""}`}>
              {events.map((e, i) => {
                const dp = dateParts(e.starts_at);
                return (
                  <Reveal key={e.id} delay={i * 0.1} className="card relative space-y-2 overflow-hidden p-7 pt-10 text-center">
                    <span className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--accent)" }} aria-hidden />
                    <div className="accent mx-auto flex h-14 w-14 items-center justify-center rounded-full border" style={{ borderColor: "var(--accent)" }}>{EVENT_ICON[e.type] ?? EVENT_ICON.other}</div>
                    <p className="f-label text-xs uppercase tracking-[0.25em] accent">{EVENT_LABEL[e.type] ?? "Sự kiện"}</p>
                    <h3 className="f-head text-2xl font-semibold md:text-3xl">{e.title}</h3>
                    <p className="f-head flex items-baseline justify-center gap-3">
                      <span className="text-6xl accent">{dp.dd}</span>
                      <span className="text-left text-sm leading-tight muted">Tháng {dp.mm}<br />{dp.y}</span>
                    </p>
                    <p className="f-head text-2xl">{fmtTime(e.starts_at)}</p>
                    <p className="capitalize muted text-sm">{fmtDate(e.starts_at).split(",")[0]}</p>
                    {e.venue_name && <p className="pt-2 font-medium">{e.venue_name}</p>}
                    {e.address && <p className="text-sm muted">{e.address}</p>}
                    {e.note && <p className="text-sm italic muted">{e.note}</p>}
                    <div className="flex flex-wrap justify-center gap-2 pt-4 text-sm">
                      <a href={mapHref(e)} target="_blank" rel="noreferrer" className="btn-solid px-5 py-2">Chỉ đường</a>
                      <a href={`/api/ics/${e.id}`} className="btn-line px-5 py-2">Thêm vào lịch</a>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Section>
        )}

        {bandPhoto && <Band src={bandPhoto} quote={QUOTE} by={`${s.groom_name} & ${s.bride_name}`} />}

        {story.length > 0 && (
          <Section id="story">
            <SectionTitle title="Chuyện tình yêu" kicker="Our story" />
            <Timeline items={story} />
          </Section>
        )}

        {photos.length > 0 && (
          <Section id="album" paper>
            <SectionTitle title="Album ảnh cưới" kicker="Our moments" />
            <Gallery photos={photos} />
          </Section>
        )}

        <Section id="rsvp" paper>
          <SectionTitle title="Xác nhận tham dự" kicker="RSVP" />
          <Reveal className="mx-auto max-w-5xl">
            <RsvpForm siteSlug={s.slug} guestSlug={guestSlug} guestName={guestName} dateLabel={s.wedding_date ? fmtDate(s.wedding_date).split(", ")[1] : undefined}
              photo={photos[0]?.url ?? s.hero_image_url}
              events={events.map((e) => ({ title: e.title, when: `${fmtTime(e.starts_at)} · ${fmtDate(e.starts_at).split(", ")[1]}`, where: e.venue_name }))} />
          </Reveal>
        </Section>

        <Section id="wishes">
          <SectionTitle title="Sổ lưu bút" kicker="Guestbook" />
          <WishSection siteSlug={s.slug} guestName={guestName} wishes={wishes.map((w) => ({ id: w.id, name: w.name, message: w.message, ago: timeAgo(w.created_at) }))} />
        </Section>

        {banks.length > 0 && (
          <Section id="gift" paper>
            <SectionTitle title="Mừng cưới" kicker="Gift box" />
            <div className={`grid gap-6 ${banks.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-sm"}`}>
              {banks.map((b) => (
                <Reveal key={b.id} className="relative overflow-hidden p-7 text-center text-white shadow-xl" >
                  <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #000))", borderRadius: "var(--radius)" }} aria-hidden />
                  <div className="relative space-y-3">
                    <p className="f-label text-xs uppercase tracking-[0.3em] opacity-80">{b.owner_role === "groom" ? "Mừng chú rể" : "Mừng cô dâu"}</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {b.qr_url && <img src={b.qr_url} alt={`QR ${b.account_holder}`} loading="lazy" className="mx-auto h-44 w-44 rounded-lg bg-white object-contain p-2" />}
                    <p className="text-2xl tracking-[0.18em]">{b.account_number}</p>
                    <p className="f-head text-lg font-semibold">{b.account_holder}</p>
                    <p className="text-sm opacity-80">{b.bank_name}</p>
                    <CopyButton text={b.account_number} />
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <footer className="px-5 py-16 text-center">
          <p className="f-script text-5xl accent">{s.groom_name} &amp; {s.bride_name}</p>
          <p className="mt-3 text-sm muted">Rất hân hạnh được đón tiếp bạn ♥</p>
        </footer>
      </Shell>
    </div>
  );
}
