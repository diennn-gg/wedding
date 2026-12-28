import { requireSite } from "@/lib/site";
import WishList from "@/components/admin/WishList";
import type { Wish } from "@/types";

export default async function Page() {
  const { sb, site } = await requireSite();
  const { data } = await sb.from("wishes").select("*").eq("site_id", site.id).order("created_at", { ascending: false });
  return (
    <>
      <h1 className="text-2xl font-semibold mb-6">Lưu bút</h1>
      <WishList rows={(data ?? []) as Wish[]} />
    </>
  );
}
