"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { WORLDS } from "@/content";
import type { CompanionStage } from "@/lib/engine/gamification";
import { Companion } from "./Companion";
import { PALETTES, mix, useLightPhase, type Palette } from "./SceneLight";
import { StopPicture } from "./StopPicture";
import { Icon } from "./ui/Icon";

/**
 * The journey as a hand-drawn travel map: Ireland, Great Britain and the north coast of France
 * (simplified coastlines), the United States in an inset across the Atlantic. The route follows the real
 * crossings of the story (road, ferry, train, plane), each drawn in its own line; the part already
 * travelled is inked, the rest pencilled. Each stop is a little drawn medallion.
 */

const VB = { w: 360, h: 400 };
/** lon/lat → map units (an equirectangular sketch, stretched for latitude ~54°N). */
const P = (lon: number, lat: number): [number, number] => [
  40 + (lon + 11) * 21,
  10 + (59.2 - lat) * 32,
];

const GB: [number, number][] = [
  [-5, 58.62],
  [-3.4, 58.65],
  [-3.05, 58.4],
  [-4.0, 57.9],
  [-3.6, 57.65],
  [-1.8, 57.6],
  [-2.1, 56.9],
  [-2.6, 56.35],
  [-3.1, 56.0],
  [-2, 55.9],
  [-1.6, 55.6],
  [-1.3, 54.8],
  [-0.4, 54.3],
  [0.1, 53.6],
  [0.3, 53.1],
  [1.7, 52.7],
  [1.6, 52.1],
  [0.9, 51.65],
  [1.4, 51.25],
  [0.9, 50.95],
  [0.3, 50.78],
  [-1.1, 50.8],
  [-2, 50.62],
  [-3.0, 50.68],
  [-3.5, 50.4],
  [-4.2, 50.35],
  [-5.1, 50.0],
  [-5.7, 50.07],
  [-5.2, 50.45],
  [-4.5, 50.95],
  [-4.2, 51.2],
  [-3.0, 51.2],
  [-2.7, 51.5],
  [-3.2, 51.42],
  [-4.3, 51.58],
  [-5.3, 51.75],
  [-5.1, 52.05],
  [-4.2, 52.4],
  [-4.1, 52.9],
  [-4.7, 52.82],
  [-4.4, 53.4],
  [-3.1, 53.35],
  [-2.95, 53.9],
  [-3.4, 54.5],
  [-3.6, 54.95],
  [-4.4, 54.72],
  [-4.95, 54.65],
  [-5.1, 55.0],
  [-4.7, 55.5],
  [-4.9, 55.9],
  [-5.6, 55.4],
  [-5.5, 56.1],
  [-5.7, 56.7],
  [-6.2, 57.35],
  [-5.7, 57.9],
  [-5.1, 58.3],
];
const IE: [number, number][] = [
  [-6.2, 55.2],
  [-5.5, 54.6],
  [-6.1, 54],
  [-6.1, 53.3],
  [-6.0, 52.6],
  [-6.35, 52.2],
  [-7.5, 52.0],
  [-8.4, 51.65],
  [-9.8, 51.5],
  [-10.4, 52.1],
  [-9.5, 52.6],
  [-9.4, 53.1],
  [-10.1, 53.5],
  [-9.9, 54.2],
  [-8.6, 54.3],
  [-8.6, 54.7],
  [-8.3, 55.2],
  [-7.3, 55.35],
];
/** The north coast of France, from the tip of Brittany to Calais, closed off the edges of the map. */
const FR: [number, number][] = [
  [-4.75, 48.35],
  [-4.6, 48.62],
  [-3.9, 48.72],
  [-3.2, 48.84],
  [-2.65, 48.53],
  [-2.3, 48.68],
  [-1.95, 48.66],
  [-1.55, 48.66],
  [-1.58, 48.95],
  [-1.7, 49.35],
  [-1.95, 49.72],
  [-1.6, 49.66],
  [-1.25, 49.7],
  [-1.15, 49.4],
  [-0.5, 49.33],
  [0.15, 49.45],
  [0.5, 49.82],
  [1.4, 50.1],
  [1.62, 50.65],
  [1.85, 50.97],
  [2.6, 51.1],
  [6, 51.4],
  [6, 46],
  [-2.2, 46],
  [-2.25, 47.15],
  [-3.1, 47.5],
  [-4.1, 47.82],
  [-4.4, 47.83],
  [-4.6, 48.05],
  [-4.75, 48.15],
];

