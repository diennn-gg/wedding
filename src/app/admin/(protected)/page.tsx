import { requireSite } from "@/lib/site";

export default async function Dashboard() {
  const { sb, site } = await requireSite();
  const [{ data: rsvps }, { count: pending }, { count: approved }, { count: guests }] = await Promise.all([
    sb.from("rsvps").select("attending, party_size").eq("site_id", site.id),
    sb.from("wishes").select("*", { count: "exact", head: true }).eq("approved", false).eq("site_id", site.id),
    sb.from("wishes").select("*", { count: "exact", head: true }).eq("approved", true).eq("site_id", site.id),
    sb.from("guests").select("*", { count: "exact", head: true }).eq("site_id", site.id),
  ]);
  const yes = (rsvps ?? []).filter((r) => r.attending);
  const stats = [
    ["Phản hồi sẽ đến", yes.length],
    ["Tổng số khách sẽ đến", yes.reduce((s, r) => s + r.party_size, 0)],
    ["Phản hồi không đến", (rsvps ?? []).length - yes.length],
    ["Lời chúc chờ duyệt", pending ?? 0],
    ["Lời chúc đã hiển thị", approved ?? 0],
    ["Khách mời có link riêng", guests ?? 0],
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold mb-2">Tổng quan</h1>
      <p className="mb-6 text-sm text-neutral-500">Link thiệp: <a className="underline" href={`/${site.slug}`} target="_blank">/{site.slug}</a></p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map(([label, n]) => (
          <div key={label} className="bg-white border rounded-xl p-4">
            <p className="text-3xl font-semibold">{n}</p>
            <p className="text-sm text-neutral-500">{label}</p>
          </div>
        ))}
      </div>
    </>
  );
}
