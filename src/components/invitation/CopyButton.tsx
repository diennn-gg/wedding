"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); }}
      className="rounded-full border border-white/70 px-4 py-1.5 text-sm transition hover:bg-white hover:text-neutral-900">
      {done ? "Đã chép ✓" : "Sao chép số tài khoản"}
    </button>
  );
}
