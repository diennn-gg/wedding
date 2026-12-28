import { requireSite } from "@/lib/site";
import RsvpTable from "@/components/admin/RsvpTable";
import type { Rsvp } from "@/types";

export default async function Page() {
  const { sb, site } = await requireSite();
  const { data } = await sb.from("rsvps").select("*").eq("site_id", site.id).order("created_at", { ascending: false });
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">RSVP</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download, not a page */}
        <a href="/admin/rsvps/export" className="rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-100">Xuất CSV</a>
      </div>
      <RsvpTable rows={(data ?? []) as Rsvp[]} />
    </>
  );
}
