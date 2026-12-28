"use client";

const N = 16;
// Deterministic pseudo-random so server and client render identically.
// Rounded to 2 decimals: the server serialises style numbers with fewer digits than the client.
const r = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return Math.round((x - Math.floor(x)) * 100) / 100; };

export default function Petals() {
  return (
    <div aria-hidden className="petals pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {Array.from({ length: N }, (_, i) => (
        <span key={i} className="petal" style={{
          left: `${Math.round(r(i, 1) * 100)}%`,
          width: `${Math.round(10 + r(i, 2) * 12)}px`, height: `${Math.round(12 + r(i, 2) * 14)}px`,
          animationDuration: `${Math.round(12 + r(i, 3) * 12)}s, ${Math.round(3 + r(i, 4) * 3)}s`,
          animationDelay: `${-Math.round(r(i, 5) * 20)}s, ${-Math.round(r(i, 6) * 5)}s`,
          ["--drift" as string]: `${Math.round((r(i, 7) - 0.5) * 140)}px`,
          opacity: Math.round((0.55 + r(i, 8) * 0.4) * 100) / 100,
        }} />
      ))}
    </div>
  );
}
