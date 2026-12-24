"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { WORLDS } from "@/content";
import type { CompanionStage } from "@/lib/engine/gamification";
import { Companion } from "./Companion";
import { PALETTES, mix, useLightPhase, type Palette } from "./SceneLight";
import { Icon } from "./ui/Icon";

/**
 * The journey as a hand-drawn travel map: Ireland and Great Britain (simplified coastlines),
 * Brittany and the United States in insets, the eleven stops joined by the route. The part already travelled
 * is drawn in gold, the vehicle of the latest leg rides along it, Come Back stands where you are.
 */

const VB = { w: 360, h: 344 };
/** lon/lat → map units (an equirectangular sketch, stretched for latitude ~54°N). */
const P = (lon: number, lat: number): [number, number] => [30 + (lon + 11) * 20, 12 + (59 - lat) * 34];

const GB: [number, number][] = [
  [-5, 58.6], [-3, 58.65], [-1.8, 57.5], [-2.1, 56.9], [-2.6, 56.3], [-3.1, 56.05], [-2, 55.85], [-1.6, 55.6], [-1.4, 54.9], [-0.6, 54.5], [0.1, 53.6], [0.3, 53.1], [1.7, 52.7], [1.6, 52.1], [0.9, 51.6], [1.4, 51.2], [0.3, 50.8], [-1.1, 50.8], [-2, 50.6], [-3.4, 50.6], [-4.2, 50.35], [-5.7, 50.05], [-5, 50.6], [-4.2, 51.15], [-3, 51.25], [-3.2, 51.5], [-4.3, 51.6], [-5.3, 51.75], [-4.4, 52.2], [-4.1, 52.9], [-4.7, 52.8], [-4.4, 53.4], [-3.1, 53.4], [-3, 53.9], [-3.4, 54.5], [-3.6, 54.9], [-4.4, 54.7], [-5, 54.7], [-5.1, 55.4], [-4.9, 55.9], [-5.6, 56.1], [-5.7, 56.7], [-6.2, 57.4], [-5.6, 57.9],
];
const IE: [number, number][] = [
  [-6.2, 55.2], [-5.5, 54.6], [-6.1, 54], [-6.1, 53.3], [-6, 52.4], [-6.4, 52.2], [-7.5, 52], [-8.5, 51.6], [-9.8, 51.5], [-10.4, 52.1], [-9.5, 52.6], [-9.5, 53.1], [-10.1, 53.5], [-9.9, 54.2], [-8.6, 54.3], [-8.6, 54.7], [-8.4, 55.2], [-7.3, 55.4],
];

/** A smooth closed outline through the points (Catmull-Rom → Bézier), for a hand-drawn look. */
function blob(points: [number, number][]) {
  const p = points.map(([lon, lat]) => P(lon, lat));
  const n = p.length;
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

/** Map position of each stop, by world id. The two American stops sit in the inset. */
const STOP: Record<string, [number, number]> = {
  bretagne: [290, 310], // in the Brittany inset, bottom right
  gilford: P(-7.0, 54.15), // drawn a little south-west of its real place, so Belfast stays readable
  belfast: P(-5.93, 54.6),
  w1: P(-9.38, 53.02),
  cork: P(-8.3, 51.86),
  wales: P(-4.98, 52.0),
  w2: P(-5.48, 50.25),
  w3: P(-0.12, 51.5),
  scotland: P(-4.22, 57.48),
  w4: [112, 318],
  w5: [36, 306],
};

/** A gentle curve between two stops (bulging to one side), and its midpoint. */
function leg(a: [number, number], b: [number, number], bend = 0.22) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const cx = mx - dy * bend, cy = my + dx * bend;
  return {
    d: `M${a[0]} ${a[1]} Q${cx} ${cy} ${b[0]} ${b[1]}`,
    mid: [0.25 * a[0] + 0.5 * cx + 0.25 * b[0], 0.25 * a[1] + 0.5 * cy + 0.25 * b[1]] as [number, number],
    /** points along the curve, for Come Back's walk */
    at: (t: number): [number, number] => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * cx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * cy + t * t * b[1]],
  };
}

/** Where the sun goes down on the map: low over the Atlantic, west of Ireland. The moon rises in the east. */
const SUN: [number, number] = [30, 96];
const MOON: [number, number] = [322, 40];
/** Light comes from the west-north-west: shadows fall to the east-south-east. */
const SHADOW: [number, number] = [5, 4];