/** A smooth closed outline through the points (Catmull-Rom → Bézier), for a hand-drawn look. */
function blob(points: [number, number][]) {
  const p = points.map(([lon, lat]) => P(lon, lat));
  const n = p.length;
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n],
      p1 = p[i],
      p2 = p[(i + 1) % n],
      p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

/** A smooth open line through map points: its path, and points along it (for Come Back's walk). */
function line(p: [number, number][]) {
  const n = p.length;
  const at = (i: number) => p[Math.max(0, Math.min(n - 1, i))];
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  const pts: [number, number][] = [p[0]];
  for (let i = 0; i < n - 1; i++) {
    const p0 = at(i - 1),
      p1 = at(i),
      p2 = at(i + 1),
      p3 = at(i + 2);
    const c1: [number, number] = [
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
    ];
    const c2: [number, number] = [
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
    ];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    for (let k = 1; k <= 6; k++) {
      const t = k / 6,
        u = 1 - t;
      pts.push([
        u * u * u * p1[0] +
          3 * u * u * t * c1[0] +
          3 * u * t * t * c2[0] +
          t * t * t * p2[0],
        u * u * u * p1[1] +
          3 * u * u * t * c1[1] +
          3 * u * t * t * c2[1] +
          t * t * t * p2[1],
      ]);
    }
  }
  return { d, pts };
}

/** The United States inset, top left, over the Atlantic. Inside it, a small sketch of the country. */
const US = { x: 8, y: 8, w: 120, h: 76 };
const U = (lon: number, lat: number): [number, number] => [
  US.x + 10 + (lon + 125) * 1.72,
  US.y + 7 + (49.5 - lat) * 2.05,
];
const US_SHAPE: [number, number][] = [
  [-124.7, 48.4],
  [-124, 46],
  [-124.3, 42],
  [-122.4, 37.8],
  [-120.6, 34.5],
  [-117.1, 32.5],
  [-111, 31.3],
  [-106.5, 31.8],
  [-104, 29.5],
  [-101.5, 29.8],
  [-99.5, 27],
  [-97.2, 25.9],
  [-97.4, 27.8],
  [-94.7, 29.4],
  [-90, 29.1],
  [-89.2, 30.2],
  [-85, 29.7],
  [-82.7, 27.5],
  [-81.2, 25.3],
  [-80.1, 26.5],
  [-81.2, 30],
  [-80.5, 32.5],
  [-76, 35],
  [-76, 37],
  [-74, 40.5],
  [-70, 41.6],
  [-70.6, 43],
  [-67, 44.8],
  [-68.8, 47.3],
  [-71.5, 45],
  [-75, 45],
  [-79, 43.4],
  [-83, 42],
  [-82.5, 45.5],
  [-84.5, 46.5],
  [-89, 48],
  [-95.2, 49],
  [-123, 49],
];
function usPath() {
  const p = US_SHAPE.map(([lon, lat]) => U(lon, lat));
  return (
    "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + "Z"
  );
}

/** Where each stop is drawn. Gilford and Belfast are pulled a little apart so both stay easy to touch. */
const STOP: Record<string, [number, number]> = {
  bretagne: P(-1.73, 48.18),
  gilford: P(-6.95, 54.05),
  belfast: P(-5.7, 54.78),
  w1: P(-9.3, 53.05),
  cork: P(-8.47, 51.9),
  wales: P(-4.8, 51.92),
  w2: P(-5.3, 50.22),
  w3: P(-0.12, 51.5),
  scotland: P(-4.22, 57.48),
  w4: U(-90.07, 29.95),
  w5: U(-120, 35.4),
};
const CHERBOURG = P(-1.62, 49.64);

