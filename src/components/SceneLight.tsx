"use client";

import { createContext, useContext } from "react";
import { useAmbience, type DayPhase } from "@/lib/ambience";
import { useDarkTheme } from "@/lib/theme";

/**
 * Low-sun lighting for the illustrated stops: one sun per scene, sitting just above the far
 * horizon, whose colour and height follow the hour (and the dark theme). Everything a scene
 * draws can ask the light where the sun is: cast shadows point away from it, the paper cut-outs
 * catch a warm rim on the side that faces it, and water glitters in a path below it.
 *
 * Only transform and opacity are ever animated here (no animated filter), and every loop is
 * gated by `.scene-live`, which reduced motion switches off.
 */

export type LightPhase = DayPhase;

/** Where the sun sits in the 320 × 160 scene; keep x between 100 and 220 so a phone hero shows it. */
export interface LightRig {
  sun: [number, number];
  /** the moon, at night */
  moon: [number, number];
  /** top of the water band, if the scene has water near the sun's column */
  water?: { y: number; h: number };
  /** a stop painted at the end of the day: daytime is shown in evening light */
  evening?: boolean;
}

/** Stops already lit this way. The others keep their poster look until they are redrawn. */
export const LIGHT_RIGS: Record<string, LightRig> = {
  bretagne: { sun: [190, 64], moon: [112, 32] },
  gilford: { sun: [128, 66], moon: [176, 36], water: { y: 127, h: 9 } },
  belfast: { sun: [176, 64], moon: [132, 32], evening: true },
  w1: { sun: [184, 66], moon: [122, 30] },
  cork: { sun: [178, 64], moon: [150, 30] },
  wales: { sun: [164, 52], moon: [176, 28] },
  w2: { sun: [180, 64], moon: [128, 28] },
  w3: { sun: [166, 66], moon: [120, 30], evening: true },
  scotland: { sun: [184, 66], moon: [120, 28] },
  w4: { sun: [134, 66], moon: [214, 32], evening: true },
  w5: { sun: [168, 64], moon: [196, 30], evening: true },
};

export interface Palette {
  /** sun disc and its bloom */
  core: string;
  glow: string;
  /** the warm edge on cut-outs facing the sun */
  rim: string;
  rimOpacity: number;
  /** cast shadows */
  shadow: string;
  shadowOpacity: number;
  /** shadow length per unit of object height */
  reach: number;
  /** wash over the sky, top and horizon */
  wash: [string, string] | null;
  washOpacity: number;
  /** colour grade over the land (multiply) */
  grade: string | null;
  gradeOpacity: number;
  /** air laid over far planes (the horizon colour of this hour) */
  air: string;
  /** air between the planes */
  mist: string;
  mistOpacity: number;
  /** glints on water */
  glint: string;
  /** lit clouds */
  cloud: [string, string];
  /** how much lower the sun sits (scene units) */
  sink: number;
  /** strength of the bloom over everything */
  bloom: number;
}

export const PALETTES: Record<LightPhase, Palette> = {
  dawn: {
    core: "#FFF3DC", glow: "#FFB48C", rim: "#FFD9BC", rimOpacity: 0.6, shadow: "#4A2E44", shadowOpacity: 0.26, reach: 1.25,
    wash: ["#B9A3D6", "#FFC2A0"], washOpacity: 0.42, grade: "#FFD2BC", gradeOpacity: 0.22,
    air: "#FFDCCB", mist: "#FFF1EA", mistOpacity: 0.7, glint: "#FFF1E2", cloud: ["#FFE8E0", "#EBB3A8"], sink: 6, bloom: 0.8,
  },
  day: {
    core: "#FFE9A6", glow: "#FFD27A", rim: "#FFF0C8", rimOpacity: 0.55, shadow: "#2E3A1F", shadowOpacity: 0.24, reach: 0.75,
    wash: null, washOpacity: 0, grade: null, gradeOpacity: 0,
    air: "#EEF0DD", mist: "#F7F6EC", mistOpacity: 0.22, glint: "#FFFDF2", cloud: ["#FFFDF8", "#E9E2D6"], sink: 0, bloom: 0.2,
  },
  dusk: {
    core: "#FFE7AE", glow: "#FF9548", rim: "#FFB46A", rimOpacity: 0.85, shadow: "#3A1F3E", shadowOpacity: 0.32, reach: 1.7,
    wash: ["#6E5BA6", "#FF9A5C"], washOpacity: 0.62, grade: "#F0905E", gradeOpacity: 0.3,
    air: "#FFB98F", mist: "#FFD2B0", mistOpacity: 0.55, glint: "#FFE0A8", cloud: ["#FFD3B4", "#C8708A"], sink: 9, bloom: 1,
  },
  night: {
    core: "#F4F1E6", glow: "#9DB4E2", rim: "#C9D8F2", rimOpacity: 0.35, shadow: "#0B1030", shadowOpacity: 0.22, reach: 0.45,
    wash: ["#0E1638", "#2C3A6E"], washOpacity: 0.82, grade: "#2A3466", gradeOpacity: 0.6,
    air: "#34437A", mist: "#9FB0D8", mistOpacity: 0.35, glint: "#DCE6FF", cloud: ["#5E6A92", "#3A4470"], sink: 0, bloom: 0.45,
  },
};

