import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { serviceClient } from "@/lib/supabase/service";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(1000),
  site_slug: z.string().min(1).max(60),
  website: z.string().optional().nullable(), // honeypot
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Thông tin chưa hợp lệ" }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });
  if (rateLimited(`wish:${clientIp(req)}`)) return NextResponse.json({ error: "Bạn gửi quá nhiều lần, vui lòng thử lại sau." }, { status: 429 });

  const sb = serviceClient();
  const { data: site } = await sb.from("sites").select("id").eq("slug", d.site_slug).maybeSingle();
  if (!site) return NextResponse.json({ error: "Không tìm thấy thiệp" }, { status: 404 });
  const { error } = await sb.from("wishes").insert({ site_id: site.id, name: d.name, message: d.message, approved: false });
  if (error) return NextResponse.json({ error: "Không lưu được, vui lòng thử lại." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
