import ResourceManager from "@/components/admin/ResourceManager";
import { RESOURCES } from "@/lib/resources";
import { requireSite } from "@/lib/site";

export default async function Page() {
  const resource = RESOURCES["photos"];
  const { sb, site } = await requireSite();
  const { data } = await sb.from(resource.table).select("*").eq("site_id", site.id).order(resource.orderBy);
  return (
    <>
      <h1 className="text-2xl font-semibold mb-6">Album ảnh</h1>
      <ResourceManager resource={resource} rows={data ?? []} basePath={site.slug} />
    </>
  );
}