export interface Light {
  on: boolean;
  /** depth heroes get the full rig (clock, mist, bloom); small postcards only the sun and shadows */
  rich: boolean;
  phase: LightPhase;
  rig: LightRig;
  p: Palette;
  /** where the light comes from this hour (sun, or moon at night) */
  src: [number, number];
  /** id builder of the scene, for gradients defined once */
  g: (k: string) => string;
}

export const LightCtx = createContext<Light | null>(null);
export const useLight = () => useContext(LightCtx);

/** The phase a scene is lit with: the clock, pushed to evening light in the dark theme. */
export function useLightPhase(rich: boolean): LightPhase {
  const { phase } = useAmbience();
  const dark = useDarkTheme();
  if (!rich) return "day";
  if (dark) return phase === "night" ? "night" : "dusk";
  return phase;
}

/** `clock`: follow the real hour, even at stops that are usually shown in their evening light. */
export function makeLight(worldId: string, phase: LightPhase, rich: boolean, g: (k: string) => string, clock = false): Light | null {
  const rig = LIGHT_RIGS[worldId];
  if (!rig) return null;
  if (rig.evening && phase === "day" && !clock) phase = "dusk";
  const p = PALETTES[phase];
  const src: [number, number] = phase === "night" ? rig.moon : [rig.sun[0], rig.sun[1] + p.sink];
  return { on: true, rich, phase, rig, p, src, g };
}

/* ------------------------------------------------------------------ */
/* Pieces a scene places in its layers                                 */
/* ------------------------------------------------------------------ */

