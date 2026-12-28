import { publicClient } from "@/lib/supabase/public";

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export async function GET(_req: Request, ctx: RouteContext<"/api/ics/[id]">) {
  const { id } = await ctx.params;
  const sb = publicClient();
  if (!sb || !/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });
  const { data: e } = await sb.from("events").select("*").eq("id", id).maybeSingle();
  if (!e) return new Response("Not found", { status: 404 });

  const start = new Date(e.starts_at);
  const end = new Date(start.getTime() + 3 * 3600_000);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//iwedding//VI", "BEGIN:VEVENT",
    `UID:${e.id}@iwedding`, `DTSTAMP:${utc(new Date())}`, `DTSTART:${utc(start)}`, `DTEND:${utc(end)}`,
    `SUMMARY:${esc(e.title)}`, `LOCATION:${esc([e.venue_name, e.address].filter(Boolean).join(", "))}`,
    ...(e.note ? [`DESCRIPTION:${esc(e.note)}`] : []),
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="event.ics"' },
  });
}
