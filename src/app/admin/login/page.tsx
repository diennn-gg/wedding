"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-100 p-4">
      <form action={action} className="w-full max-w-sm bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-xl font-semibold">Đăng nhập admin</h1>
        <input name="email" type="email" required placeholder="Email" autoComplete="username"
          className="w-full border rounded-lg px-3 py-2" />
        <input name="password" type="password" required placeholder="Mật khẩu" autoComplete="current-password"
          className="w-full border rounded-lg px-3 py-2" />
        {state.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-neutral-900 text-white py-2 disabled:opacity-50">
          {pending ? "Đang đăng nhập…" : "Đăng nhập"}
        </button>
        <p className="text-center text-sm text-neutral-500">Chưa có thiệp? <Link className="underline" href="/signup">Tạo thiệp</Link></p>
      </form>
    </main>
  );
}
