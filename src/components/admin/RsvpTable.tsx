"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteRsvp } from "@/app/admin/actions";
import type { Rsvp } from "@/types";
import { btn2Cls } from "./Fields";

export default function RsvpTable({ rows }: { rows: Rsvp[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "yes" | "no">("all");
  const [pending, start] = useTransition();
  const shown = rows.filter((r) => filter === "all" || (filter === "yes") === r.attending);
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {([["all", "Tất cả"], ["yes", "Sẽ đến"], ["no", "Không đến"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)}
            className={`${btn2Cls} ${filter === k ? "bg-neutral-900 text-white hover:bg-neutral-900" : ""}`}>{l}</button>
        ))}
      </div>
      <ul className="space-y-2">
        {shown.map((r) => (
          <li key={r.id} className="bg-white border rounded-xl p-3 flex gap-3 items-start">
            <div className="flex-1 min-w-0">
              <p className="font-medium">{r.name} <span className={r.attending ? "text-green-600" : "text-neutral-400"}>
                {r.attending ? `· đến (${r.party_size} người)` : "· không đến"}</span></p>
              {r.message && <p className="text-sm text-neutral-600 whitespace-pre-wrap break-words">{r.message}</p>}
              <p className="text-xs text-neutral-400">{new Date(r.created_at).toLocaleString("vi-VN")}</p>
            </div>
            <button className={`${btn2Cls} text-red-600`} disabled={pending}
              onClick={() => confirm("Xoá phản hồi này?") && start(async () => { await deleteRsvp(r.id); router.refresh(); })}>Xoá</button>
          </li>
        ))}
        {shown.length === 0 && <li className="text-sm text-neutral-500">Chưa có phản hồi.</li>}
      </ul>
    </div>
  );
}
