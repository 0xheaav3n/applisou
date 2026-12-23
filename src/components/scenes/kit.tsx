"use client";

import { createContext, useContext, type ReactNode } from "react";
import { Glitter, LowSun, useLight } from "../SceneLight";

/**
 * The toolkit every illustrated stop is drawn with: depth layers, far planes, gradients,
 * the sun, clouds, birds and water. Each stop lives in its own file next to this one.
 */

export const DepthCtx = createContext<{ on: boolean; cut: string; far?: string; air?: string; haze: string }>({ on: false, cut: "", haze: "#fff" });

/** A distant plane: soft, and closer to the colour of the sky. Only static shapes go inside. */
export function Far({ children }: { children: ReactNode }) {
  const deep = useContext(DepthCtx);
  return <g filter={deep.air}>{children}</g>;
}


/* Deterministic little random generator, so every scene always draws the same grass. */
export function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}


export type SceneProps = { g: (k: string) => string };

/* ------------------------------------------------------------------ */
/* Toolkit                                                             */
/* ------------------------------------------------------------------ */

/** Vertical linear gradient. */
export function LG({ id, stops, x2 = "0", y2 = "1" }: { id: string; stops: [string, string, number?][]; x2?: string; y2?: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </linearGradient>
  );
}

export function RG({ id, stops }: { id: string; stops: [string, string, number?][] }) {
  return (
    <radialGradient id={id}>
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </radialGradient>
  );
}

/** One depth layer: used for the staggered entrance. */
export function L({ d, children, over, under }: { d: 1 | 2 | 3 | 4 | 5; children?: ReactNode; over?: ReactNode; under?: ReactNode }) {
  const deep = useContext(DepthCtx);
  if (!deep.on)
    return (
      <g className={`ly ly-${d}`}>
        {under}
        {children}
        {over}
      </g>
    );
  return (
    <g className={`px px-${d}`}>
      {/* aerial perspective: each nearer plane leaves a little more air over the ones behind */}
      {(d === 2 || d === 3) && <rect x="-40" y="-40" width="400" height="240" fill={deep.haze} opacity="0.06" />}
      {/* moving water and the like sit under the cut-out, outside its filter */}
      {under && <g className={`ly ly-${d}`}>{under}</g>}
      <g className={`ly ly-${d}`} filter={d === 2 || d === 3 ? deep.cut : undefined}>
        {children}
      </g>
      {/* moving details sit outside the filtered cut-out, so the filter is never redrawn per frame */}
      {over && <g className={`ly ly-${d}`}>{over}</g>}
    </g>
  );
}


