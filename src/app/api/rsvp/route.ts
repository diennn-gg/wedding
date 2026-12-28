import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { serviceClient } from "@/lib/supabase/service";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  attending: z.boolean(),
  party_size: z.number().int().min(1).max(20),
  message: z.string().trim().max(1000).optional().nullable(),
  guest_slug: z.string().max(100).optional().nullable(),
  site_slug: z.string().min(1).max(60),
  website: z.string().optional().nullable(), // honeypot
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Thông tin chưa hợp lệ" }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // bot: pretend success
  if (rateLimited(`rsvp:${clientIp(req)}`)) return NextResponse.json({ error: "Bạn gửi quá nhiều lần, vui lòng thử lại sau." }, { status: 429 });

  const sb = serviceClient();
  const { data: site } = await sb.from("sites").select("id").eq("slug", d.site_slug).maybeSingle();
  if (!site) return NextResponse.json({ error: "Không tìm thấy thiệp" }, { status: 404 });
  let guest_id: string | null = null;
  if (d.guest_slug) {
    const { data } = await sb.from("guests").select("id").eq("site_id", site.id).eq("slug", d.guest_slug).maybeSingle();
    guest_id = data?.id ?? null;
  }
  const { error } = await sb.from("rsvps").insert({
    site_id: site.id, guest_id, name: d.name, attending: d.attending,
    party_size: d.attending ? d.party_size : 1, message: d.message || null,
  });
  if (error) return NextResponse.json({ error: "Không lưu được, vui lòng thử lại." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