/** Gradients shared by the pieces below, defined once per scene. */
export function LightDefs() {
  const l = useLight();
  if (!l) return null;
  const { g, p } = l;
  return (
    <defs>
      <radialGradient id={g("lt-bloom")}>
        <stop offset="0" stopColor={p.glow} stopOpacity={0.85 * p.bloom} />
        <stop offset="0.22" stopColor={p.glow} stopOpacity={0.4 * p.bloom} />
        <stop offset="0.6" stopColor={p.glow} stopOpacity={0.1 * p.bloom} />
        <stop offset="1" stopColor={p.glow} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={g("lt-disc")}>
        <stop offset="0" stopColor="#FFFDF0" />
        <stop offset="0.45" stopColor={p.core} />
        <stop offset="1" stopColor={l.phase === "day" || l.phase === "night" ? p.core : p.glow} />
      </radialGradient>
      <linearGradient id={g("lt-streak")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.core} stopOpacity="0" />
        <stop offset="0.5" stopColor={p.core} stopOpacity="1" />
        <stop offset="1" stopColor={p.core} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={g("lt-shR")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.shadow} stopOpacity={p.shadowOpacity} />
        <stop offset="1" stopColor={p.shadow} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={g("lt-shL")} x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor={p.shadow} stopOpacity={p.shadowOpacity} />
        <stop offset="1" stopColor={p.shadow} stopOpacity="0" />
      </linearGradient>
      {p.wash && (
        <linearGradient id={g("lt-wash")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.wash[0]} />
          <stop offset="1" stopColor={p.wash[1]} />
        </linearGradient>
      )}
      <linearGradient id={g("lt-mist")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={p.mist} stopOpacity="0" />
        <stop offset="0.5" stopColor={p.mist} stopOpacity="1" />
        <stop offset="1" stopColor={p.mist} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={g("lt-path")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={p.glint} stopOpacity="0.55" />
        <stop offset="1" stopColor={p.glint} stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/** Colour of the hour over the sky, under everything else. */
export function SkyWash() {
  const l = useLight();
  if (!l?.p.wash) return null;
  return <rect width="320" height="160" fill={`url(#${l.g("lt-wash")})`} opacity={l.p.washOpacity} />;
}

/** The low sun (or the moon): a soft disc with a halo, set just above the far hills. */
export function LowSun() {
  const l = useLight();
  if (!l) return null;
  const [x, y] = l.src;
  const night = l.phase === "night";
  const r = night ? 7 : 11;
  return (
    <g>
      <circle className="sc-glow" cx={x} cy={y} r={r * 4.2} fill={`url(#${l.g("lt-bloom")})`} />
      <circle cx={x} cy={y} r={r} fill={`url(#${l.g("lt-disc")})`} />
      {night && <circle cx={x + 2.6} cy={y - 1.6} r={r * 0.82} fill="#2C3A6E" opacity="0.55" />}
    </g>
  );
}

/** Sun-side bloom over the whole picture: the haze a low sun pours over the hills (screen blend). */
export function Bloom() {
  const l = useLight();
  if (!l?.rich) return null;
  const [x, y] = l.src;
  return (
    <g style={{ mixBlendMode: "screen" }} pointerEvents="none">
      <circle className="sc-glow" cx={x} cy={y} r={l.phase === "night" ? 60 : l.phase === "day" ? 80 : 110} fill={`url(#${l.g("lt-bloom")})`} opacity={l.phase === "night" ? 0.5 : 0.75} />
      {(l.phase === "dusk" || l.phase === "dawn") && (
        <g className="sc-streak" opacity="0.5">
          <rect x={x - 110} y={y - 0.4} width="220" height="0.8" fill={`url(#${l.g("lt-streak")})`} opacity="0.7" />
          <rect x={x - 70} y={y + 3} width="140" height="0.5" fill={`url(#${l.g("lt-streak")})`} opacity="0.5" />
        </g>
      )}
    </g>
  );
}

/** Colour of the hour over the land (multiply), so every plane takes the same light. */
export function Grade() {
  const l = useLight();
  if (!l?.p.grade) return null;
  return (
    <g style={{ mixBlendMode: "multiply" }} pointerEvents="none">
      <rect width="320" height="160" fill={l.p.grade} opacity={l.p.gradeOpacity} />
    </g>
  );
}

/**
 * A cast shadow on the ground, pointing away from the light. (x, y) is where the object touches
 * the ground, w its width there, h its height. The further from the sun's column, the more the
 * shadow swings sideways; a low sun stretches it.
 */
export function CastShadow({ x, y, w, h, soft = 1 }: { x: number; y: number; w: number; h: number; soft?: number }) {
  const l = useLight();
  if (!l) return null;
  const len = h * l.p.reach;
  const side = Math.max(-1.3, Math.min(1.3, (x - l.src[0]) / 70));
  const dx = len * side;
  const dy = len * 0.38;
  const right = dx >= 0;
  const tip = w * 0.7;
  return (
    <path
      d={`M${x - w / 2} ${y}L${x + w / 2} ${y}L${x + tip / 2 + dx} ${y + dy}L${x - tip / 2 + dx} ${y + dy}Z`}
      fill={`url(#${l.g(right ? "lt-shR" : "lt-shL")})`}
      opacity={soft}
    />
  );
}

/** A path of glints on water, under the sun's column, twinkling (opacity only). */
export function Glitter({ y, h, spread = 26 }: { y: number; h: number; spread?: number }) {
  const l = useLight();
  if (!l) return null;
  const x = l.src[0];
  const rows = Math.max(3, Math.round(h / 1.8));
  return (
    <g pointerEvents="none">
      <path d={`M${x - 6} ${y}L${x + 6} ${y}L${x + spread} ${y + h}L${x - spread} ${y + h}Z`} fill={`url(#${l.g("lt-path")})`} opacity={l.phase === "night" ? 0.5 : 0.8} />
      {/* four groups twinkle in turn: one animation per group, not one per glint, keeps the phone cool */}
      {[0, 1, 2, 3].map((grp) => (
        <g key={grp} className="sc-glint" fill={l.p.glint} style={{ animationDelay: `${-grp * 0.58}s` }}>
          {Array.from({ length: rows }, (_, i) => {
            const t = (i + 0.5) / rows;
            const half = 6 + (spread - 6) * t;
            return [-0.6, -0.15, 0.35, 0.75].map((k, j) =>
              (i * 3 + j) % 4 === grp ? (
                <rect key={`${i}-${j}`} x={x + half * k - 1.4} y={y + t * h - 0.35} width={2.4 + ((i + j) % 3)} height="0.7" rx="0.35" />
              ) : null,
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** A slow bank of mist lying between two planes (translate only). */
export function MistBank({ y, h, delay = 0, opacity = 1 }: { y: number; h: number; delay?: number; opacity?: number }) {
  const l = useLight();
  if (!l?.rich) return null;
  return (
    <g className="sc-bank" style={{ animationDelay: `${delay}s` }} pointerEvents="none">
      <rect x="-60" y={y} width="440" height={h} fill={`url(#${l.g("lt-mist")})`} opacity={l.p.mistOpacity * opacity} />
    </g>
  );
}

/** Air laid over a plane (its own outline): the further it is, the closer to the sky it gets. */
export function Air({ d, opacity }: { d: string; opacity: number }) {
  const l = useLight();
  if (!l) return null;
  const k = l.phase === "day" ? 0.6 : 1;
  return <path d={d} fill={l.p.air} opacity={opacity * k} pointerEvents="none" />;
}

/** Mixes a hex colour toward another (t = 0 keeps a, 1 gives b). */
export function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

/** How much the nearest plane falls into shadow against a low sun. */
export const BACKLIGHT: Record<LightPhase, number> = { dawn: 0.32, day: 0.18, dusk: 0.42, night: 0.55 };
