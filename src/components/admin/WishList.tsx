"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteWish, setWishApproved } from "@/app/admin/actions";
import type { Wish } from "@/types";
import { btn2Cls } from "./Fields";

export default function WishList({ rows }: { rows: Wish[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<unknown>) => start(async () => { await fn(); router.refresh(); });
  return (
    <ul className="space-y-2">
      {rows.map((w) => (
        <li key={w.id} className="bg-white border rounded-xl p-3 flex gap-3 items-start">
          <div className="flex-1 min-w-0">
            <p className="font-medium">{w.name} <span className={w.approved ? "text-green-600" : "text-amber-600"}>
              · {w.approved ? "đang hiển thị" : "chờ duyệt"}</span></p>
            <p className="text-sm text-neutral-600 whitespace-pre-wrap break-words">{w.message}</p>
            <p className="text-xs text-neutral-400">{new Date(w.created_at).toLocaleString("vi-VN")}</p>
          </div>
          <button className={btn2Cls} disabled={pending} onClick={() => run(() => setWishApproved(w.id, !w.approved))}>
            {w.approved ? "Ẩn" : "Duyệt"}
          </button>
          <button className={`${btn2Cls} text-red-600`} disabled={pending}
            onClick={() => confirm("Xoá lời chúc?") && run(() => deleteWish(w.id))}>Xoá</button>
        </li>
      ))}
      {rows.length === 0 && <li className="text-sm text-neutral-500">Chưa có lời chúc.</li>}
    </ul>
  );
}