/** The map's light for this hour: a golden hour by day, the full sunset at dusk, moonlight at night. */
function mapLight(phase: ReturnType<typeof useLightPhase>): { p: Palette; k: number; night: boolean } {
  if (phase === "night") return { p: PALETTES.night, k: 0.55, night: true };
  if (phase === "dawn") return { p: PALETTES.dawn, k: 0.8, night: false };
  return { p: PALETTES.dusk, k: phase === "day" ? 0.6 : 0.9, night: false };
}

/** Last stop Come Back was seen at on this map, so he can walk to the new one next time. */
const HERE_KEY = "eo-map-here";

export type StopState = "done" | "current" | "open" | "locked";

export function TravelMap({ states, stage, equipped, onStop }: { states: Record<string, StopState>; stage: CompanionStage; equipped: Record<string, string>; onStop: (worldId: string) => void }) {
  const reduce = useReducedMotion();
  const legs = WORLDS.slice(1).map((w, i) => {
    const from = WORLDS[i];
    const l = leg(STOP[from.id], STOP[w.id], w.arrival.mode === "plane" ? 0.55 : i % 2 ? 0.2 : -0.2);
    return { ...l, to: w, travelled: states[w.id] !== "locked" };
  });
  const latest = [...legs].reverse().find((l) => l.travelled);
  const here = WORLDS.find((w) => states[w.id] === "current") ?? WORLDS[WORLDS.length - 1];
  const [hx, hy] = STOP[here.id];
  const { p, k, night } = mapLight(useLightPhase(true));
  const [lx, ly] = night ? MOON : SUN;
  const walk = useWalk(here.id, legs, !!reduce);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className={"block w-full" + (reduce ? "" : " scene-live")} role="img" aria-label="Carte du voyage">
        <defs>
          <pattern id="tm-waves" width="22" height="12" patternUnits="userSpaceOnUse">
            <path d="M1 8 q5 -5 10 0 t10 0" fill="none" stroke="#9fcfd8" strokeWidth="1.3" strokeLinecap="round" />
          </pattern>
          <linearGradient id="tm-sky" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0" stopColor={p.wash ? p.wash[1] : p.glow} stopOpacity={0.55 * k} />
            <stop offset="0.45" stopColor={p.wash ? p.wash[1] : p.glow} stopOpacity={0.14 * k} />
            <stop offset="1" stopColor={p.wash ? p.wash[0] : p.glow} stopOpacity={0.22 * k} />
          </linearGradient>
          <radialGradient id="tm-bloom">
            <stop offset="0" stopColor={p.glow} stopOpacity={0.75 * k} />
            <stop offset="0.3" stopColor={p.glow} stopOpacity={0.3 * k} />
            <stop offset="1" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tm-halo">
            <stop offset="0" stopColor={p.core} stopOpacity="0.9" />
            <stop offset="0.35" stopColor={p.glow} stopOpacity="0.45" />
            <stop offset="1" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tm-disc">
            <stop offset="0" stopColor="#FFFDF0" />
            <stop offset="0.5" stopColor={p.core} />
            <stop offset="1" stopColor={night ? p.core : p.glow} />
          </radialGradient>
          <radialGradient id="tm-mist">
            <stop offset="0" stopColor={p.mist} stopOpacity="1" />
            <stop offset="1" stopColor={p.mist} stopOpacity="0" />
          </radialGradient>
          <filter id="tm-paper" x="0" y="0" width="1" height="1">
            <feTurbulence baseFrequency="0.9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.06 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        {/* sea, warmed from the west by the low sun (or cooled by the moon) */}
        <rect width={VB.w} height={VB.h} fill={night ? mix("#cfe9ee", "#2a3a6a", 0.55) : "#cfe9ee"} />
        <rect width={VB.w} height={VB.h} fill="url(#tm-waves)" opacity="0.55" />
        <rect width={VB.w} height={VB.h} fill="url(#tm-sky)" />
        <circle cx={lx} cy={ly} r="190" fill="url(#tm-bloom)" />
        {/* the sun's path on the water, glinting */}
        <g className={night ? "opacity-70" : undefined}>
          {GLINTS.map(([x, y, w], i) => (
            <rect key={i} className="sc-glint" x={(night ? MOON[0] - (x - SUN[0]) : x) - w / 2} y={y + (night ? MOON[1] - SUN[1] : 0)} width={w} height="1.6" rx="0.8" fill={p.glint} style={{ animationDelay: `${(i * 0.37) % 2.3}s` }} />
          ))}
        </g>
        {/* land: cast shadow, warm rim on the side facing the light, pale shore, then the land itself */}
        {[IE, GB].map((pts, i) => (
          <g key={i}>
            <path d={blob(pts)} transform={`translate(${night ? -SHADOW[0] * 0.5 : SHADOW[0]} ${SHADOW[1]})`} fill={p.shadow} opacity={p.shadowOpacity * 1.1} />
            <path d={blob(pts)} transform={night ? "translate(1.4 -1.2)" : "translate(-1.6 -1.3)"} fill="none" stroke={p.rim} strokeWidth="8" strokeLinejoin="round" opacity={p.rimOpacity * k} />
            <path d={blob(pts)} fill="#bfe0c6" stroke="#f6f1e2" strokeWidth="7" strokeLinejoin="round" />
            <path d={blob(pts)} fill={i === 0 ? "#9fcf8d" : "#b4d68f"} stroke="#7a9d6a" strokeWidth="1.4" />
          </g>
        ))}
        {/* hills and a few trees for texture, each with its shadow and a lit western slope */}
        {[
          [-4.5, 57.1], [-3.6, 56.8], [-5.1, 56.4], [-3.8, 52.6], [-3.4, 54.4], [-8.2, 53.6], [-9.4, 52.1], [-2.1, 54.2],
        ].map(([lon, lat], i) => {
          const [x, y] = P(lon, lat);
          return (
            <g key={i}>
              <path d={`M${x} ${y - 10} L${x + 9} ${y + 4} L${x + 16} ${y + 6} Z`} fill={p.shadow} opacity={p.shadowOpacity * 0.9} />
              <path d={`M${x - 9} ${y + 4} q9 -14 18 0 Z`} fill="#86b673" opacity="0.85" />
              <path d={`M${x - 9} ${y + 4} q4.5 -12 9 -10 Z`} fill={p.rim} opacity={p.rimOpacity * k * 0.8} />
            </g>
          );
        })}
        {/* mist banks drifting over the Irish Sea and the Atlantic */}
        <g className="pointer-events-none">
          <ellipse className="sc-mist" cx="150" cy="208" rx="70" ry="9" fill="url(#tm-mist)" opacity={p.mistOpacity * k} />
          <ellipse className="sc-mist" cx="60" cy="150" rx="56" ry="7" fill="url(#tm-mist)" opacity={p.mistOpacity * k * 0.9} style={{ animationDelay: "-6s" }} />
          <ellipse className="sc-mist" cx="230" cy="250" rx="80" ry="8" fill="url(#tm-mist)" opacity={p.mistOpacity * k * 0.8} style={{ animationDelay: "-11s" }} />
        </g>
        {/* the United States, as a separate inset across the Atlantic */}
        <g>
          <rect x={8 + SHADOW[0]} y={276 + SHADOW[1]} width="128" height="60" rx="12" fill={p.shadow} opacity={p.shadowOpacity} />
          <rect x="8" y="276" width="128" height="60" rx="12" fill="#f6efdc" stroke="#d9c7a6" strokeWidth="2" />
          <path d="M18 292 Q30 284 58 286 L96 284 Q118 286 124 292 L126 312 Q118 316 112 324 L100 318 Q84 322 70 318 Q50 326 36 318 Q20 312 18 300 Z" fill="#e8c98d" stroke="#c49a5a" strokeWidth="1.4" />
          <text x="72" y="332" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#7a5512" letterSpacing="1.2">
            ÉTATS-UNIS
          </text>
        </g>
        {/* Brittany, where the journey starts and ends, as an inset (the ferry leaves from Cherbourg) */}
        <g>
          <rect x={222 + SHADOW[0]} y={270 + SHADOW[1]} width="130" height="66" rx="12" fill={p.shadow} opacity={p.shadowOpacity} />
          <rect x="222" y="270" width="130" height="66" rx="12" fill="#f6efdc" stroke="#d9c7a6" strokeWidth="2" />
          <path d="M232 300 Q238 290 252 292 L266 288 Q278 286 286 292 L300 294 Q306 290 312 292 L318 286 Q320 280 326 280 L332 282 Q334 290 336 296 L344 298 Q346 312 340 324 L300 328 Q284 330 270 326 Q254 324 244 318 Q232 312 232 300 Z" fill="#c9df9f" stroke="#8fae6a" strokeWidth="1.4" />
          <circle cx="328" cy="283" r="2.6" fill="#3e6fa0" stroke="#fff" strokeWidth="1" />
          <text x="328" y="278" textAnchor="middle" fontSize="7" fontWeight="700" fill="#3e6fa0">Cherbourg</text>
          <text x="262" y="332" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#5b7a3a" letterSpacing="1.2">
            BRETAGNE
          </text>
        </g>
        <text x="179" y="331" textAnchor="middle" fontSize="9" fontStyle="italic" fill={night ? "#e6ecff" : "#3f7884"} fontFamily="var(--font-display)">
          Océan Atlantique
        </text>
        <text x="104" y="58" textAnchor="middle" fontSize="8" fontStyle="italic" fill={night ? "#e6ecff" : "#3f7884"} fontFamily="var(--font-display)">
          Atlantique Nord
        </text>
        {/* the low sun itself, half set on the western edge (the moon at night) */}
        <circle cx={lx} cy={ly} r={night ? 34 : 44} fill="url(#tm-halo)" />
        <circle cx={lx} cy={ly} r={night ? 9 : 13} fill="url(#tm-disc)" />
        {/* the colour of the hour over everything drawn so far */}
        <rect width={VB.w} height={VB.h} fill={p.grade ?? "transparent"} opacity={(p.gradeOpacity ?? 0) * k * 0.6} style={{ mixBlendMode: "multiply" }} />
        <rect width={VB.w} height={VB.h} filter="url(#tm-paper)" />

        {/* the route */}
        {legs.map((l, i) => (
          <g key={i}>
            {l.travelled && <path d={l.d} fill="none" stroke={p.glow} strokeWidth="9" strokeLinecap="round" opacity={0.35 * k} />}
            <path d={l.d} fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            <path d={l.d} fill="none" stroke={l.travelled ? "#e9a72b" : "#8f8a7d"} strokeWidth={l.travelled ? 3 : 2} strokeDasharray={l.travelled ? "6 5" : "3 6"} strokeLinecap="round" />
          </g>
        ))}
        {/* vehicle badges at the middle of each leg */}
        {legs.map((l, i) => (
          <g key={`v${i}`} transform={`translate(${l.mid[0]} ${l.mid[1]})`} opacity={l.travelled ? 1 : 0.55}>
            <circle r="8.5" fill={l.travelled ? "#fffdf8" : "#efe8d8"} stroke={l.travelled ? "#e9a72b" : "#b9b2a2"} strokeWidth="1.6" />
            <Icon name={l.to.arrival.mode} size={11} x={-5.5} y={-5.5} className={l.travelled ? "text-teal-ink" : "text-faint"} strokeWidth={2.2} />
          </g>
        ))}
        {/* the latest leg's vehicle rides along the route */}
        {latest && !reduce && (
          <g>
            <circle r="7" fill="#2f9a92" stroke="#fff" strokeWidth="2">
              <animateMotion dur="5s" repeatCount="indefinite" path={latest.d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
            </circle>
            <g>
              <animateMotion dur="5s" repeatCount="indefinite" path={latest.d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
              <Icon name={latest.to.arrival.mode} size={9} x={-4.5} y={-4.5} className="text-paper" strokeWidth={2.4} />
            </g>
          </g>
        )}
      </svg>

      {/* stops: real buttons over the drawing */}
      {WORLDS.map((w) => {
        const [x, y] = STOP[w.id];
        const st = states[w.id];
        return (
          <motion.button
            key={w.id}
            type="button"
            data-stop={w.id}
            onClick={() => onStop(w.id)}
            aria-label={`Étape ${w.index} : ${w.region}${st === "done" ? ", réussie" : st === "current" ? ", tu es ici" : st === "open" ? ", ouverte" : ", verrouillée"}`}
            className={
              "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 text-[11px] font-black " +
              (st === "done"
                ? "h-7 w-7 border-paper bg-forest text-paper shadow-[0_2px_0_var(--color-forest-edge)]"
                : st === "current"
                  ? "h-8 w-8 border-paper bg-orange text-paper shadow-[0_3px_0_var(--color-orange-edge)]"
                  : st === "open"
                    ? "h-7 w-7 border-forest bg-paper text-forest shadow-[0_2px_0_var(--color-forest-edge)]"
                    : "h-6 w-6 border-paper bg-locked text-faint shadow-[0_2px_0_var(--color-locked-edge)]")
            }
            style={{ left: `${(x / VB.w) * 100}%`, top: `${(y / VB.h) * 100}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.1 + w.index * 0.05 }}
            whileTap={{ scale: 0.88 }}
          >
            {st === "current" && <span className="ping-soft absolute inset-0 rounded-full bg-orange/50" aria-hidden />}
            {st === "done" ? <Icon name="check" size={14} strokeWidth={3} /> : <span className="relative">{w.index}</span>}
          </motion.button>
        );
      })}
      {/* Come Back walks along the route to the new stop (once), then waits there */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={false}
        animate={walk ? { x: [walk[0], ...walk].map(([x]) => `${(x / VB.w) * 100}%`), y: [walk[0], ...walk].map(([, y]) => `${(y / VB.h) * 100}%`) } : { x: `${(hx / VB.w) * 100}%`, y: `${(hy / VB.h) * 100}%` }}
        transition={walk ? { duration: WALK_HOLD + walkTime(walk), ease: "linear", times: walkTimes(walk.length + 1, walk) } : { duration: 0 }}
        aria-hidden
      >
        <motion.div
          className="absolute left-0 top-0 -translate-x-1/2"
          style={{ marginTop: -78 }}
          initial={{ y: -20, opacity: 0 }}
          animate={walk ? { y: [0, 0, ...HOPS], opacity: 1 } : { y: 0, opacity: 1 }}
          transition={
            walk
              ? { y: { duration: WALK_HOLD + walkTime(walk), times: [0, WALK_HOLD / (WALK_HOLD + walkTime(walk)), ...HOPS.map((_, i) => (WALK_HOLD + ((i + 1) / HOPS.length) * walkTime(walk)) / (WALK_HOLD + walkTime(walk)))] }, opacity: { duration: 0.4, delay: 0.3 } }
              : { type: "spring", stiffness: 260, damping: 14, delay: 0.7 }
          }
        >
          <Companion size={62} stage={stage} equipped={equipped} mood="happy" />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Short glints on the water, in the sun's path west of Ireland (x, y, width). */
const GLINTS: [number, number, number][] = [
  [44, 104, 16], [58, 110, 10], [40, 116, 22], [66, 122, 12], [50, 128, 18], [78, 134, 9], [42, 140, 14], [62, 146, 20], [36, 154, 10], [74, 160, 13], [52, 168, 16], [68, 178, 9],
];

/** Come Back waits this long at the old stop before setting off (seconds). */
const WALK_HOLD = 1;
const walkTime = (pts: [number, number][]) => Math.min(4.5, 1.2 + pts.length * 0.07);
/** Hops while walking: up and down, ending on the ground. */
const HOPS = [-7, 0, -7, 0, -7, 0, -7, 0, -7, 0];
/** Keyframe times: the hold at the start, then the points spread evenly over the walk. */
function walkTimes(n: number, pts: [number, number][]) {
  const hold = WALK_HOLD / (WALK_HOLD + walkTime(pts));
  return Array.from({ length: n }, (_, i) => (i === 0 ? 0 : hold + ((i - 1) / (n - 2)) * (1 - hold)));
}

/**
 * The points Come Back walks through when the current stop has changed since he was last seen on the map
 * (only forwards, along the travelled legs). Null when there is nothing to walk, or with reduced motion.
 */
function useWalk(hereId: string, legs: { to: { id: string }; at: (t: number) => [number, number] }[], reduce: boolean): [number, number][] | null {
  const [walk, setWalk] = useState<[number, number][] | null>(null);
  useEffect(() => {
    const prev = localStorage.getItem(HERE_KEY);
    localStorage.setItem(HERE_KEY, hereId);
    if (reduce || !prev || prev === hereId) return;
    const from = WORLDS.findIndex((w) => w.id === prev);
    const to = WORLDS.findIndex((w) => w.id === hereId);
    if (from < 0 || to <= from) return;
    const pts: [number, number][] = [];
    for (const l of legs.slice(from, to)) for (let i = 0; i <= 12; i++) pts.push(l.at(i / 12));
    // the reveal happens once, after mount: the stored stop has just been read
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWalk(pts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hereId, reduce]);
  return walk;
}
