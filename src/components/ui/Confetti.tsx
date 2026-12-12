"use client";

import { useMemo } from "react";

const COLORS = ["#F4B73C", "#EE7E3F", "#2B7A4B", "#2F9A92", "#6B63C9", "#E8574A"];

/** A short burst of paper confetti falling over the screen (CSS only, off with reduced motion). */
export function Confetti({ count = 46 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // deterministic spread so the server and client render the same thing
        const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1;
        return {
          left: `${r(1) * 100}%`,
          color: COLORS[i % COLORS.length],
          cx: `${(r(2) - 0.5) * 160}px`,
          cr: `${360 + r(3) * 540}deg`,
          cd: `${2.2 + r(4) * 1.6}s`,
          cdl: `${r(5) * 0.5}s`,
          w: 7 + Math.round(r(6) * 5),
          round: r(7) > 0.7,
        };
      }),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti"
          style={{
            left: p.left,
            background: p.color,
            width: p.w,
            height: p.round ? p.w : p.w * 1.6,
            borderRadius: p.round ? "50%" : 2,
            ["--cx" as string]: p.cx,
            ["--cr" as string]: p.cr,
            ["--cd" as string]: p.cd,
            ["--cdl" as string]: p.cdl,
          }}
        />
      ))}
    </div>
  );
}