type Mode = "road" | "ferry" | "train" | "plane";
/** How Lisa and Come Back reach each stop, piece by piece, following the arrival stories. */
const ROUTE: Record<string, { mode: Mode; via: [number, number][] }[]> = {
  gilford: [
    { mode: "road", via: [STOP.bretagne, P(-1.35, 48.9), CHERBOURG] },
    {
      mode: "ferry",
      via: [
        CHERBOURG,
        P(-3.4, 49.85),
        P(-6.0, 49.55),
        P(-6.6, 50.9),
        P(-6.0, 52.2),
        P(-5.75, 52.95),
        P(-6.1, 53.35),
      ],
    },
    { mode: "road", via: [P(-6.1, 53.35), P(-6.4, 53.85), STOP.gilford] },
  ],
  belfast: [
    { mode: "train", via: [STOP.gilford, P(-6.25, 54.55), STOP.belfast] },
  ],
  w1: [
    {
      mode: "train",
      via: [STOP.belfast, P(-6.9, 54.75), P(-8.2, 54.0), STOP.w1],
    },
  ],
  cork: [{ mode: "train", via: [STOP.w1, P(-8.95, 52.5), STOP.cork] }],
  wales: [
    { mode: "road", via: [STOP.cork, P(-7.5, 52.05), P(-6.4, 52.25)] },
    { mode: "ferry", via: [P(-6.4, 52.25), P(-5.6, 52.12), STOP.wales] },
  ],
  w2: [
    {
      mode: "train",
      via: [
        STOP.wales,
        P(-3.9, 51.75),
        P(-3.1, 51.55),
        P(-2.6, 51.45),
        P(-3.3, 51.05),
        P(-4.4, 50.75),
        STOP.w2,
      ],
    },
  ],
  w3: [
    {
      mode: "train",
      via: [STOP.w2, P(-4.1, 50.5), P(-2.9, 50.8), P(-1.3, 51.25), STOP.w3],
    },
  ],
  scotland: [
    {
      mode: "train",
      via: [
        STOP.w3,
        P(-1.5, 53.2),
        P(-2.2, 55.0),
        P(-3.2, 55.9),
        P(-3.9, 56.8),
        STOP.scotland,
      ],
    },
  ],
  w4: [{ mode: "plane", via: [STOP.scotland, [150, 30], [112, 40], STOP.w4] }],
  w5: [
    { mode: "train", via: [STOP.w4, U(-97, 30.4), U(-106.5, 32.2), STOP.w5] },
  ],
};

/** Ink of each kind of line, once travelled. */
const INK: Record<Mode, { stroke: string; width: number; dash?: string }> = {
  road: { stroke: "#9a6a36", width: 2.2, dash: "5 3.5" },
  ferry: { stroke: "#2c7d95", width: 2.4, dash: "0.1 4.4" },
  train: { stroke: "#4a3b2c", width: 2.2 },
  plane: { stroke: "#5d6f9c", width: 1.6, dash: "6 4" },
};

/** Which side of its medallion each stop's name sits on. */
const LABEL: Record<string, "l" | "r" | "t" | "b"> = {
  bretagne: "b",
  gilford: "l",
  belfast: "r",
  w1: "l",
  cork: "b",
  wales: "t",
  w2: "b",
  w3: "b",
  scotland: "r",
  w4: "t",
  w5: "t",
};
const SHORT: Record<string, string> = {
  bretagne: "La Chapelle",
  w1: "Ouest irlandais",
  wales: "Pembrokeshire",
  w2: "Cornouailles",
  scotland: "Highlands",
  w4: "Louisiane",
  w5: "Californie",
};

/** Where the sun goes down on the map: low over the Atlantic, west of Ireland. The moon rises in the east. */
const SUN: [number, number] = [12, 262];
const MOON: [number, number] = [330, 34];
/** Light comes from the west-north-west: shadows fall to the east-south-east. */
const SHADOW: [number, number] = [5, 4];

/** The map's light for this hour: a golden hour by day, the full sunset at dusk, moonlight at night. */
function mapLight(phase: ReturnType<typeof useLightPhase>): {
  p: Palette;
  k: number;
  night: boolean;
} {
  if (phase === "night") return { p: PALETTES.night, k: 0.55, night: true };
  if (phase === "dawn") return { p: PALETTES.dawn, k: 0.8, night: false };
  return { p: PALETTES.dusk, k: phase === "day" ? 0.6 : 0.9, night: false };
}

/** Last stop Come Back was seen at on this map, so he can walk to the new one next time. */
const HERE_KEY = "eo-map-here";

