import { createClient } from "@/lib/supabase/server";

const esc = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // neutralise CSV formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const { data: site } = await sb.from("sites").select("id").eq("owner_id", user.id).maybeSingle();
  if (!site) return new Response("No site", { status: 404 });
  const { data, error } = await sb.from("rsvps").select("*").eq("site_id", site.id).order("created_at", { ascending: false });
  if (error) return new Response(error.message, { status: 403 });
  const lines = [
    ["Tên", "Tham dự", "Số người", "Lời nhắn", "Thời gian"].map(esc).join(","),
    ...(data ?? []).map((r) =>
      [r.name, r.attending ? "Có" : "Không", r.party_size, r.message, r.created_at].map(esc).join(","),
    ),
  ];
  return new Response("\uFEFF" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rsvps.csv"',
    },
  });
}
