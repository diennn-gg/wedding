import Link from "next/link";
import { requireSite } from "@/lib/site";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

const NAV = [
  ["/admin", "Tổng quan"], ["/admin/settings", "Thông tin chung"], ["/admin/events", "Sự kiện"],
  ["/admin/story", "Chuyện tình yêu"], ["/admin/photos", "Album"], ["/admin/bank", "Mừng cưới"],
  ["/admin/guests", "Khách mời"], ["/admin/rsvps", "RSVP"], ["/admin/wishes", "Lưu bút"],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { site } = await requireSite();
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 md:flex">
      <aside className="md:w-56 md:min-h-screen bg-white border-b md:border-r p-4 flex md:flex-col gap-1 overflow-x-auto">
        <p className="hidden md:block font-semibold mb-3">iWedding Admin</p>
        {NAV.map(([href, label]) => (
          <Link key={href} href={href} className="px-3 py-2 rounded-lg hover:bg-neutral-100 whitespace-nowrap text-sm">{label}</Link>
        ))}
        <Link href={`/${site.slug}`} target="_blank" className="px-3 py-2 rounded-lg hover:bg-neutral-100 whitespace-nowrap text-sm">Xem thiệp ↗</Link>
        <form action={logout} className="md:mt-auto">
          <button className="px-3 py-2 text-sm text-red-600 whitespace-nowrap">Đăng xuất</button>
        </form>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-4xl">{children}</main>
    </div>
  );
}
