"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signup } from "../admin/actions";

const inp = "w-full border rounded-lg px-3 py-2";

export default function Page() {
  const [state, action, pending] = useActionState(signup, {});
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-100 p-4">
      <form action={action} className="w-full max-w-sm bg-white rounded-xl shadow p-6 space-y-3">
        <h1 className="text-xl font-semibold">Tạo thiệp cưới</h1>
        <div className="grid grid-cols-2 gap-2">
          <input name="groom" required placeholder="Tên chú rể" className={inp} />
          <input name="bride" required placeholder="Tên cô dâu" className={inp} />
        </div>
        <input name="slug" placeholder="Đường dẫn (để trống = tự tạo)" className={inp} />
        <input name="email" type="email" required placeholder="Email" autoComplete="username" className={inp} />
        <input name="password" type="password" required minLength={8} placeholder="Mật khẩu (tối thiểu 8 ký tự)" autoComplete="new-password" className={inp} />
        {state.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-neutral-900 text-white py-2 disabled:opacity-50">{pending ? "Đang xử lý…" : "Tạo thiệp"}</button>
        <p className="text-center text-sm text-neutral-500">Đã có tài khoản? <Link className="underline" href="/admin/login">Đăng nhập</Link></p>
      </form>
    </main>
  );
}
