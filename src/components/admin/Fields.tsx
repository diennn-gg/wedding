"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { TEMPLATES } from "@/lib/templates";
import type { Field } from "@/lib/resources";

export const inputCls = "w-full border rounded-lg px-3 py-2 bg-white";
export const btnCls = "rounded-lg bg-neutral-900 text-white px-4 py-2 text-sm disabled:opacity-50";
export const btn2Cls = "rounded-lg border px-3 py-1.5 text-sm hover:bg-neutral-100 disabled:opacity-50";

async function compressImage(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1920 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error("Nén ảnh thất bại"))), "image/jpeg", 0.85),
  );
}

export async function uploadFile(file: File): Promise<string> {
  let body: Blob = file;
  let ext = file.name.split(".").pop() || "bin";
  if (file.type.startsWith("image/") && file.type !== "image/gif") {
    body = await compressImage(file);
    ext = "jpg";
  }
  const sb = createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) throw new Error("Phiên đăng nhập đã hết hạn");
  const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from("media").upload(path, body, {
    contentType: body.type || file.type, cacheControl: "31536000",
  });
  if (error) throw new Error(error.message);
  return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
}

const toLocalInput = (iso: unknown) => {
  if (!iso || typeof iso !== "string") return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

export function FileInput({ value, onChange, kind }: { value: string; onChange: (v: string) => void; kind: "image" | "audio" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="space-y-2">
      {value && kind === "image" && /* eslint-disable-next-line @next/next/no-img-element */
        <img src={value} alt="" className="h-28 rounded-lg object-cover border" />}
      {value && kind === "audio" && <audio src={value} controls className="w-full" />}
      <div className="flex items-center gap-2">
        <input type="file" accept={kind === "image" ? "image/*" : "audio/*"} disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setBusy(true); setErr("");
            try { onChange(await uploadFile(file)); } catch (x) { setErr((x as Error).message); }
            setBusy(false); e.target.value = "";
          }} className="text-sm" />
        {value && <button type="button" onClick={() => onChange("")} className="text-sm text-red-600">Xoá</button>}
        {busy && <span className="text-sm text-neutral-500">Đang tải lên…</span>}
      </div>
      {err && <p className="text-sm text-red-600">{err}</p>}
    </div>
  );
}

export function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const v = value == null ? "" : String(value);
  switch (field.type) {
    case "textarea":
      return <textarea className={inputCls} rows={4} value={v} onChange={(e) => onChange(e.target.value)} />;
    case "datetime":
      return <input type="datetime-local" className={inputCls} value={toLocalInput(value)}
        onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : "")} />;
    case "number":
      return <input type="number" className={inputCls} value={v} onChange={(e) => onChange(e.target.value)} />;
    case "template":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {TEMPLATES.map((t) => (
            <button type="button" key={t.id} onClick={() => onChange(t.id)}
              className={`text-left rounded-xl border-2 p-3 transition ${v === t.id ? "border-neutral-900 bg-neutral-50" : "border-neutral-200 hover:border-neutral-400"}`}>
              <div className="flex h-10 overflow-hidden rounded-lg border mb-2">
                {t.swatch.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
              </div>
              <p className="font-medium text-sm">{t.label}</p>
              <p className="text-xs text-neutral-500">{t.description}</p>
            </button>
          ))}
        </div>
      );
    case "select":
      return (
        <select className={inputCls} value={v} onChange={(e) => onChange(e.target.value)}>
          <option value="">— chọn —</option>
          {field.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case "image":
    case "audio":
      return <FileInput kind={field.type} value={v} onChange={onChange} />;
    default:
      return <input className={inputCls} value={v} onChange={(e) => onChange(e.target.value)} />;
  }
}

export function FormFields({ fields, values, setValues }: {
  fields: Field[]; values: Record<string, unknown>; setValues: (v: Record<string, unknown>) => void;
}) {
  return (
    <div className="space-y-4">
      {fields.map((f) => (
        <FieldWrap key={f.name} as={f.type === "template" ? "div" : "label"}>
          <span className="text-sm font-medium">{f.label}{f.required && " *"}</span>
          <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues({ ...values, [f.name]: v })} />
        </FieldWrap>
      ))}
    </div>
  );
}

function FieldWrap({ as: Tag, children }: { as: "div" | "label"; children: React.ReactNode }) {
  return <Tag className="block space-y-1">{children}</Tag>;
}
