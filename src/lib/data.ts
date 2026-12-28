import type { Metadata } from "next";
import { publicClient } from "@/lib/supabase/public";
import { DEFAULT_TEMPLATE, isTemplate } from "@/lib/templates";
import type { BankAccount, EventRow, Photo, SiteSettings, StoryItem, Wish } from "@/types";

export interface InvitationData {
  settings: SiteSettings;
  events: EventRow[];
  story: StoryItem[];
  photos: Photo[];
  banks: BankAccount[];
  wishes: Wish[];
}

export async function getInvitationData(slug: string): Promise<InvitationData | null> {
  const sb = publicClient();
  if (!sb) return null;
  const { data: site } = await sb.from("sites").select("*").eq("slug", slug).maybeSingle();
  if (!site) return null;
  const id = site.id;
  const [e, st, p, b, w] = await Promise.all([
    sb.from("events").select("*").eq("site_id", id).order("sort_order"),
    sb.from("story_items").select("*").eq("site_id", id).order("sort_order"),
    sb.from("photos").select("*").eq("site_id", id).order("sort_order"),
    sb.from("bank_accounts").select("*").eq("site_id", id).order("owner_role", { ascending: false }),
    sb.from("wishes").select("*").eq("site_id", id).eq("approved", true).order("created_at", { ascending: false }).limit(100),
  ]);
  const settings: SiteSettings = { ...site, template: isTemplate(site.template) ? site.template : DEFAULT_TEMPLATE };
  return { settings, events: e.data ?? [], story: st.data ?? [], photos: p.data ?? [], banks: b.data ?? [], wishes: w.data ?? [] };
}

export function buildMetadata(s: SiteSettings, guestName?: string): Metadata {
  const title = `Thiệp cưới ${s.groom_name} & ${s.bride_name}`;
  const description = guestName
    ? `Trân trọng kính mời ${guestName} đến dự đám cưới của ${s.groom_name} & ${s.bride_name}`
    : `Trân trọng kính mời bạn đến dự đám cưới của ${s.groom_name} & ${s.bride_name}`;
  const image = s.og_image_url || s.hero_image_url;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title, description,
    openGraph: { title, description, type: "website", images: image ? [image] : undefined },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

const TZ = "Asia/Ho_Chi_Minh";
export const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(iso));
export const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));

/** Calendar parts of an instant in Vietnam time. */
export function dateParts(iso: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" })
      .formatToParts(new Date(iso)).map((p) => [p.type, p.value]),
  );
  return { d: Number(parts.day), m: Number(parts.month), y: Number(parts.year), dd: parts.day, mm: parts.month };
}

export const fmtLongDate = (iso: string) => {
  const { d, mm, y } = dateParts(iso);
  const wd = new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, weekday: "long" }).format(new Date(iso));
  return `${wd.charAt(0).toUpperCase()}${wd.slice(1)} · ${d} tháng ${mm} năm ${y}`;
};

export function timeAgo(iso: string): string {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "Vừa xong";
  if (s < 3600) return `${Math.floor(s / 60)} phút trước`;
  if (s < 86400) return `${Math.floor(s / 3600)} giờ trước`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)} ngày trước`;
  return new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(iso));
}