export function Sun({ g, cx, cy, r, core, glow, rays }: SceneProps & { cx: number; cy: number; r: number; core: string; glow: string; rays?: boolean }) {
  const light = useLight();
  if (light) return <LowSun />;
  return (
    <g>
      <RG id={g("sunglow")} stops={[["0", glow, 0.75], ["0.35", glow, 0.28], ["1", glow, 0]]} />
      <circle className="sc-glow" cx={cx} cy={cy} r={r * 5} fill={`url(#${g("sunglow")})`} />
      {rays && (
        <g className="sc-rays" style={{ transformOrigin: `${cx}px ${cy}px` }} opacity="0.16">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${cx} ${cy} L${cx + 260 * Math.cos((i * Math.PI) / 6 - 0.06)} ${cy + 260 * Math.sin((i * Math.PI) / 6 - 0.06)} L${cx + 260 * Math.cos((i * Math.PI) / 6 + 0.06)} ${cy + 260 * Math.sin((i * Math.PI) / 6 + 0.06)}Z`} fill={glow} />
          ))}
        </g>
      )}
      <circle cx={cx} cy={cy} r={r} fill={core} />
    </g>
  );
}

export function Cloud({ x, y, s = 1, tint: t, shade: sh, delay = 0 }: { x: number; y: number; s?: number; tint?: string; shade?: string; delay?: number }) {
  const light = useLight();
  const tint = t ?? light?.p.cloud[0] ?? "#FFFDF8";
  const shade = sh ?? light?.p.cloud[1] ?? "#E9E2D6";
  return (
    <g className="sc-cloud" style={{ animationDelay: `${delay}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-26 6c0-6 6-10 12-8 2-8 12-12 20-7 4-6 15-6 18 2 7-1 12 4 11 10Z" fill={tint} opacity="0.92" />
        <path d="M-26 6h61c0 3-2 4-5 4h-52c-3 0-4-2-4-4Z" fill={shade} opacity="0.85" />
      </g>
    </g>
  );
}

export function Birds({ y, delay = 0, color = "#2A2925", s = 1 }: { y: number; delay?: number; color?: string; s?: number }) {
  return (
    <g className="sc-fly" style={{ animationDelay: `${delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${s})`} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round">
        <path className="sc-flap" d="M0 0q3-3 6 0q3-3 6 0" />
        <path className="sc-flap" style={{ animationDelay: "-0.3s" }} d="M14 -6q2.5-2.5 5 0q2.5-2.5 5 0" />
      </g>
    </g>
  );
}

/** Water: gradient body, a few slow shimmering highlights. */
export function Water({ g, y, top, bottom, glint = "#FFFFFF", lines, path = 26 }: SceneProps & { y: number; top: string; bottom: string; glint?: string; lines: [number, number, number][]; path?: number }) {
  const light = useLight();
  return (
    <g>
      <LG id={g("water")} stops={[["0", top], ["1", bottom]]} />
      <rect y={y} width="320" height={160 - y} fill={`url(#${g("water")})`} />
      {/* the sun's path on the water */}
      {light && <Glitter y={y + 0.4} h={Math.min(path, 160 - y)} spread={Math.min(34, path)} />}
      <g stroke={light?.p.glint ?? glint} strokeLinecap="round" fill="none">
        {lines.map(([x, ly, w], i) => (
          <path key={i} className="sc-shimmer" style={{ animationDelay: `${-i * 0.9}s` }} d={`M${x} ${ly}h${w}`} strokeWidth={ly > y + 25 ? 1.6 : 1.1} opacity="0.55" />
        ))}
      </g>
    </g>
  );
}


/* ------------------------------------------------------------------ */
/* Shared pieces for the detailed scenes                               */
/* ------------------------------------------------------------------ */

/** A broadleaf tree: trunk, three crowns, a lit side (towards the light) and a shaded one. */
export function Tree({ x, y, r, c = "#5E8E4E", lit = "#8DBA6E", dark = "#3F6B38", trunk = "#5A4030" }: { x: number; y: number; r: number; c?: string; lit?: string; dark?: string; trunk?: string }) {
  return (
    <g>
      <path d={`M${x - r * 0.12} ${y}l${r * 0.06} -${r * 1.1}h${r * 0.12}l${r * 0.06} ${r * 1.1}Z`} fill={trunk} />
      <circle cx={x + r * 0.35} cy={y - r * 1.25} r={r * 0.72} fill={dark} />
      <circle cx={x - r * 0.4} cy={y - r * 1.2} r={r * 0.68} fill={c} />
      <circle cx={x} cy={y - r * 1.7} r={r * 0.8} fill={c} />
      <circle cx={x - r * 0.28} cy={y - r * 1.95} r={r * 0.42} fill={lit} opacity="0.8" />
      <circle cx={x - r * 0.7} cy={y - r * 1.35} r={r * 0.28} fill={lit} opacity="0.6" />
    </g>
  );
}

/** A conifer: stacked tiers, lit on one edge. */
export function Pine({ x, y, h, c = "#2F5A43", lit = "#4E7E5C" }: { x: number; y: number; h: number; c?: string; lit?: string }) {
  const w = h * 0.42;
  return (
    <g>
      <path d={`M${x} ${y - h}L${x + w / 2} ${y - h * 0.25}H${x - w / 2}Z`} fill={c} />
      <path d={`M${x} ${y - h * 0.72}L${x + w * 0.62} ${y}H${x - w * 0.62}Z`} fill={c} />
      <path d={`M${x} ${y - h}L${x - w / 2} ${y - h * 0.25}H${x - w * 0.15}ZM${x} ${y - h * 0.72}L${x - w * 0.62} ${y}H${x - w * 0.2}Z`} fill={lit} opacity="0.7" />
      <rect x={x - 0.6} y={y - 0.4} width="1.2" height="2.4" fill="#4A3426" />
    </g>
  );
}

/** A grid of small windows (lit ones are drawn separately, over the cut-out). */
export function Windows({ x, y, cols, rows, w = 2, h = 2.6, gx = 3.6, gy = 4.4, fill = "#4F5D6A" }: { x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number; fill?: string }) {
  let d = "";
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) d += `M${x + c * gx} ${y + r * gy}h${w}v${h}h-${w}Z`;
  return <path d={d} fill={fill} />;
}

/** A dry-stone wall along a path: a band with its stones picked out. */
export function StoneWall({ d, c = "#B9B2A2", stones = "#8C8576" }: { d: string; c?: string; stones?: string }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={c} strokeWidth="2.6" />
      <path d={d} stroke={stones} strokeWidth="2.6" strokeDasharray="1.2 2.1" opacity="0.55" />
      <path d={d} stroke="#E9E4D6" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6" transform="translate(0 -1)" />
    </g>
  );
}

/** A sheep, seen from the side. */
export function Sheep({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-1.6 0v2.2M1.8 0v2.2" stroke="#2A2622" strokeWidth="0.7" />
      <ellipse cx="0" cy="-1.4" rx="3.6" ry="2.4" fill="#F4F0E6" />
      <circle cx="-1.8" cy="-2.6" r="1.3" fill="#FFFFFF" />
      <ellipse cx="3.6" cy="-2" rx="1.2" ry="1" fill="#2A2622" />
    </g>
  );
}

/** A small figure, walking or standing (just enough to give the scale). */
export function Figure({ x, y, c = "#3A3448", s = 1, hat }: { x: number; y: number; c?: string; s?: number; hat?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-0.9 0l0.5-3.6M0.9 0l-0.4-3.6" stroke={c} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M-1.2-3.4l0.3-3.4h1.8l0.3 3.4Z" fill={c} />
      <circle cx="0" cy="-7.8" r="0.95" fill={c} />
      {hat && <path d="M-1.2-8.4h2.4l-0.3-0.9h-1.8Z" fill={hat} />}
    </g>
  );
}

/** Rows of a ploughed or planted field, following its slope. */
export function Furrows({ x, y, w, h, n, c, skew = 0 }: { x: number; y: number; w: number; h: number; n: number; c: string; skew?: number }) {
  let d = "";
  for (let i = 1; i < n; i++) {
    const yy = y + (h * i) / n;
    d += `M${x + skew * (i / n)} ${yy}h${w}`;
  }
  return <path d={d} stroke={c} strokeWidth="0.45" opacity="0.5" />;
}
