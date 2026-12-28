"use client";

import { useState, useTransition } from "react";
import { saveSettings } from "@/app/admin/actions";
import { SETTINGS_FIELDS } from "@/lib/resources";
import { FormFields, btnCls } from "./Fields";

export default function SettingsForm({ initial }: { initial: Record<string, unknown> }) {
  const [values, setValues] = useState(initial);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  return (
    <form className="space-y-6" onSubmit={(e) => {
      e.preventDefault(); setMsg("");
      start(async () => {
        const r = await saveSettings(values);
        setMsg(r.error ?? "Đã lưu");
      });
    }}>
      <FormFields fields={SETTINGS_FIELDS} values={values} setValues={setValues} />
      <div className="flex items-center gap-3">
        <button disabled={pending} className={btnCls}>{pending ? "Đang lưu…" : "Lưu"}</button>
        {msg && <span className="text-sm">{msg}</span>}
      </div>
    </form>
  );
}