export type StopState = "done" | "current" | "open" | "locked";

export function TravelMap({
  states,
  stage,
  equipped,
  onStop,
}: {
  states: Record<string, StopState>;
  stage: CompanionStage;
  equipped: Record<string, string>;
  onStop: (worldId: string) => void;
}) {
  const reduce = useReducedMotion();
  const legs = WORLDS.slice(1).map((w) => {
    const parts = ROUTE[w.id].map((r) => ({ mode: r.mode, ...line(r.via) }));
    const all = line(
      ROUTE[w.id].flatMap((r, i) => (i ? r.via.slice(1) : r.via)),
    );
    return {
      parts,
      d: all.d,
      pts: all.pts,
      to: w,
      travelled: states[w.id] !== "locked",
    };
  });
  const latest = [...legs].reverse().find((l) => l.travelled);
  const here =
    WORLDS.find((w) => states[w.id] === "current") ?? WORLDS[WORLDS.length - 1];
  const [hx, hy] = STOP[here.id];
  const { p, k, night } = mapLight(useLightPhase(true));
  const [lx, ly] = night ? MOON : SUN;
  const walk = useWalk(here.id, legs, !!reduce);
  const water = night ? "#e6ecff" : "#3f7884";
  // a land is painted in watercolour once the journey has reached it; until then it stays in grey pencil
  const reached = (ids: string[]) => ids.some((id) => states[id] === "done" || states[id] === "current");
  const painted = [reached(["gilford", "belfast", "w1", "cork"]), reached(["wales", "w2", "w3", "scotland"]), true];
  const usPainted = reached(["w4", "w5"]);

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        className={"block w-full" + (reduce ? "" : " scene-live")}
        role="img"
        aria-label="Carte du voyage, de la Bretagne à la Californie"
      >
        <defs>
          <pattern id="tm-pencil" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <rect width="5" height="5" fill="#ebe6d8" />
            <path d="M0 0V5" stroke="#b9b2a1" strokeWidth="0.7" />
          </pattern>
          <pattern
            id="tm-waves"
            width="22"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M1 8 q5 -5 10 0 t10 0"
              fill="none"
              stroke="#9fcfd8"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </pattern>
          <linearGradient id="tm-sky" x1="0" y1="0.6" x2="1" y2="0.2">
            <stop
              offset="0"
              stopColor={p.wash ? p.wash[1] : p.glow}
              stopOpacity={0.5 * k}
            />
            <stop
              offset="0.45"
              stopColor={p.wash ? p.wash[1] : p.glow}
              stopOpacity={0.12 * k}
            />
            <stop
              offset="1"
              stopColor={p.wash ? p.wash[0] : p.glow}
              stopOpacity={0.2 * k}
            />
          </linearGradient>
          <radialGradient id="tm-bloom">
            <stop offset="0" stopColor={p.glow} stopOpacity={0.7 * k} />
            <stop offset="0.3" stopColor={p.glow} stopOpacity={0.28 * k} />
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
        <rect
          width={VB.w}
          height={VB.h}
          fill={night ? mix("#cfe9ee", "#2a3a6a", 0.55) : "#cfe9ee"}
        />
        <rect width={VB.w} height={VB.h} fill="url(#tm-waves)" opacity="0.4" />
        <rect width={VB.w} height={VB.h} fill="url(#tm-sky)" />
        <circle cx={lx} cy={ly} r="190" fill="url(#tm-bloom)" />
        {/* the sun's path on the water, glinting */}
        <g
          className={night ? "opacity-70" : undefined}
          transform={`translate(${lx - 30} ${ly - 130})`}
        >
          {[0, 1, 2, 3].map((grp) => (
            <g key={grp} className="sc-glint" fill={p.glint} style={{ animationDelay: `${grp * 0.58}s` }}>
              {GLINTS.map(([x, y, w], i) => (i % 4 === grp ? <rect key={i} x={x - w / 2} y={y} width={w} height="1.6" rx="0.8" /> : null))}
            </g>
          ))}
        </g>
        {/* land: cast shadow, warm rim on the side facing the light, pale shore, then the land itself */}
        {[IE, GB, FR].map((pts, i) => (
          <g key={i}>
            <path
              d={blob(pts)}
              transform={`translate(${night ? -SHADOW[0] * 0.5 : SHADOW[0]} ${SHADOW[1]})`}
              fill={p.shadow}
              opacity={p.shadowOpacity * 1.1}
            />
            <path
              d={blob(pts)}
              transform={night ? "translate(1.4 -1.2)" : "translate(-1.6 -1.3)"}
              fill="none"
              stroke={p.rim}
              strokeWidth="8"
              strokeLinejoin="round"
              opacity={p.rimOpacity * k}
            />
            <path
              d={blob(pts)}
              fill="#bfe0c6"
              stroke="#f6f1e2"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {painted[i] ? (
              <>
                <path d={blob(pts)} fill={["#9fcf8d", "#b4d68f", "#c6dc98"][i]} stroke="#7a9d6a" strokeWidth="1.3" />
                {/* watercolour: a second, smaller wash that leaves a darker rim, as paint does when it dries */}
                <path d={blob(pts)} transform={`translate(${[1.2, -1, 0.8][i]} ${[-0.8, 1.1, -0.6][i]})`} fill={["#c3e2a9", "#cfe4a6", "#dae8b0"][i]} opacity="0.55" />
                <path d={blob(pts)} fill="none" stroke={["#6f9e5c", "#86a95f", "#94ab66"][i]} strokeWidth="2.2" opacity="0.35" />
              </>
            ) : (
              <path d={blob(pts)} fill="url(#tm-pencil)" stroke="#8f8878" strokeWidth="1.1" strokeDasharray="3 1.6" strokeLinejoin="round" />
            )}
          </g>
        ))}
        {/* hills for texture, each with its shadow and a lit western slope */}
        {[
          [-4.9, 57.0],
          [-3.7, 56.75],
          [-5.0, 56.3],
          [-3.6, 52.5],
          [-3.1, 54.45],
          [-8.3, 53.5],
          [-9.7, 51.9],
          [-2.2, 54.1],
          [-3.9, 50.6],
          [-3.6, 48.4],
        ].map(([lon, lat], i) => {
          const [x, y] = P(lon, lat);
          return (
            <g key={i}>
              <path
                d={`M${x} ${y - 8} L${x + 8} ${y + 3} L${x + 13} ${y + 5} Z`}
                fill={p.shadow}
                opacity={p.shadowOpacity * 0.8}
              />
              <path
                d={`M${x - 7} ${y + 3} q7 -11 14 0 Z`}
                fill="#86b673"
                opacity="0.8"
              />
              <path
                d={`M${x - 7} ${y + 3} q3.5 -9.5 7 -8 Z`}
                fill={p.rim}
                opacity={p.rimOpacity * k * 0.8}
              />
            </g>
          );
        })}
        {/* mist banks drifting over the Irish Sea, the Atlantic and the Channel */}
        <g className="pointer-events-none">
          <ellipse
            className="sc-mist"
            cx="190"
            cy="190"
            rx="44"
            ry="7"
            fill="url(#tm-mist)"
            opacity={p.mistOpacity * k}
          />
          <ellipse
            className="sc-mist"
            cx="60"
            cy="300"
            rx="56"
            ry="7"
            fill="url(#tm-mist)"
            opacity={p.mistOpacity * k * 0.9}
            style={{ animationDelay: "-6s" }}
          />
          <ellipse
            className="sc-mist"
            cx="250"
            cy="318"
            rx="60"
            ry="6"
            fill="url(#tm-mist)"
            opacity={p.mistOpacity * k * 0.8}
            style={{ animationDelay: "-11s" }}
          />
        </g>
        {/* sea names, faint */}
        <g
          fontStyle="italic"
          fill={water}
          fontFamily="var(--font-display)"
          opacity="0.85"
        >
          <text x="62" y="352" textAnchor="middle" fontSize="10">
            Océan
          </text>
          <text x="62" y="364" textAnchor="middle" fontSize="10">
            Atlantique
          </text>
          <text x="224" y="339" textAnchor="middle" fontSize="8.5">
            La Manche
          </text>
          <text x="306" y="150" textAnchor="middle" fontSize="9">
            Mer du Nord
          </text>
        </g>
        {/* a compass rose in the North Sea */}
        <g transform="translate(318 74)" opacity="0.8">
          <circle r="13" fill="none" stroke={water} strokeWidth="0.8" />
          <path d="M0 -15 L3 0 L0 15 L-3 0Z" fill={water} />
          <path d="M-15 0 L0 -2.4 L15 0 L0 2.4Z" fill={water} opacity="0.55" />
          <text
            y="-18.5"
            textAnchor="middle"
            fontSize="8"
            fontWeight="800"
            fill={water}
          >
            N
          </text>
        </g>
        {/* the United States, as an inset across the Atlantic */}
        <g>
          <rect
            x={US.x + SHADOW[0]}
            y={US.y + SHADOW[1]}
            width={US.w}
            height={US.h}
            rx="10"
            fill={p.shadow}
            opacity={p.shadowOpacity}
          />
          <rect
            x={US.x}
            y={US.y}
            width={US.w}
            height={US.h}
            rx="10"
            fill="#f6efdc"
            stroke="#d9c7a6"
            strokeWidth="2"
            strokeDasharray="0"
          />
          {usPainted ? (
            <>
              <path d={usPath()} fill="#e8cf96" stroke="#c49a5a" strokeWidth="1.2" strokeLinejoin="round" />
              <path d={usPath()} transform="translate(0.8 -0.6)" fill="#f2deaf" opacity="0.55" />
            </>
          ) : (
            <path d={usPath()} fill="url(#tm-pencil)" stroke="#8f8878" strokeWidth="1" strokeDasharray="3 1.6" strokeLinejoin="round" />
          )}
          <text
            x={US.x + US.w - 8}
            y={US.y + US.h - 7}
            textAnchor="end"
            fontSize="7.5"
            fontWeight="800"
            fill="#7a5512"
            letterSpacing="1.1"
          >
            ÉTATS-UNIS
          </text>
        </g>
        {/* the low sun itself, half set on the western edge (the moon at night) */}
        <circle cx={lx} cy={ly} r={night ? 34 : 44} fill="url(#tm-halo)" />
        <circle cx={lx} cy={ly} r={night ? 9 : 13} fill="url(#tm-disc)" />
        {/* the colour of the hour over everything drawn so far */}
        <rect
          width={VB.w}
          height={VB.h}
          fill={p.grade ?? "transparent"}
          opacity={(p.gradeOpacity ?? 0) * k * 0.6}
          style={{ mixBlendMode: "multiply" }}
        />
        <rect width={VB.w} height={VB.h} filter="url(#tm-paper)" />

        {/* the route: drawn in ink only once travelled, each crossing in its own line (nothing ahead, to keep the map light) */}
        {legs.map((l, i) =>
          l.parts.map((part, j) =>
            l.travelled ? (
              <g key={`${i}-${j}`}>
                <path
                  d={part.d}
                  fill="none"
                  stroke="#fffaf0"
                  strokeWidth={INK[part.mode].width + 3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
                <path
                  d={part.d}
                  fill="none"
                  stroke={INK[part.mode].stroke}
                  strokeWidth={INK[part.mode].width}
                  strokeDasharray={INK[part.mode].dash}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {part.mode === "train" && (
                  <path
                    d={part.d}
                    fill="none"
                    stroke={INK.train.stroke}
                    strokeWidth="5"
                    strokeDasharray="0.9 4.2"
                    opacity="0.7"
                  />
                )}
              </g>
            ) : null,
          ),
        )}
        {/* Cherbourg, where the ferry leaves */}
        <g>
          <circle
            cx={CHERBOURG[0]}
            cy={CHERBOURG[1]}
            r="2.6"
            fill="#2c7d95"
            stroke="#fff"
            strokeWidth="1"
          />
          <text
            x={CHERBOURG[0] + 5}
            y={CHERBOURG[1] - 3}
            fontSize="7.5"
            fontWeight="700"
            fill="#245f72"
          >
            Cherbourg
          </text>
        </g>
        {/* the latest crossing's vehicle rides along the route */}
        {latest && !reduce && (
          <g>
            <circle r="6.5" fill="#2f9a92" stroke="#fff" strokeWidth="1.8">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path={latest.d}
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              />
            </circle>
            <g>
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path={latest.d}
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              />
              <Icon
                name={latest.to.arrival.mode}
                size={8.5}
                x={-4.25}
                y={-4.25}
                className="text-paper"
                strokeWidth={2.4}
              />
            </g>
          </g>
        )}
      </svg>

      {/* stops: drawn medallions, real buttons over the map, each with its name (pale until reached) */}
      {WORLDS.map((w) => {
        const [x, y] = STOP[w.id];
        const st = states[w.id];
        const side = LABEL[w.id];
        return (
          <div
            key={w.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(x / VB.w) * 100}%`,
              top: `${(y / VB.h) * 100}%`,
            }}
          >
            <motion.button
              type="button"
              data-stop={w.id}
              onClick={() => onStop(w.id)}
              aria-label={`Étape ${w.index} : ${w.region}${st === "done" ? ", réussie" : st === "current" ? ", tu es ici" : st === "open" ? ", ouverte" : ", verrouillée"}`}
              className={
                "relative block h-[30px] w-[30px] rounded-full border-[2.5px] bg-paper p-0 " +
                (st === "done"
                  ? "border-[#e2a93b] shadow-[0_2px_0_#b98325]"
                  : st === "current"
                    ? "border-orange shadow-[0_2px_0_var(--color-orange-edge)]"
                    : st === "open"
                      ? "border-forest shadow-[0_2px_0_var(--color-forest-edge)]"
                      : "border-[#d7cfbd] shadow-[0_1.5px_0_#bdb4a0]")
              }
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 16,
                delay: 0.1 + w.index * 0.05,
              }}
              whileTap={{ scale: 0.88 }}
            >
              {st === "current" && (
                <span
                  className="ping-soft absolute -inset-[3px] rounded-full bg-orange/45"
                  aria-hidden
                />
              )}
              <svg
                viewBox="0 0 24 24"
                className={
                  "relative h-full w-full overflow-hidden rounded-full" +
                  (st === "locked" ? " opacity-55 grayscale" : "")
                }
                aria-hidden
              >
                <defs>
                  <clipPath id={`sp-${w.id}`}>
                    <circle cx="12" cy="12" r="12" />
                  </clipPath>
                </defs>
                <rect width="24" height="24" fill="#eaf4f2" />
                <g clipPath={`url(#sp-${w.id})`}>
                  <StopPicture id={w.id} />
                </g>
              </svg>
              <span
                aria-hidden
                className={
                  "absolute -bottom-1 -right-1.5 grid h-[15px] min-w-[15px] place-items-center rounded-full border-[1.5px] border-paper px-0.5 text-[9px] font-black leading-none " +
                  (st === "done"
                    ? "bg-[#e2a93b] text-[#3d2a08]"
                    : st === "current"
                      ? "bg-[#b8572a] text-[#fffdf8]"
                      : st === "open"
                        ? "bg-forest text-[#fffdf8]"
                        : "bg-[#d7cfbd] text-[#4a453c]")
                }
              >
                {st === "done" ? (
                  <Icon name="check" size={9} strokeWidth={3.4} />
                ) : (
                  w.index
                )}
              </span>
            </motion.button>
            {
              <span
                aria-hidden
                className={
                  "pointer-events-none absolute whitespace-nowrap rounded-md bg-paper/90 px-1.5 py-px text-[10.5px] font-extrabold leading-tight shadow-[0_1px_0_rgba(0,0,0,0.08)] " +
                  (st === "current"
                    ? "text-orange-ink"
                    : st === "locked"
                      ? "bg-paper/75 font-bold text-muted"
                      : "text-ink/80") +
                  " " +
                  (w.id === "w1" ? "text-right " : "") +
                  (side === "b"
                    ? "left-1/2 top-full mt-1.5 -translate-x-1/2"
                    : side === "t"
                      ? "bottom-full left-1/2 mb-1 -translate-x-1/2"
                      : side === "l"
                        ? "right-full top-1/2 mr-1.5 -translate-y-1/2"
                        : "left-full top-1/2 ml-2 -translate-y-1/2")
                }
              >
                {w.id === "w1" ? (
                  <>
                    Ouest
                    <br />
                    irlandais
                  </>
                ) : (
                  (SHORT[w.id] ?? w.region)
                )}
              </span>
            }
          </div>
        );
      })}
      {/* Come Back walks along the route to the new stop (once), then waits there */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={false}
        animate={
          walk
            ? {
                x: [walk[0], ...walk].map(([x]) => `${(x / VB.w) * 100}%`),
                y: [walk[0], ...walk].map(([, y]) => `${(y / VB.h) * 100}%`),
              }
            : { x: `${(hx / VB.w) * 100}%`, y: `${(hy / VB.h) * 100}%` }
        }
        transition={
          walk
            ? {
                duration: WALK_HOLD + walkTime(walk),
                ease: "linear",
                times: walkTimes(walk.length + 1, walk),
              }
            : { duration: 0 }
        }
        aria-hidden
      >
        <motion.div
          className="absolute left-0 top-0 -translate-x-1/2"
          style={
            here.id === "bretagne"
              ? { marginTop: -50, marginLeft: 44 }
              : { marginTop: hy < 110 ? 18 : -70 }
          }
          initial={{ y: -20, opacity: 0 }}
          animate={
            walk ? { y: [0, 0, ...HOPS], opacity: 1 } : { y: 0, opacity: 1 }
          }
          transition={
            walk
              ? {
                  y: {
                    duration: WALK_HOLD + walkTime(walk),
                    times: [
                      0,
                      WALK_HOLD / (WALK_HOLD + walkTime(walk)),
                      ...HOPS.map(
                        (_, i) =>
                          (WALK_HOLD +
                            ((i + 1) / HOPS.length) * walkTime(walk)) /
                          (WALK_HOLD + walkTime(walk)),
                      ),
                    ],
                  },
                  opacity: { duration: 0.4, delay: 0.3 },
                }
              : { type: "spring", stiffness: 260, damping: 14, delay: 0.7 }
          }
        >
          <Companion size={54} stage={stage} equipped={equipped} mood="happy" />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Short glints on the water, in the sun's path west of Ireland (x, y, width). */
const GLINTS: [number, number, number][] = [
  [44, 104, 16],
  [58, 110, 10],
  [40, 116, 22],
  [66, 122, 12],
  [50, 128, 18],
  [78, 134, 9],
  [42, 140, 14],
  [62, 146, 20],
  [36, 154, 10],
  [74, 160, 13],
  [52, 168, 16],
  [68, 178, 9],
];

/** Come Back waits this long at the old stop before setting off (seconds). */
const WALK_HOLD = 1;
const walkTime = (pts: [number, number][]) =>
  Math.min(4.5, 1.2 + pts.length * 0.07);
/** Hops while walking: up and down, ending on the ground. */
const HOPS = [-7, 0, -7, 0, -7, 0, -7, 0, -7, 0];
/** Keyframe times: the hold at the start, then the points spread evenly over the walk. */
function walkTimes(n: number, pts: [number, number][]) {
  const hold = WALK_HOLD / (WALK_HOLD + walkTime(pts));
  return Array.from({ length: n }, (_, i) =>
    i === 0 ? 0 : hold + ((i - 1) / (n - 2)) * (1 - hold),
  );
}

/**
 * The points Come Back walks through when the current stop has changed since he was last seen on the map
 * (only forwards, along the travelled legs). Null when there is nothing to walk, or with reduced motion.
 */
function useWalk(
  hereId: string,
  legs: { to: { id: string }; pts: [number, number][] }[],
  reduce: boolean,
): [number, number][] | null {
  const [walk, setWalk] = useState<[number, number][] | null>(null);
  useEffect(() => {
    const prev = localStorage.getItem(HERE_KEY);
    localStorage.setItem(HERE_KEY, hereId);
    if (reduce || !prev || prev === hereId) return;
    const from = WORLDS.findIndex((w) => w.id === prev);
    const to = WORLDS.findIndex((w) => w.id === hereId);
    if (from < 0 || to <= from) return;
    const pts: [number, number][] = [];
    for (const l of legs.slice(from, to))
      pts.push(
        ...l.pts.filter((_, i) => i % 2 === 0 || i === l.pts.length - 1),
      );
    // the reveal happens once, after mount: the stored stop has just been read
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWalk(pts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hereId, reduce]);
  return walk;
}
