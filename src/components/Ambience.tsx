"use client";

import { useRef, type CSSProperties } from "react";
import { usePauseOffscreen } from "@/lib/hooks";
import { NO_SNOW, type Ambience, type DayPhase } from "@/lib/ambience";
import { LIGHT_RIGS } from "@/components/SceneLight";
import { useAppState } from "@/lib/state/store";

/**
 * Time-of-day tint and seasonal weather drawn over the illustrated scenes.
 * Everything is decorative (aria-hidden, no pointer events) and stops with reduced motion.
 */

const TINT: Record<DayPhase, CSSProperties | null> = {
  dawn: { background: "linear-gradient(to bottom, rgba(255,166,140,0.34), rgba(255,214,160,0.14) 60%, transparent)" },
  day: null,
  dusk: { background: "linear-gradient(to bottom, rgba(255,128,64,0.38), rgba(150,60,120,0.26))", mixBlendMode: "multiply" },
  night: { background: "linear-gradient(to bottom, rgba(16,24,66,0.78), rgba(22,32,64,0.6))", mixBlendMode: "multiply" },
};

/** Overlay for a hero illustration: colour of the hour, stars at night, then the weather. */
export function SkyTint({ ambience, worldId }: { ambience: Ambience; worldId: string }) {
  // scenes with their own low-sun rig take the colour of the hour themselves
  const tint = LIGHT_RIGS[worldId] ? null : TINT[ambience.phase];
  const s = useAppState();
  const last = s?.bosses[worldId]?.last;
  // the day the exam of this stop is passed, a rainbow stands over its landscape
  const rainbow = ambience.phase !== "night" && !!last?.passed && new Date(last.date).toDateString() === new Date().toDateString();
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {tint && <div className="absolute inset-0" style={tint} />}
      {rainbow && <Rainbow />}
      {ambience.phase === "night" && <Stars />}
      <Weather ambience={ambience} worldId={worldId} count={26} />
    </div>
  );
}

/** Pseudo-random but stable numbers, so particles do not jump between renders. */
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const RAINBOW = ["#e8574a", "#f29a3c", "#f4d35e", "#7cc576", "#4fa3d9", "#7b6cc7"];

function Rainbow() {
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" className="rainbow-in absolute inset-x-0 top-[2%] h-[56%] w-full [mask-image:linear-gradient(to_bottom,black_40%,transparent_78%)]">
      {RAINBOW.map((c, i) => (
        <path key={c} d={`M${30 + i * 7} 220 A${170 - i * 7} ${170 - i * 7} 0 0 1 ${370 - i * 7} 220`} fill="none" stroke={c} strokeWidth="7.5" opacity="0.4" />
      ))}
    </svg>
  );
}

/** The Plough, the seven stars everyone finds first, in sky coordinates (percent of the star band). */
const PLOUGH: [number, number][] = [
  [62, 30], [69, 26], [75, 29], [81, 34], [83, 47], [92, 47], [93, 33],
];

function Stars() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  return (
    <div ref={ref} className="absolute inset-x-0 top-0 h-[55%]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <polyline points={PLOUGH.map(([x, y]) => `${x},${y}`).join(" ") + ` ${PLOUGH[3][0]},${PLOUGH[3][1]}`} fill="none" stroke="#fff" strokeWidth="0.25" strokeDasharray="0.8 0.8" opacity="0.4" vectorEffect="non-scaling-stroke" />
      </svg>
      {PLOUGH.map(([x, y], i) => (
        <span key={`p${i}`} className="star-dot absolute h-[3px] w-[3px] rounded-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.9)]" style={{ left: `calc(${x}% - 1.5px)`, top: `calc(${y}% - 1.5px)`, animationDelay: `${-i * 0.6}s` }} />
      ))}
      {[0, 1].map((i) => (
        <span key={`s${i}`} className="absolute" style={{ left: `${18 + i * 34}%`, top: `${8 + i * 14}%`, transform: "rotate(28deg)" }}>
          <span className="shooting-star block h-[2px] w-16 rounded-full bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.95))]" style={{ animationDelay: `${3 + i * 7}s` }} />
        </span>
      ))}
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          className="star-dot absolute rounded-full bg-white"
          style={{ left: `${rnd(i, 1) * 100}%`, top: `${rnd(i, 2) * 100}%`, width: 1.5 + rnd(i, 3) * 2, height: 1.5 + rnd(i, 3) * 2, animationDelay: `${-rnd(i, 4) * 4}s` }}
        />
      ))}
    </div>
  );
}

export type WeatherKind = "snow" | "leaves" | "petals" | "fireflies" | null;

export function weatherFor(ambience: Ambience, worldId: string): WeatherKind {
  if (ambience.season === "winter" && !NO_SNOW.has(worldId)) return "snow";
  if (ambience.phase === "night" || ambience.phase === "dusk") return ambience.season === "winter" ? null : "fireflies";
  if (ambience.season === "autumn") return "leaves";
  if (ambience.season === "spring") return "petals";
  return null;
}

/** Falling snow, leaves or petals, or drifting fireflies, spread over the parent box. */
export function Weather({ ambience, worldId, count = 40 }: { ambience: Ambience; worldId: string; count?: number }) {
  const kind = weatherFor(ambience, worldId);
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  if (!kind) return null;
  const n = kind === "fireflies" ? Math.round(count * 0.6) : count;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: n }, (_, i) => {
        const size = kind === "snow" ? 3 + rnd(i, 5) * 4 : kind === "fireflies" ? 4 : 7 + rnd(i, 5) * 4;
        const style: CSSProperties = {
          left: `${rnd(i, 6) * 100}%`,
          top: `${rnd(i, 7) * 100 - 6}%`,
          width: size,
          height: kind === "leaves" || kind === "petals" ? size * 0.62 : size,
          animationDuration: `${(kind === "snow" ? 6 : kind === "fireflies" ? 5 : 8) + rnd(i, 8) * 5}s`,
          animationDelay: `${-rnd(i, 9) * 10}s`,
          background:
            kind === "snow" ? "#fff" : kind === "fireflies" ? "#ffe680" : kind === "leaves" ? ["#d9792e", "#c4512b", "#e0a53a"][i % 3] : ["#f7c6d6", "#fbe0ea", "#f2a9c2"][i % 3],
        };
        return <span key={i} className={`wx wx-${kind}`} style={style} />;
      })}
    </div>
  );
}
