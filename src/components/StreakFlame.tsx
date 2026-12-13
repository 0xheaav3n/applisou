/**
 * The streak flame grows with the streak: a spark at first, a fuller flame with a bright core
 * after a week, and a blue flame from thirty days. Flickers unless motion is reduced.
 */
export function flameTier(n: number): 0 | 1 | 2 | 3 | 4 {
  return n <= 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : n < 30 ? 3 : 4;
}

const LOOK = {
  0: { outer: "none", core: "none", glow: 0 },
  1: { outer: "#ee7e3f", core: "#f8b55a", glow: 0 },
  2: { outer: "#ec6f32", core: "#f7c35c", glow: 0.35 },
  3: { outer: "#e2562a", core: "#ffd36a", glow: 0.55 },
  4: { outer: "#3f7fe0", core: "#a9e2ff", glow: 0.6 },
} as const;

export function StreakFlame({ days, size = 22, className }: { days: number; size?: number; className?: string }) {
  const t = flameTier(days);
  const l = LOOK[t];
  const scale = [0.8, 0.82, 0.92, 1, 1][t];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      {l.glow > 0 && <ellipse cx="12" cy="15" rx="10" ry="9" fill={l.outer} opacity={l.glow * 0.35} className="flame-glow" />}
      <g transform={`translate(12 22) scale(${scale}) translate(-12 -22)`} className={t ? "flame" : undefined}>
        {t === 0 ? (
          <path d="M12 2.5c1 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.8 1.4-4.5 2.6-5.6.3 1.6 1 2.6 2 3.1-.4-3 .1-5.7.9-8.5Z" fill="none" stroke="var(--color-faint)" strokeWidth="1.8" strokeLinejoin="round" />
        ) : (
          <>
            <path d="M12 1.5c1.2 3.6 6.5 6 6.5 12.2a6.5 6.5 0 0 1-13 0c0-3.3 1.6-5.3 3.1-6.6.3 1.9 1.2 3.1 2.3 3.6-.5-3.4.1-6.5 1.1-9.2Z" fill={l.outer} />
            <path d="M12.2 10.5c.6 2 3.3 3.2 3.3 6.3a3.5 3.5 0 0 1-7 0c0-1.6.8-2.7 1.6-3.4.2 1 .6 1.6 1.2 1.9-.2-1.8.2-3.4.9-4.8Z" fill={l.core} />
          </>
        )}
      </g>
    </svg>
  );
}
