import { dateParts } from "@/lib/data";

const DOW = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

export default function Calendar({ iso }: { iso: string }) {
  const { d, m, y } = dateParts(iso);
  const offset = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; // Monday first
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="f-head text-center text-xl mb-3 tracking-wide">Tháng {m} · {y}</p>
      <div className="grid grid-cols-7 text-center text-sm gap-y-1">
        {DOW.map((w, i) => (
          <span key={w} className="py-1 text-xs font-medium" style={{ color: i === 6 ? "var(--accent-2)" : "var(--muted)" }}>{w}</span>
        ))}
        {cells.map((c, i) => (
          <span key={i} className="flex h-9 items-center justify-center">
            {c !== null && (c === d ? (
              <span className="flex h-9 w-9 items-center justify-center rounded-full font-semibold leading-none" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "0 6px 14px -6px var(--accent)" }}>{c}</span>
            ) : c)}
          </span>
        ))}
      </div>
    </div>
  );
}
