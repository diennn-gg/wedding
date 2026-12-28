import Link from "next/link";
import { publicClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

export default async function Landing() {
  const sb = publicClient();
  const { data } = sb ? await sb.from("sites").select("slug, groom_name, bride_name, hero_image_url, template").neq("groom_name", "").order("created_at", { ascending: false }).limit(24) : { data: null };
  return (
    <main className="min-h-screen bg-[#fbf7f2] text-neutral-800">
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">iWedding</p>
        <h1 className="mt-4 text-5xl leading-tight md:text-6xl" style={{ fontFamily: "Georgia, serif" }}>Thiệp cưới online<br />của riêng bạn</h1>
        <p className="mx-auto mt-5 max-w-xl text-neutral-600">Mỗi cặp đôi một đường dẫn, một ảnh cưới, một câu chuyện. Quản lý sự kiện, album, RSVP và lưu bút trong một trang quản trị.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/signup" className="rounded-full bg-neutral-900 px-8 py-3 text-white">Tạo thiệp miễn phí</Link>
          <Link href="/admin/login" className="rounded-full border border-neutral-400 px-8 py-3">Đăng nhập</Link>
        </div>
      </section>
      {data && data.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 pb-24">
          <h2 className="mb-6 text-center text-sm uppercase tracking-[0.3em] text-neutral-500">Thiệp của các cặp đôi</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-200 shadow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {s.hero_image_url && <img src={s.hero_image_url} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="block text-2xl" style={{ fontFamily: "Georgia, serif" }}>{s.groom_name} &amp; {s.bride_name}</span>
                  <span className="text-xs text-white/70">/{s.slug}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
