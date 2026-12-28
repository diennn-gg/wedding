import SettingsForm from "@/components/admin/SettingsForm";
import { requireSite } from "@/lib/site";

export default async function Page() {
  const { site } = await requireSite();
  return (
    <>
      <h1 className="text-2xl font-semibold mb-2">Thông tin chung</h1>
      <p className="mb-6 text-sm text-neutral-500">Link thiệp của bạn: <a className="underline" href={`/${site.slug}`} target="_blank">/{site.slug}</a></p>
      <SettingsForm initial={site} />
    </>
  );
}
