"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteRow, reorderRows, saveRow } from "@/app/admin/actions";
import type { Resource } from "@/lib/resources";
import { FormFields, btn2Cls, btnCls, uploadFile } from "./Fields";

type Row = Record<string, unknown> & { id: string };

export default function ResourceManager({ resource, rows, basePath }: { resource: Resource; rows: Row[]; basePath: string }) {
  const router = useRouter();
  const [editing, setEditing] = useState<{ id: string | null; values: Record<string, unknown> } | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const [bulk, setBulk] = useState("");

  const run = (fn: () => Promise<{ error?: string }>, after?: () => void) =>
    start(async () => {
      setError("");
      const r = await fn();
      if (r.error) setError(r.error);
      else { after?.(); router.refresh(); }
    });

  const move = (i: number, d: -1 | 1) => {
    const ids = rows.map((r) => r.id);
    [ids[i], ids[i + d]] = [ids[i + d], ids[i]];
    run(() => reorderRows(resource.table, ids));
  };

  const bulkUpload = async (files: FileList) => {
    setError("");
    const field = resource.bulkImageField!;
    let n = 0;
    for (const file of Array.from(files)) {
      setBulk(`Đang tải ${++n}/${files.length}…`);
      try {
        const url = await uploadFile(file);
        const r = await saveRow(resource.table, null, { [field]: url });
        if (r.error) throw new Error(r.error);
      } catch (e) { setError((e as Error).message); break; }
    }
    setBulk(""); router.refresh();
  };

  const link = (slug: unknown) => `${window.location.origin}/${basePath}/${slug}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button className={btnCls} onClick={() => setEditing({ id: null, values: {} })}>+ Thêm</button>
        {resource.bulkImageField && (
          <label className={`${btn2Cls} cursor-pointer`}>
            Tải nhiều ảnh
            <input type="file" accept="image/*" multiple hidden disabled={!!bulk}
              onChange={(e) => { if (e.target.files?.length) bulkUpload(e.target.files); e.target.value = ""; }} />
          </label>
        )}
        {bulk && <span className="text-sm text-neutral-500">{bulk}</span>}
        {resource.linkField && rows.length > 0 && (
          <button className={btn2Cls} onClick={() =>
            navigator.clipboard.writeText(rows.map((r) => `${r.display_name}\t${link(r[resource.linkField!])}`).join("\n"))
          }>Copy tất cả link</button>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <ul className="space-y-2">
        {rows.map((r, i) => (
          <li key={r.id} className="bg-white border rounded-xl p-3 flex items-center gap-3">
            {resource.imageField && Boolean(r[resource.imageField]) && /* eslint-disable-next-line @next/next/no-img-element */
              <img src={String(r[resource.imageField])} alt="" className="h-14 w-14 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{String(r[resource.titleField] || "(không tiêu đề)")}</p>
              {resource.subtitleField && <p className="text-sm text-neutral-500 truncate">{String(r[resource.subtitleField] ?? "")}</p>}
              {resource.linkField && <p className="text-xs text-neutral-400 truncate">/{basePath}/{String(r[resource.linkField])}</p>}
            </div>
            {resource.linkField && (
              <button className={btn2Cls} onClick={() => navigator.clipboard.writeText(link(r[resource.linkField!]))}>Copy link</button>
            )}
            {resource.sortable && (
              <>
                <button className={btn2Cls} disabled={pending || i === 0} onClick={() => move(i, -1)}>↑</button>
                <button className={btn2Cls} disabled={pending || i === rows.length - 1} onClick={() => move(i, 1)}>↓</button>
              </>
            )}
            <button className={btn2Cls} onClick={() => setEditing({ id: r.id, values: r })}>Sửa</button>
            <button className={`${btn2Cls} text-red-600`} disabled={pending}
              onClick={() => confirm("Xoá mục này?") && run(() => deleteRow(resource.table, r.id))}>Xoá</button>
          </li>
        ))}
        {rows.length === 0 && <li className="text-neutral-500 text-sm">Chưa có dữ liệu.</li>}
      </ul>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-end md:items-center justify-center p-0 md:p-4 z-50">
          <form className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl md:rounded-2xl p-5 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              run(() => saveRow(resource.table, editing.id, editing.values), () => setEditing(null));
            }}>
            <h2 className="font-semibold">{editing.id ? "Sửa" : "Thêm"} — {resource.title}</h2>
            <FormFields fields={resource.fields} values={editing.values}
              setValues={(values) => setEditing({ ...editing, values })} />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex gap-2 justify-end">
              <button type="button" className={btn2Cls} onClick={() => { setEditing(null); setError(""); }}>Huỷ</button>
              <button className={btnCls} disabled={pending}>{pending ? "Đang lưu…" : "Lưu"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
