"use client";

import { createContext, useContext, useEffect, useId, useRef, type ReactNode } from "react";
import { WORLD_BY_ID } from "@/content";
import { Air, BACKLIGHT, Bloom, CastShadow, Glitter, Grade, LightCtx, LightDefs, LowSun, MistBank, SkyWash, makeLight, mix, useLight, useLightPhase } from "./SceneLight";

/**
 * Original illustrations for each stop of the journey, drawn as vintage travel posters:
 * gradient skies, layered landscapes fading into haze, low sun and soft paper grain.
 * Pure SVG (scalable, no external assets). Motion lives in globals.css under `.scene-live`,
 * and the layered entrance under `.scene-enter`; both are switched off by reduced motion.
 *
 * With `depth`, the poster becomes a paper diorama: every plane is cut out of paper and casts
 * a soft shadow on the one behind, distant planes sink into the air, grass sways in front and
 * motes of light drift in the sun. With `parallax`, the planes slide at different speeds as the
 * page scrolls (and as the pointer moves on a computer).
 */
export function WorldScene({
  worldId,
  className,
  locked,
  animated = true,
  enter = false,
  depth = false,
  parallax = false,
}: {
  worldId: string;
  className?: string;
  locked?: boolean;
  animated?: boolean;
  /** play the layered "poster assembles itself" entrance */
  enter?: boolean;
  /** paper-cut diorama: layer shadows, aerial haze, swaying foreground, light motes */
  depth?: boolean;
  /** planes move at different speeds with scroll and pointer */
  parallax?: boolean;
}) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (k: string) => `${k}-${raw}`;
  const ref = useRef<SVGSVGElement>(null);
  useParallax(ref, parallax && !locked);
  const Scene = SCENES[worldId];
  const rich = depth && !locked;
  const cls = [className, animated && !locked ? "scene-live" : "", enter && !locked ? "scene-enter" : "", rich ? "scene-deep" : ""].filter(Boolean).join(" ");
  const haze = WORLD_BY_ID[worldId]?.palette.sky ?? "#E8EBD5";
  const phase = useLightPhase(rich);
  const light = locked ? null : makeLight(worldId, phase, rich, g);
  // shadows of the cut-outs fall away from the light, and their lit rim faces it
  const away = light ? Math.max(-1, Math.min(1, (160 - light.src[0]) / 40)) : 0;
  return (
    <svg
      ref={ref}
      viewBox="0 0 320 160"
      className={cls}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
      style={locked ? { filter: "grayscale(0.9) contrast(0.9) brightness(1.08)", opacity: 0.7 } : undefined}
    >
      {rich && (
        <filter id={g("cut")} x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB">
          {/* soft shadow of the paper plane on the one behind it */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
          <feOffset in="blur" dx={away * 1.2} dy="0.7" result="drop" />
          <feFlood floodColor="#24180c" floodOpacity="0.46" />
          <feComposite in2="drop" operator="in" result="shadow" />
          {/* a thin light rim along the top edge, where the cut catches the sun */}
          <feOffset in="SourceAlpha" dx={away * 0.6} dy="0.75" result="down" />
          <feComposite in="SourceAlpha" in2="down" operator="out" result="edge" />
          <feFlood floodColor={light?.p.rim ?? "#FFF8E6"} floodOpacity={light?.p.rimOpacity ?? 0.55} />
          <feComposite in2="edge" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      )}
      {rich && light && (
        // distant planes go soft (a static blur: nothing animated lives inside it)
        <filter id={g("far")} x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="0.55" />
        </filter>
      )}
      {light && (
        // the air of the hour laid over a distant plane, inside its own outline (static content only)
        <filter id={g("air")} x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
          {rich && <feGaussianBlur in="SourceGraphic" stdDeviation="0.55" result="soft" />}
          <feFlood floodColor={light.p.air} floodOpacity={(rich ? 0.38 : 0.2) * (light.phase === "day" ? 0.6 : 1)} />
          <feComposite in2={rich ? "soft" : "SourceGraphic"} operator="in" result="tint" />
          <feMerge>
            <feMergeNode in={rich ? "soft" : "SourceGraphic"} />
            <feMergeNode in="tint" />
          </feMerge>
        </filter>
      )}
      <LightCtx.Provider value={light}>
        <LightDefs />
        <DepthCtx.Provider value={{ on: rich, cut: `url(#${g("cut")})`, far: rich && light ? `url(#${g("far")})` : undefined, air: light ? `url(#${g("air")})` : undefined, haze }}>
          {Scene && <Scene g={g} />}
        </DepthCtx.Provider>
        {/* Gilford places its own grade and bloom around the river glints */}
        {worldId !== "gilford" && (
          <>
            <Grade />
            <Bloom />
          </>
        )}
        {rich && <Motes worldId={worldId} />}
        {rich && <Foreground worldId={worldId} />}
      </LightCtx.Provider>
      <Grain g={g} />
    </svg>
  );
}

const DepthCtx = createContext<{ on: boolean; cut: string; far?: string; air?: string; haze: string }>({ on: false, cut: "", haze: "#fff" });

/** A distant plane: soft, and closer to the colour of the sky. Only static shapes go inside. */
function Far({ children }: { children: ReactNode }) {
  const deep = useContext(DepthCtx);
  return <g filter={deep.air}>{children}</g>;
}

/** Feeds --sy (how far the scene has scrolled away, 0 to 1) and --px (pointer, -1 to 1) to the CSS. */
function useParallax(ref: React.RefObject<SVGSVGElement | null>, on: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.reducedMotion === "true") return;
    let raf = 0;
    let px = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const sy = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
      el.style.setProperty("--sy", sy.toFixed(3));
      el.style.setProperty("--px", px.toFixed(3));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      queue();
    };
    apply();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", move);
    };
  }, [ref, on]);
}

/* Deterministic little random generator, so every scene always draws the same grass. */
function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Fg = { dark: string; light: string; flowers: string[]; kind: "grass" | "reeds" };
const FOREGROUND: Record<string, Fg | null> = {
  bretagne: { dark: "#3E6E38", light: "#72A85E", flowers: ["#F5D04C", "#FFF6E4"], kind: "grass" },
  cork: null,
  gilford: { dark: "#3B6E37", light: "#6FA75E", flowers: ["#F6CF4A", "#FFF6E4"], kind: "grass" },
  belfast: null,
  w1: { dark: "#3D6B3C", light: "#6E9F5C", flowers: ["#FFF6E4", "#E6B3D8"], kind: "grass" },
  wales: { dark: "#3F6E3A", light: "#76A862", flowers: ["#F3A6BD", "#FFF6E4"], kind: "grass" },
  w2: { dark: "#4C7442", light: "#86AD6A", flowers: ["#F5C842", "#FFF6E4"], kind: "grass" },
  w3: null,
  scotland: { dark: "#5A5236", light: "#8C7F55", flowers: ["#9B6BC2", "#B98AD8"], kind: "grass" },
  w4: { dark: "#2F5238", light: "#557C52", flowers: ["#7A4A2A"], kind: "reeds" },
  w5: { dark: "#9C7A3A", light: "#D6B064", flowers: ["#F08A3C", "#F5B04A"], kind: "grass" },
};

/** Grass and flowers framing the bottom of the poster, swaying gently, nearest to the eye. */
function Foreground({ worldId }: { worldId: string }) {
  const light = useLight();
  const base = FOREGROUND[worldId];
  if (!base) return null;
  // the nearest plane stands against the low sun: it falls into shadow
  const k = light ? BACKLIGHT[light.phase] : 0;
  const f = light ? { ...base, dark: mix(base.dark, light.p.shadow, k), light: mix(base.light, light.p.shadow, k * 0.8) } : base;
  const rnd = seeded(worldId);
  const tufts: ReactNode[] = [];
  for (let x = 58; x <= 262; x += 7 + rnd() * 6) {
    const edge = Math.min(1, Math.abs(x - 160) / 100);
    const h = 4 + 20 * edge ** 1.6 + rnd() * 5;
    if (h < 6 && rnd() < 0.5) continue;
    const blades = 3 + Math.floor(rnd() * 3);
    const lean = (x < 160 ? 1 : -1) * (1 + rnd() * 2);
    const flower = f.kind === "grass" && rnd() < 0.35 && h > 9;
    tufts.push(
      <g key={x} className="sc-sway" style={{ animationDelay: `${-rnd() * 4}s`, animationDuration: `${3 + rnd() * 2}s` }}>
        {Array.from({ length: blades }, (_, i) => {
          const bx = x + (i - blades / 2) * 1.6;
          const bh = h * (0.65 + rnd() * 0.45);
          const bl = lean * (0.6 + rnd()) + (i - blades / 2) * 0.9;
          return f.kind === "reeds" ? (
            <g key={i}>
              <path d={`M${bx} 163Q${bx + bl * 0.3} ${163 - bh * 0.6} ${bx + bl * 0.5} ${163 - bh * 1.25}`} stroke={i % 2 ? f.dark : f.light} strokeWidth="1.1" fill="none" strokeLinecap="round" />
              {i === 0 && h > 12 && <rect x={bx + bl * 0.5 - 1} y={163 - bh * 1.25 - 1} width="2" height="6" rx="1" fill={f.flowers[0]} />}
            </g>
          ) : (
            <path key={i} d={`M${bx - 1} 163Q${bx + bl * 0.4} ${163 - bh * 0.55} ${bx + bl} ${163 - bh}Q${bx + bl * 0.3} ${163 - bh * 0.5} ${bx + 1} 163Z`} fill={i % 2 ? f.dark : f.light} />
          );
        })}
        {flower && <circle cx={x + lean * 1.4} cy={163 - h - 0.5} r={1.5 + rnd() * 0.6} fill={f.flowers[Math.floor(rnd() * f.flowers.length)]} />}
      </g>,
    );
  }
  return (
    <g className="px px-fg">
      {tufts}
    </g>
  );
}

/** Specks of pollen and dust catching the light. */
function Motes({ worldId }: { worldId: string }) {
  const light = useLight();
  const rnd = seeded(`${worldId}-motes`);
  return (
    <g className="px px-3" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <circle
          key={i}
          className="sc-mote"
          cx={70 + rnd() * 180}
          cy={50 + rnd() * 90}
          r={0.45 + rnd() * 0.7}
          fill={light?.p.glint ?? "#FFF6D6"}
          style={{ animationDelay: `${-rnd() * 9}s`, animationDuration: `${7 + rnd() * 6}s` }}
        />
      ))}
    </g>
  );
}

type SceneProps = { g: (k: string) => string };

/* ------------------------------------------------------------------ */
/* Toolkit                                                             */
/* ------------------------------------------------------------------ */

/** Vertical linear gradient. */
function LG({ id, stops, x2 = "0", y2 = "1" }: { id: string; stops: [string, string, number?][]; x2?: string; y2?: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </linearGradient>
  );
}

function RG({ id, stops }: { id: string; stops: [string, string, number?][] }) {
  return (
    <radialGradient id={id}>
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </radialGradient>
  );
}

/** One depth layer: used for the staggered entrance. */
function L({ d, children, over, under }: { d: 1 | 2 | 3 | 4 | 5; children?: ReactNode; over?: ReactNode; under?: ReactNode }) {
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

/** Paper grain over the whole poster. */
function Grain({ g }: SceneProps) {
  return (
    <>
      <filter id={g("grain")} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.55 0" />
      </filter>
      <rect width="320" height="160" filter={`url(#${g("grain")})`} opacity="0.22" style={{ mixBlendMode: "multiply" }} />
      {/* soft vignette */}
      <RG id={g("vig")} stops={[["0.55", "#000", 0], ["1", "#2a1d10", 0.22]]} />
      <rect width="320" height="160" fill={`url(#${g("vig")})`} />
    </>
  );
}

function Sun({ g, cx, cy, r, core, glow, rays }: SceneProps & { cx: number; cy: number; r: number; core: string; glow: string; rays?: boolean }) {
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

function Cloud({ x, y, s = 1, tint: t, shade: sh, delay = 0 }: { x: number; y: number; s?: number; tint?: string; shade?: string; delay?: number }) {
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

function Birds({ y, delay = 0, color = "#2A2925", s = 1 }: { y: number; delay?: number; color?: string; s?: number }) {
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
function Water({ g, y, top, bottom, glint = "#FFFFFF", lines, path = 26 }: SceneProps & { y: number; top: string; bottom: string; glint?: string; lines: [number, number, number][]; path?: number }) {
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
/* 0. Brittany: the bocage at home, a stone longère and Come Back's box */
/* ------------------------------------------------------------------ */
function Brittany({ g }: SceneProps) {
  const hedge: [number, number, number][] = [[8, 96, 9], [26, 93, 11], [46, 95, 8], [62, 92, 10], [228, 90, 9], [246, 88, 12], [266, 91, 9], [286, 88, 11], [306, 90, 9]];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#A9CBD8"], ["0.55", "#DCE7E2"], ["1", "#F5E3C2"]]} />
      <LG id={g("far")} stops={[["0", "#9DBBA6"], ["1", "#C3D5BE"]]} />
      <LG id={g("mid")} stops={[["0", "#7EAE6E"], ["1", "#A4C98C"]]} />
      <LG id={g("near")} stops={[["0", "#6A9B58"], ["1", "#466F3C"]]} />
      <LG id={g("slate")} stops={[["0", "#5B6673"], ["1", "#3D4651"]]} />
      <LG id={g("granite")} stops={[["0", "#D9D2C3"], ["1", "#BEB4A1"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={250} cy={46} r={11} core="#FFF0C8" glow="#FFDC94" rays />
        <Cloud x={92} y={26} s={1.05} delay={-2} />
        <Cloud x={196} y={18} s={0.7} delay={-7} />
        <Cloud x={300} y={34} s={0.55} delay={-11} />
      </L>
      <L d={1}>
        <Far>
          <path d="M0 92C36 80 70 82 104 88 140 78 182 76 220 84 258 76 290 78 320 84V112H0Z" fill={`url(#${g("far")})`} />
          {/* a village spire far away across the fields */}
          <g fill="#A7BAB0">
            <rect x="150" y="70" width="8" height="12" />
            <path d="M150 70l4-16 4 16Z" />
          </g>
        </Far>
      </L>
      <MistBank y={86} h={16} delay={-5} />
      <L d={2}>
        <path d="M0 104C48 92 104 94 152 102 204 92 262 92 320 100V136H0Z" fill={`url(#${g("mid")})`} />
        {/* the bocage: hedges of oaks on their earth banks */}
        <g>
          <path d="M0 104C40 99 80 100 118 106" stroke="#5E8A4C" strokeWidth="3" fill="none" />
          <path d="M210 98C246 94 284 95 320 100" stroke="#5E8A4C" strokeWidth="3" fill="none" />
          {hedge.map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={i % 2 ? "#5C8B4D" : "#6B9A57"} />
              <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.45} fill="#8DB777" opacity="0.6" />
            </g>
          ))}
          <path d="M118 106C124 114 128 122 134 132" stroke="#5E8A4C" strokeWidth="2.4" strokeDasharray="0.1 3.4" strokeLinecap="round" fill="none" />
        </g>
      </L>
      <MistBank y={104} h={12} delay={-13} opacity={0.7} />
      <L
        d={3}
        over={
          <>
            <circle className="sc-smoke" cx="208" cy="69" r="2.2" fill="#F1ECE3" />
            <g className="sc-peek">
              <path d="M240 112c0-6 3-9 6.5-9 3 0 5 2 5 5l1 4Z" fill="#7A4326" />
              <path d="M245 103.5l1.4 4.4" stroke="#FFF8EC" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M242 103.5q2.5-3 6.5-1.6" stroke="#1E1410" strokeWidth="2.1" fill="none" />
            </g>
          </>
        }
      >
        {/* the longère: a long, low granite house with a slate roof and two dormers */}
        <g>
          <path d="M118 96 128 80H206L216 96Z" fill={`url(#${g("slate")})`} />
          <path d="M128 80H206" stroke="#7B8794" strokeWidth="1" />
          <rect x="120" y="95" width="94" height="24" fill={`url(#${g("granite")})`} />
          <g stroke="#A99E8A" strokeWidth="0.6" opacity="0.7">
            <path d="M124 101h10M140 107h12M168 102h9M190 108h12M128 113h8M176 114h10" />
          </g>
          {[140, 182].map((x) => (
            <g key={x}>
              <path d={`M${x - 6} 88l6-6 6 6v8h-12Z`} fill="#D3CBBA" />
              <path d={`M${x - 7} 88l7-7 7 7`} stroke="#3D4651" strokeWidth="2" fill="none" />
              <rect x={x - 3} y="88" width="6" height="6" fill="#5C7F92" />
            </g>
          ))}
          <rect x="157" y="104" width="10" height="15" rx="1" fill="#3E6FA0" />
          <rect x="128" y="104" width="8" height="7" fill="#5C7F92" />
          <rect x="196" y="104" width="8" height="7" fill="#5C7F92" />
          <rect x="205" y="72" width="6" height="10" fill="#C9BFAC" />
        </g>
        {/* Come Back's box, a little timber stable next to the house, and him looking out */}
        <g>
          <path d="M222 102 228 94H262L268 102Z" fill="#8C5A3A" />
          <rect x="224" y="101" width="42" height="19" fill="#B98456" />
          <path d="M224 106h42M224 111h42M224 116h42" stroke="#9C6B42" strokeWidth="0.7" />
          <rect x="236" y="106" width="16" height="14" fill="#5E3B24" />
          <rect x="236" y="106" width="16" height="6" fill="#2B2019" />
        </g>
        <path d="M0 118C80 111 200 113 320 116V160H0Z" fill={`url(#${g("near")})`} />
        <CastShadow x={167} y={117} w={94} h={36} />
        <CastShadow x={245} y={118.5} w={42} h={24} />
      </L>
      <L d={4}>
        <CastShadow x={42} y={146} w={22} h={34} />
        <CastShadow x={280} y={146} w={36} h={14} soft={0.7} />
        <CastShadow x={210} y={139} w={13} h={14} />
        {/* an old apple tree in blossom */}
        <g>
          <path d="M44 146c1-10 0-18-3-26M43 128c-6-4-10-6-15-6M42 124c5-5 10-7 15-7" stroke="#6A4A32" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="114" r="15" fill="#7DAA62" />
          <circle cx="28" cy="120" r="10" fill="#6E9C56" />
          <circle cx="54" cy="118" r="11" fill="#86B26A" />
          {[[34, 108], [46, 110], [52, 120], [30, 118], [42, 120], [38, 104], [58, 114]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill={i % 2 ? "#FFE3EC" : "#FFFFFF"} />
          ))}
        </g>
        {/* wooden gate in the hedge bank */}
        <g stroke="#E9DFC9" strokeWidth="2.2" strokeLinecap="round">
          <path d="M262 132v14M298 132v14M262 134h36M262 140h36M262 146h36M262 146l36-12" />
        </g>
        {/* round hay bales waiting by the box */}
        <circle cx="210" cy="132" r="7" fill="#E6C77E" />
        <circle cx="210" cy="132" r="4" fill="none" stroke="#C9A65C" strokeWidth="1.1" />
      </L>
      <L d={5}>
        <g>
          {[[96, 150], [118, 156], [140, 148], [164, 155], [188, 150], [222, 156], [10, 152], [72, 156]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y + 6}q1-4 0-7`} stroke="#466F3C" strokeWidth="1" fill="none" />
              <circle cx={x} cy={y - 1} r={i % 3 ? 1.6 : 2.1} fill={i % 3 ? "#FFF7E6" : "#F5D04C"} />
            </g>
          ))}
        </g>
        <Birds y={42} delay={-3} />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Cork: Cobh's colourful houses, the cathedral and the harbour      */
/* ------------------------------------------------------------------ */
function Cork({ g }: SceneProps) {
  const houses = ["#E0614B", "#F2C14E", "#6FB3C9", "#F08DA6", "#8CC084", "#F4A259", "#B58BD6", "#5E9FD6", "#F2D7A0", "#E27D60"];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#A8CDE0"], ["0.6", "#E2EBE8"], ["1", "#F7E2C0"]]} />
      <LG id={g("far")} stops={[["0", "#9DB7AE"], ["1", "#C3D3C8"]]} />
      <LG id={g("hill")} stops={[["0", "#7FAD70"], ["1", "#5E8E52"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={60} cy={40} r={11} core="#FFF1C9" glow="#FFE09A" rays />
        <Cloud x={160} y={24} delay={-4} />
        <Cloud x={270} y={36} s={0.7} delay={-10} />
      </L>
      <L d={1}>
        <Far>
          <path d="M0 96C40 84 80 82 120 88 160 80 210 80 250 86 286 80 306 82 320 86V112H0Z" fill={`url(#${g("far")})`} />
          {/* a lighthouse at the mouth of the harbour */}
          <g>
            <path d="M290 90l2-14h4l2 14Z" fill="#F6F1E6" />
            <rect x="291.5" y="80" width="5" height="3" fill="#C6453A" />
            <path d="M291 76h6l-3-3Z" fill="#3D4651" />
          </g>
        </Far>
      </L>
      <MistBank y={92} h={16} delay={-9} />
      <L
        d={2}
        under={<Water g={g} y={108} top="#5E9CB2" bottom="#2F6A80" path={34} lines={[[30, 118, 22], [90, 126, 18], [180, 120, 26], [240, 132, 20], [130, 140, 30], [60, 150, 24], [210, 152, 28]]} />}
        over={
          // a ship heading out to sea
          <g className="sc-bob">
            <path d="M214 112h44l-5 7h-36Z" fill="#2E3B48" />
            <rect x="222" y="104" width="26" height="8" fill="#F6F1E6" />
            <rect x="224" y="106" width="22" height="2" fill="#7FA8C0" />
            <rect x="238" y="98" width="5" height="6" fill="#C6453A" />
            <circle className="sc-smoke" cx="240.5" cy="95" r="2" fill="#EDE8DE" />
          </g>
        }
      />
      <L d={3}>
        {/* the hill above the harbour */}
        <path d="M0 74C30 70 60 66 96 70 120 72 150 80 176 92 190 99 196 106 200 112H0Z" fill={`url(#${g("hill")})`} />
        {/* the cathedral on top, its tall spire */}
        <g>
          <rect x="70" y="56" width="34" height="14" fill="#B8AFA0" />
          <path d="M68 57l19-9 19 9Z" fill="#5B6673" />
          <rect x="96" y="40" width="8" height="30" fill="#ADA493" />
          <path d="M95 41l5-22 5 22Z" fill="#5B6673" />
          <circle cx="87" cy="63" r="3.2" fill="#6E8FA6" />
          <path d="M78 66v-4M96 66v-4" stroke="#6E8FA6" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        {/* the colourful terrace climbing the slope, like a deck of cards */}
        {houses.map((c, i) => {
          const x = 8 + i * 17;
          const y = 78 + i * 2.6;
          return (
            <g key={i}>
              <rect x={x} y={y} width="17" height="20" fill={c} />
              <path d={`M${x - 0.5} ${y}h18`} stroke="#3D4651" strokeWidth="2" />
              <rect x={x + 3} y={y + 4} width="4" height="5" fill="#FFF8EA" opacity="0.9" />
              <rect x={x + 10} y={y + 4} width="4" height="5" fill="#FFF8EA" opacity="0.9" />
              <rect x={x + 7} y={y + 12} width="4" height="8" fill="#3D4651" opacity="0.75" />
            </g>
          );
        })}
        {/* the quay */}
        <path d="M0 110h190l6 6H0Z" fill="#B2A796" />
        <path d="M0 116h196" stroke="#8F8473" strokeWidth="1" />
      </L>
      <L d={4}>
        {/* bollards and a coiled rope on the quay */}
        {[24, 64, 120, 168].map((x) => (
          <g key={x}>
            <CastShadow x={x + 2} y={111} w={4} h={7} />
            <rect x={x} y="104" width="4" height="7" rx="1.5" fill="#2E3B48" />
          </g>
        ))}
        <ellipse cx="146" cy="110" rx="6" ry="2.2" fill="none" stroke="#C9A65C" strokeWidth="1.6" />
        {/* a small fishing boat moored at the quay */}
        <g className="sc-bob" style={{ animationDelay: "-1.5s" }}>
          <path d="M60 128h40l-6 8H66Z" fill="#C6453A" />
          <path d="M60 128h40" stroke="#F6F1E6" strokeWidth="1.4" />
          <rect x="74" y="120" width="10" height="8" fill="#F6F1E6" />
          <path d="M88 128V112" stroke="#5B4A3A" strokeWidth="1.2" />
        </g>
      </L>
      <L d={5}>
        <Birds y={50} delay={-5} color="#4A4A48" />
        <Birds y={68} delay={-12} color="#4A4A48" s={0.8} />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Gilford: a spring morning at the stable by the River Bann        */
/* ------------------------------------------------------------------ */
const GILFORD_FAR = "M0 88C40 72 72 74 102 82 134 68 172 66 206 78 242 68 282 70 320 80V112H0Z";
const GILFORD_MID = "M0 102C50 86 110 88 150 98 200 86 262 88 320 98V132H0Z";
const GILFORD_RIVER = "M0 130C60 119 122 133 182 125S282 115 320 121V133C282 127 232 135 182 137S62 133 0 142Z";

function Gilford({ g }: SceneProps) {
  const deep = useContext(DepthCtx);
  const lit = useLight();
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#B9D7D2"], ["0.55", "#E8EBD5"], ["1", "#F7DDB3"]]} />
      {/* the further the plane, the paler and closer to the sky */}
      <LG id={g("far")} stops={[["0", "#B4CDBE"], ["1", "#D9E3CF"]]} />
      <LG id={g("mid")} stops={[["0", "#86B57C"], ["1", "#A3C78E"]]} />
      <LG id={g("near")} stops={[["0", "#6E9F60"], ["1", "#4C7C45"]]} />
      <LG id={g("river")} stops={[["0", "#A8D1D8"], ["1", "#78AFBF"]]} />
      <LG id={g("roof")} stops={[["0", "#5E6C78"], ["1", "#434F5A"]]} />
      <clipPath id={g("riverclip")}>
        <path d={GILFORD_RIVER} />
      </clipPath>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      {/* sky plane: the low sun sets behind the far hills */}
      <L d={1}>
        {lit ? <LowSun /> : <Sun g={g} cx={128} cy={64} r={12} core="#FFEFC4" glow="#FFD98A" rays />}
        <Cloud x={170} y={30} s={0.9} delay={-3} />
        <Cloud x={290} y={20} s={0.6} delay={-9} />
        <Cloud x={64} y={42} s={0.7} delay={-6} />
      </L>
      {/* far plane: hills and the old linen mill, soft and hazy */}
      <L d={1}>
        <g filter={deep.far}>
          <path d={GILFORD_FAR} fill={`url(#${g("far")})`} />
          <g fill="#A9BFB2">
            <rect x="232" y="72" width="34" height="14" />
            <rect x="250" y="54" width="5" height="20" />
            <path d="M232 72l8-5h26v5Z" />
          </g>
        </g>
        <Air d={GILFORD_FAR} opacity={deep.on ? 0.36 : 0.2} />
      </L>
      <MistBank y={84} h={16} delay={-7} />
      {/* middle plane: the patchwork fields and the Bann */}
      <L
        d={2}
        over={<path className="sc-shimmer" d="M40 133q20-4 40 0M196 128q18-4 36 0" stroke="#E6F4F4" strokeWidth="1.2" fill="none" strokeLinecap="round" />}
      >
        <path d={GILFORD_MID} fill={`url(#${g("mid")})`} />
        <g stroke="#5D8F58" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0.1 3.6" fill="none">
          <path d="M14 100C54 93 96 95 138 101" />
          <path d="M168 95C210 90 254 92 306 99" />
          <path d="M106 94C110 102 113 110 117 120" />
          <path d="M236 92C238 100 242 108 246 116" />
        </g>
        <path d={GILFORD_RIVER} fill={`url(#${g("river")})`} />
        <Air d={GILFORD_MID} opacity={deep.on ? 0.12 : 0.06} />
      </L>
      <MistBank y={104} h={14} delay={-15} opacity={0.8} />
      {/* near plane: the whitewashed stable, the field and the hay bales */}
      <L
        d={3}
        over={
          <g className="sc-peek">
            <path d="M229 110c0-6 3-10 7-10 3 0 5 2 5 5l1 6Z" fill="#7A4326" />
            <path d="M234 101l1.5 5" stroke="#FFF8EC" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M231 101q2-3 6-2" stroke="#1E1410" strokeWidth="2" fill="none" />
          </g>
        }
      >
        <g>
          <path d="M186 95 199 79H275L288 95Z" fill={`url(#${g("roof")})`} />
          <path d="M199 79H275" stroke="#7B8893" strokeWidth="1" />
          <rect x="190" y="94" width="94" height="27" fill="#F5EFE2" />
          <rect x="190" y="94" width="94" height="3.5" fill="#000" opacity="0.1" />
          {/* the gable end turned away from the sun sits in its own shade */}
          <rect x="268" y="94" width="16" height="27" fill="#3A2A3A" opacity={lit ? 0.08 + lit.p.shadowOpacity * 0.3 : 0.06} />
          <rect x="266" y="72" width="7" height="10" fill="#E9E1D0" />
          {[200, 226, 252].map((x) => (
            <g key={x}>
              <rect x={x} y="101" width="15" height="20" fill="#3E6B4E" />
              <rect x={x} y="101" width="15" height="9" fill="#26302E" />
              <path d={`M${x} 110.5h15`} stroke="#2F5340" strokeWidth="1.2" />
            </g>
          ))}
        </g>
        <path d="M0 120C80 113 200 115 320 117V160H0Z" fill={`url(#${g("near")})`} />
        <CastShadow x={237} y={118.5} w={94} h={38} />
        <CastShadow x={296} y={127} w={16} h={18} />
        <CastShadow x={281} y={128.5} w={12} h={13} />
        <g>
          <circle cx="296" cy="118" r="9" fill="#E6C77E" />
          <circle cx="296" cy="118" r="5" fill="none" stroke="#C9A65C" strokeWidth="1.2" />
          <circle cx="281" cy="122" r="6.5" fill="#DDBB6E" />
        </g>
      </L>
      {/* foreground: the paddock and a grazing pony, darker against the light */}
      <L d={4}>
        {[6, 32, 58, 84, 110, 136, 160].map((x) => (
          <CastShadow key={x} x={x + 1.75} y={143} w={3.5} h={18} soft={0.8} />
        ))}
        <CastShadow x={102} y={152} w={30} h={18} />
        <g>
          <path d="M0 126h162M0 135h162" stroke="#F8F3EA" strokeWidth="2.6" />
          <path d="M0 127.5h162M0 136.5h162" stroke="#000" strokeWidth="0.8" opacity="0.08" />
          {[6, 32, 58, 84, 110, 136, 160].map((x) => (
            <rect key={x} x={x} y="121" width="3.5" height="22" rx="0.8" fill="#F8F3EA" />
          ))}
        </g>
        <g transform="translate(102 141)">
          {!lit && <ellipse cx="0" cy="12" rx="20" ry="2.6" fill="#2A3A20" opacity="0.18" />}
          <path d="M-16-4c-7 2-9 9-6 16" stroke="#1C130E" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          {[-12, -7, 7, 12].map((x) => (
            <path key={x} d={`M${x} 3v9`} stroke={Math.abs(x) === 7 ? "#5E321C" : "#6E3A20"} strokeWidth="3.2" strokeLinecap="round" />
          ))}
          {[-12, -7, 7, 12].map((x) => (
            <path key={`h${x}`} d={`M${x} 8.5v3.5`} stroke="#1C130E" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          <ellipse cx="0" cy="0" rx="17" ry="8.5" fill="#86492A" />
          {/* sunlit back */}
          <path d="M-12-4c6-4 16-4 22-1" stroke={lit ? lit.p.rim : "#A35F38"} strokeWidth="2" fill="none" opacity={lit ? 0.75 : 0.7} strokeLinecap="round" />
          <g className="sc-graze">
            <path d="M10-6C17-8 22-3 24 4L27 12C27.5 14 25 15 23.5 13.5L19 6C17 3 13 1 9 0Z" fill="#86492A" />
            <path d="M9-7.5C15-9.5 20-6 22-1" stroke="#1C130E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <circle cx="25.4" cy="12.6" r="2.1" fill="#3A2218" />
            <path d="M21.8 3.5l1 3" stroke="#FFF8EC" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </g>
      </L>
      <L d={5}>
        <g>
          {[[176, 150], [192, 156], [214, 148], [238, 154], [262, 150], [286, 156], [306, 149], [14, 154], [40, 150], [62, 157]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y + 6}q1-4 0-7`} stroke="#4C7C45" strokeWidth="1" fill="none" />
              <circle cx={x} cy={y - 1} r={i % 3 ? 1.6 : 2} fill={i % 3 ? "#FFF7E6" : "#F2C94C"} />
            </g>
          ))}
        </g>
        <Birds y={40} delay={-4} color={lit && lit.phase !== "day" ? "#2A1E2A" : undefined} />
      </L>
      {/* the light of the hour over the land, then the glints and the bloom on top */}
      <Grade />
      {lit && (
        <g className={deep.on ? "px px-2" : undefined} clipPath={`url(#${g("riverclip")})`}>
          <Glitter y={127} h={11} spread={30} />
        </g>
      )}
      <Bloom />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Belfast: dusk over the shipyard, Samson & Goliath, Cave Hill     */
/* ------------------------------------------------------------------ */
function Belfast({ g }: SceneProps) {
  const light = useLight();
  const night = light?.phase === "night";
  // the city behind the river: two rows of roofs, drawn once from a fixed seed
  const rnd = seeded("belfast-roofs");
  const back: string[] = [];
  const front: { x: number; w: number; h: number; roof: number; c: number }[] = [];
  for (let x = -4; x < 330; ) {
    const w = 7 + rnd() * 9;
    const h = 8 + rnd() * 14;
    back.push(`M${x} 112V${104 - h}h${w * 0.3}l${w * 0.2} -${2 + rnd() * 3}l${w * 0.2} ${2 + rnd() * 3}h${w * 0.3}V112Z`);
    x += w - 1;
  }
  for (let x = -2; x < 326; ) {
    const w = 8 + rnd() * 10;
    front.push({ x, w, h: 6 + rnd() * 9, roof: rnd(), c: Math.floor(rnd() * 4) });
    x += w + 0.4;
  }
  const brick = ["#7A4A44", "#6B4A4E", "#83584A", "#5E4652"];
  // lit windows: steady, a few flicker (opacity only)
  const wins: [number, number][] = [];
  for (const b of front) for (let wx = b.x + 1.6; wx < b.x + b.w - 2; wx += 3.2) for (let wy = 112 - b.h + 2.5; wy < 109; wy += 3.6) if (rnd() < 0.42) wins.push([wx, wy]);
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#2F4C66"], ["0.45", "#8C7C8E"], ["0.75", "#E2A47C"], ["1", "#F6C98F"]]} />
      <LG id={g("hill")} stops={[["0", "#6A6579"], ["1", "#8D8090"]]} />
      <LG id={g("hill2")} stops={[["0", "#7E7488"], ["1", "#A08E98"]]} />
      <LG id={g("glass")} stops={[["0", "#F3F4F6"], ["0.5", "#B9C2CE"], ["1", "#7E8A9C"]]} x2="1" y2="1" />
      <LG id={g("glassD")} stops={[["0", "#A7B1C0"], ["1", "#5E6A7E"]]} x2="1" y2="1" />
      <LG id={g("crane")} stops={[["0", "#FAD457"], ["1", "#D9A21C"]]} x2="1" y2="0" />
      <LG id={g("copper")} stops={[["0", "#9ED3BE"], ["1", "#4E9582"]]} x2="1" y2="1" />
      <LG id={g("stone")} stops={[["0", "#EFE3CC"], ["1", "#C9B79A"]]} />
      <LG id={g("quay")} stops={[["0", "#8E8476"], ["1", "#5B5248"]]} />
      <RG id={g("lamp")} stops={[["0", "#FFE7B0", 0.75], ["0.3", "#FFD08A", 0.3], ["1", "#FFD08A", 0]]} />
      <LG id={g("fish")} stops={[["0", "#BFE3F2"], ["0.55", "#5FA6CF"], ["1", "#2C5F8C"]]} />
      <pattern id={g("shards")} width="6" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <path d="M0 0l3 2.5L0 5Z" fill="#FFFFFF" opacity="0.34" />
        <path d="M3 2.5l3-2.5v5Z" fill="#3E4A5E" opacity="0.18" />
      </pattern>
      <pattern id={g("mosaic")} width="2.4" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 0h1.1v0.9H0ZM1.2 1h1.1v0.9H1.2Z" fill="#FFFFFF" opacity="0.4" />
        <path d="M1.2 0h1.1v0.9H1.2Z" fill="#1F4A73" opacity="0.35" />
      </pattern>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={176} cy={64} r={11} core="#FFE2A6" glow="#FFC27A" />
        <Cloud x={96} y={24} s={1.1} tint="#F1C6A8" shade="#C99A8E" delay={-5} />
        <Cloud x={232} y={34} s={0.8} tint="#E9B79C" shade="#B98B85" delay={-11} />
        <Cloud x={290} y={18} s={0.6} tint="#EDBFA2" shade="#BF908A" delay={-2} />
      </L>
      <L d={1}>
        <Far>
          {/* Black Mountain and Divis to the west, Cave Hill with Napoleon's Nose to the north */}
          <path d="M-10 96C30 84 70 80 110 84 150 88 180 84 200 86V114H-10Z" fill={`url(#${g("hill2")})`} />
          <path d="M150 92C176 86 196 80 214 76L226 68C230 62 236 58 240 58L246 59 243 65C252 68 266 74 284 80 300 85 312 86 330 86V114H150Z" fill={`url(#${g("hill")})`} />
          {/* fields and woods on the slopes */}
          <g fill="#5E5A6E" opacity="0.45">
            {[[176, 92], [190, 88], [204, 86], [262, 84], [276, 88], [292, 90], [40, 92], [62, 90], [84, 92]].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx={4 + (i % 3)} ry="1.6" />
            ))}
          </g>
          <path d="M160 98c30-6 60-8 90-6M20 98c30-6 60-6 96-2" stroke="#A495A2" strokeWidth="0.6" fill="none" opacity="0.6" />
          {/* the far city */}
          <path d={back.join("")} fill="#8A7C90" opacity="0.85" />
        </Far>
      </L>
      <MistBank y={96} h={12} delay={-4} opacity={0.55} />
      <L
        d={2}
        over={
          <g>
            {wins.map(([x, y], i) => (
              <rect key={i} className={i % 5 ? undefined : "sc-flicker"} style={{ animationDelay: `${-i * 0.37}s` }} x={x} y={y} width="1.3" height="1.7" fill="#FFD9A0" opacity={night ? 1 : 0.75} />
            ))}
            {/* the light at the top of the Spire of Hope */}
            <circle className="sc-twinkle" cx="122" cy="61" r="1.1" fill="#FFF3D6" />
          </g>
        }
      >
        {/* terraces of red brick, with their chimneys */}
        {front.map((b, i) => (
          <g key={i}>
            <path d={b.roof < 0.5 ? `M${b.x} 112V${112 - b.h}h${b.w}V112Z` : `M${b.x} 112V${112 - b.h}l${b.w / 2} -3.4l${b.w / 2} 3.4V112Z`} fill={brick[b.c]} />
            <rect x={b.x + b.w * 0.7} y={112 - b.h - (b.roof < 0.5 ? 2.6 : 4.4)} width="1.6" height="2.8" fill="#4A3436" />
            <path d={`M${b.x} ${112 - b.h + 0.4}h${b.w}`} stroke="#3F2E33" strokeWidth="0.5" opacity="0.5" />
          </g>
        ))}
        {/* Obel Tower, glass, by the river */}
        <path d="M44 112V60l9-3v55Z" fill={`url(#${g("glass")})`} />
        <path d="M53 57l4 2v53h-4Z" fill={`url(#${g("glassD")})`} />
        <path d="M44 64h9M44 70h9M44 76h9M44 82h9M44 88h9M44 94h9M44 100h9M44 106h9" stroke="#FFFFFF" strokeWidth="0.35" opacity="0.6" />
        {/* City Hall: Portland stone, a copper dome and four corner towers */}
        <g>
          <rect x="70" y="98" width="38" height="14" fill={`url(#${g("stone")})`} />
          <path d="M70 98h38" stroke="#B9A684" strokeWidth="0.8" />
          {[73, 77, 81, 97, 101, 105].map((x) => (
            <rect key={x} x={x} y="101" width="1.4" height="5" fill="#8E7D64" opacity="0.7" />
          ))}
          <path d="M84 112v-9l5-3 5 3v9Z" fill="#E6D8BC" />
          {[85.5, 88, 90.5, 93].map((x) => (
            <rect key={x} x={x - 0.4} y="104" width="0.8" height="8" fill="#B9A684" />
          ))}
          {[71, 104].map((x) => (
            <g key={x}>
              <rect x={x} y="92" width="3.6" height="6" fill="#E6D8BC" />
              <path d={`M${x - 0.3} 92a2.1 2.4 0 0 1 4.2 0Z`} fill={`url(#${g("copper")})`} />
            </g>
          ))}
          <rect x="83.5" y="90" width="11" height="8" fill="#E6D8BC" />
          {[85, 87.5, 90, 92.5].map((x) => (
            <rect key={x} x={x} y="91.5" width="1" height="4.5" fill="#9C8B70" />
          ))}
          <path d="M82.5 90a6.5 9 0 0 1 13 0Z" fill={`url(#${g("copper")})`} />
          <path d="M86 89c0-4 1.4-7 3-8.2" stroke="#D6F0E4" strokeWidth="0.6" fill="none" opacity="0.7" />
          <rect x="88.2" y="78" width="1.6" height="3" fill="#E6D8BC" />
          <path d="M87.8 78a1.2 1.4 0 0 1 2.4 0Z" fill={`url(#${g("copper")})`} />
          <path d="M89 76.6v-2.6" stroke="#4E9582" strokeWidth="0.5" />
        </g>
        {/* St Anne's Cathedral and its steel Spire of Hope */}
        <path d="M112 112v-10l5-4 5 4v10Z" fill="#B7AA98" />
        <path d="M121.4 62l0.6 40h-1.4Z" fill="#E7EBF0" />
        {/* the Albert Clock, leaning a little, as it always has */}
        <g transform="rotate(2.5 138 112)">
          <rect x="135.5" y="84" width="5" height="28" fill="#D8C7A6" />
          <rect x="134.5" y="108" width="7" height="4" fill="#BDAA88" />
          <circle cx="138" cy="88" r="1.8" fill="#FFF6E2" stroke="#6E5C46" strokeWidth="0.4" />
          <path d="M138 86.8v1.2l0.8 0.5" stroke="#3A3028" strokeWidth="0.3" fill="none" />
          <path d="M135 84l3-8 3 8Z" fill="#6E5C46" />
          <path d="M138 76v-2.4" stroke="#6E5C46" strokeWidth="0.5" />
        </g>
        {/* Titanic Belfast: four hull-shaped prows clad in silver shards, as tall as the ship */}
        <g>
          <path d="M146 112l6-28 16 6-3 22Z" fill={`url(#${g("glassD")})`} />
          <path d="M156 112l9-36 17 7-4 29Z" fill={`url(#${g("glass")})`} />
          <path d="M170 112l11-34 17 10-6 24Z" fill={`url(#${g("glass")})`} />
          <path d="M184 112l12-28 14 12-8 16Z" fill={`url(#${g("glassD")})`} />
          <path d="M146 112l6-28 16 6-3 22ZM156 112l9-36 17 7-4 29ZM170 112l11-34 17 10-6 24ZM184 112l12-28 14 12-8 16Z" fill={`url(#${g("shards")})`} />
          <path d="M152 84l16 6M165 76l17 7M181 78l17 10M196 84l14 12" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.8" />
          <path d="M164 112v-6h22v6Z" fill="#4A4E60" opacity="0.6" />
        </g>
        <CastShadow x={178} y={112} w={50} h={10} soft={0.5} />
      </L>
      <L
        d={3}
        over={[
          { x: 214, top: 44, span: 38, i: 0 },
          { x: 262, top: 30, span: 44, i: 1 },
        ].map(({ x, top, span, i }) => (
          <g key={x} className="sc-swing" style={{ animationDelay: `${-i * 1.7}s` }}>
            <path d={`M${x + span * 0.84} ${top + 6}v${18 - i * 4}`} stroke="#2A2925" strokeWidth="0.6" />
            <path d={`M${x + span * 0.84 - 1.2} ${top + 24 - i * 4}h2.4l-0.6 2.2h-1.2Z`} fill="#2A2925" />
          </g>
        ))}
      >
        {/* Samson and Goliath, the Harland & Wolff gantry cranes (Goliath the shorter, on the left) */}
        <RG id={g("craneglow")} stops={[["0", "#FFD45E", 0.3], ["1", "#FFD45E", 0]]} />
        <ellipse cx="250" cy="70" rx="64" ry="44" fill={`url(#${g("craneglow")})`} />
        {[
          { x: 214, top: 44, span: 38 },
          { x: 262, top: 30, span: 44 },
        ].map(({ x, top, span }) => (
          <g key={x}>
            {/* legs: box columns, wider at the foot */}
            <path d={`M${x} 112l2.4-${112 - top - 6}h4.2l1.6 ${112 - top - 6}Z`} fill={`url(#${g("crane")})`} />
            <path d={`M${x + span - 8} 112l1.6-${112 - top - 6}h4.2l2.4 ${112 - top - 6}Z`} fill={`url(#${g("crane")})`} />
            <path d={`M${x + 4.5} ${top + 10}V112M${x + span - 3.5} ${top + 10}V112`} stroke="#B58612" strokeWidth="0.6" />
            {/* the ladder up one leg */}
            <path d={`M${x + 6.2} ${top + 12}V110`} stroke="#8F6A10" strokeWidth="0.4" strokeDasharray="0.6 1.2" />
            {/* the girder across the top, with its big lettering */}
            <rect x={x - 3} y={top} width={span + 6} height="9" fill="#F7CB3C" />
            <rect x={x - 3} y={top + 7} width={span + 6} height="2" fill="#C4921B" />
            <path d={`M${x - 3} ${top + 0.6}h${span + 6}`} stroke="#FFE9A0" strokeWidth="0.6" />
            <text x={x + span * 0.4} y={top + 6.6} textAnchor="middle" fontSize="6.4" fontFamily="system-ui, sans-serif" fontWeight="900" fill="#1E1C1A">
              H&amp;W
            </text>
            {/* the crab that runs along it, and the driver's cab */}
            <rect x={x + span * 0.84 - 3} y={top + 2} width="6" height="4.6" fill="#E8B42A" stroke="#8F6A10" strokeWidth="0.3" />
            <rect x={x + 6} y={top + 9} width="5" height="4" fill="#E8B42A" />
            <rect x={x + 7} y={top + 10} width="3" height="1.8" fill="#FFD9A0" opacity="0.9" />
            <circle className="sc-flicker" cx={x - 3} cy={top - 0.8} r="0.9" fill="#FF6B5B" />
            <circle className="sc-flicker" style={{ animationDelay: "-1.3s" }} cx={x + span + 3} cy={top - 0.8} r="0.9" fill="#FF6B5B" />
          </g>
        ))}
        {/* the dock edge */}
        <rect x="140" y="111" width="180" height="4" fill="#3A3C4E" />
        <CastShadow x={240} y={113} w={16} h={14} soft={0.5} />
      </L>
      <L d={4}>
        <Water g={g} y={114} top="#4B6A82" bottom="#253B4F" glint="#FFD9A0" lines={[[100, 122, 26], [120, 132, 18], [210, 124, 14], [226, 136, 10], [268, 126, 16], [276, 140, 12], [300, 132, 10]]} path={30} />
        {/* the city mirrored in the Lagan, broken by the ripples */}
        <g opacity="0.24">
          <path className="sc-shimmer" d="M216 115h7l-1 28h-5ZM248 115h7l-1 26h-5ZM264 115h7l-1 32h-5ZM300 115h7l-1 30h-5Z" fill="#F5C93A" />
          <path className="sc-shimmer" style={{ animationDelay: "-1.6s" }} d="M156 115l4 16 16-4-1-12ZM172 115l6 14 12-6-2-8Z" fill="#C9D1DC" />
        </g>
        {/* a tug heading downriver, mast light on */}
        <g transform="translate(222 124)">
          <g className="sc-bob">
            <path d="M0 6h30l-4 6H4Z" fill="#1E2A36" />
            <path d="M1 6h28" stroke="#C0392B" strokeWidth="0.8" />
            <rect x="7" y="0" width="12" height="6" fill="#E9E2D3" />
            <rect x="9" y="1.6" width="2.4" height="2" fill="#FFD9A0" />
            <rect x="13" y="1.6" width="2.4" height="2" fill="#FFD9A0" />
            <rect x="20" y="1" width="3" height="5" fill="#1E2A36" />
            <path d="M21.5 1V-6" stroke="#1E2A36" strokeWidth="0.8" />
            <circle className="sc-flicker" cx="21.5" cy="-6.4" r="1.1" fill="#FF8C6B" />
          </g>
        </g>
        {/* the near quay: stone wall, railing, lamps, and the Big Fish in its blue mosaic */}
        <path d="M-10 160V128C20 126 60 126 96 127 110 127.5 124 129 132 131L138 160Z" fill={`url(#${g("quay")})`} />
        <path d="M-10 128C20 126 60 126 96 127 110 127.5 124 129 132 131" stroke="#B5A994" strokeWidth="1.4" fill="none" />
        <g stroke="#4A4238" strokeWidth="0.4" opacity="0.6">
          {[134, 140, 146, 152].map((y) => (
            <path key={y} d={`M-10 ${y}H${128 + (y - 131) * 0.25}`} />
          ))}
          {[0, 14, 28, 42, 56, 70, 84, 98, 112].map((x, i) => (
            <path key={x} d={`M${x + (i % 2) * 7} 131v3M${x} 134v6M${x + 7} 140v6`} />
          ))}
        </g>
        {/* railing */}
        <path d="M-10 121.5C20 120 60 120 96 121 110 121.5 122 123 130 125" stroke="#2C2A2E" strokeWidth="0.7" fill="none" />
        {[4, 18, 32, 46, 104, 118].map((x) => (
          <path key={x} d={`M${x} ${126.5 + (x > 90 ? (x - 90) * 0.08 : 0)}v-5`} stroke="#2C2A2E" strokeWidth="0.8" />
        ))}
        {/* the Big Fish (the Salmon of Knowledge) on Donegall Quay */}
        <g transform="translate(70 118)">
          <rect x="-1" y="6" width="6" height="4" fill="#6E6658" />
          <path d="M-12 1C-6-5 8-6 16-2L22-6 21 2 22 9 16 5C8 9-6 8-12 1Z" fill={`url(#${g("fish")})`} />
          <path d="M-12 1C-6-5 8-6 16-2L22-6 21 2 22 9 16 5C8 9-6 8-12 1Z" fill={`url(#${g("mosaic")})`} />
          <circle cx="-7.5" cy="-0.4" r="1.1" fill="#16324E" />
          <circle cx="-7.8" cy="-0.7" r="0.35" fill="#FFFFFF" />
          <path d="M-4-3c2 2 2 6 0 8" stroke="#2C5F8C" strokeWidth="0.5" fill="none" />
          <path d="M2-4c4-1 9-1 12 1" stroke="#E6F4FA" strokeWidth="0.6" fill="none" opacity="0.8" />
        </g>
        <CastShadow x={72} y={128} w={20} h={10} soft={0.7} />
        {/* Victorian lamps */}
        {[26, 112].map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${127.5 + i}V104`} stroke="#22252E" strokeWidth="1.1" />
            <path d={`M${x - 2.4} 104h4.8l-0.8-4h-3.2Z`} fill="#22252E" />
            <rect x={x - 1.4} y="100.4" width="2.8" height="3.2" fill="#FFE3A8" />
            <CastShadow x={x} y={127.5 + i} w={2} h={24} soft={0.6} />
          </g>
        ))}
      </L>
      <L d={5}
        over={[26, 112].map((x, i) => (
          <circle key={x} className="sc-glow" style={{ animationDelay: `${-i * 2}s` }} cx={x} cy="102" r="9" fill={`url(#${g("lamp")})`} opacity={night ? 1 : 0.6} />
        ))}
      >
        <Birds y={50} delay={-2} color="#3A3448" />
        {/* a gull resting on the railing */}
        <g transform="translate(46 117.4)">
          <path d="M0 3c1-2 4-3 7-2l3-1-1 2c-1 2-5 3-9 1Z" fill="#F4F1EA" />
          <path d="M3 1.4c1-1 3-1.2 4.6-0.6" stroke="#8E949C" strokeWidth="0.9" fill="none" />
          <circle cx="8.6" cy="0.4" r="0.3" fill="#1E1C1A" />
          <path d="M9.6 0.6l1.2 0.3" stroke="#E2A33A" strokeWidth="0.5" />
        </g>
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The west of Ireland: Doolin and the Cliffs of Moher              */
/* ------------------------------------------------------------------ */
function Ireland({ g }: SceneProps) {
  const cottages: [number, string][] = [
    [20, "#D9573B"],
    [46, "#F0BC45"],
    [72, "#3E7FA8"],
    [98, "#4E8C5A"],
  ];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#9FCCE0"], ["0.6", "#DDE9E2"], ["1", "#F4E5C4"]]} />
      <LG id={g("cl1")} stops={[["0", "#B9B4A6"], ["1", "#CFCABC"]]} />
      <LG id={g("cl2")} stops={[["0", "#9C907D"], ["1", "#B2A58F"]]} />
      <LG id={g("cl3")} stops={[["0", "#7E705D"], ["1", "#5E5346"]]} />
      <LG id={g("field")} stops={[["0", "#8DBE77"], ["1", "#5F9752"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={238} cy={44} r={11} core="#FFF1C9" glow="#FFE19A" rays />
        <Cloud x={120} y={28} delay={-2} />
        <Cloud x={60} y={44} s={0.6} delay={-8} />
      </L>
      <L d={1}>
        <Far>
          <path d="M176 100 206 74 236 70 266 62 320 58V104Z" fill={`url(#${g("cl1")})`} />
          <path d="M206 74 236 70 266 62 320 58v3l-54 4-30 8-30 4Z" fill="#B7C9A3" />
        </Far>
      </L>
      <L
        d={2}
        under={<Water g={g} y={100} top="#5B9DB4" bottom="#2E6880" path={30} lines={[[120, 110, 18], [150, 120, 26], [96, 132, 20], [170, 140, 30], [130, 152, 24]]} />}
        over={<path className="sc-foam" d="M206 118q8-3 16 0t16 0" stroke="#F4F8F6" strokeWidth="1.6" fill="none" strokeLinecap="round" />}
      >
        <path d="M206 116 236 80 276 72 320 68V120Z" fill={`url(#${g("cl2")})`} />
        <path d="M236 80 276 72 320 68v4l-44 4-38 8Z" fill="#8FB27A" />
        <path d="M244 88v24M258 82v32M276 78v38M298 74v42" stroke="#857965" strokeWidth="0.8" opacity="0.6" />
        {/* a sea stack */}
        <path d="M222 118l3-22h7l2 22Z" fill="#8A7E6A" />
        <path d="M225 96h7l-1 2h-5Z" fill="#8FB27A" />
        <CastShadow x={228} y={118} w={10} h={22} soft={0.6} />
      </L>
      <MistBank y={98} h={12} delay={-11} opacity={0.6} />
      <L d={3} over={<path className="sc-foam" d="M244 156q6-3 12 0" stroke="#F4F8F6" strokeWidth="1.6" fill="none" strokeLinecap="round" />}>
        <path d="M250 160 262 98 296 88 320 84V160Z" fill={`url(#${g("cl3")})`} />
        <path d="M262 98 296 88 320 84v5l-24 3-32 9Z" fill="#7FA66A" />
        <path d="M270 110v40M286 100v54M304 96v58" stroke="#4E4438" strokeWidth="1" opacity="0.5" />
        <path d="M0 104C40 94 110 94 168 104S220 122 236 160H0Z" fill={`url(#${g("field")})`} />
        {/* dry-stone walls */}
        <g stroke="#E6E1D4" strokeWidth="1.8" strokeDasharray="2 1.4" fill="none" opacity="0.9">
          <path d="M6 128C46 120 100 120 150 128" />
          <path d="M70 120C74 132 80 144 86 160" />
          <path d="M150 128C170 136 186 146 196 160" />
        </g>
      </L>
      <L d={4}>
        {cottages.map(([x]) => (
          <CastShadow key={x} x={x + 12} y={116} w={24} h={22} />
        ))}
        {[[26, 140], [50, 146], [112, 136], [138, 148]].map(([x, y]) => (
          <CastShadow key={x} x={x} y={y + 6} w={10} h={7} soft={0.8} />
        ))}
        {cottages.map(([x, door]) => (
          <g key={x} transform={`translate(${x} 92)`}>
            <rect x="0" y="9" width="24" height="15" fill="#FBF6EA" />
            <path d="M-2 10 4 1h16l6 9Z" fill="#C6A15E" />
            <path d="M-2 10 4 1h16l6 9" stroke="#A88545" strokeWidth="0.8" fill="none" />
            <rect x="3" y="13" width="5" height="5" fill="#6FA5B8" />
            <rect x="16" y="13" width="5" height="5" fill="#6FA5B8" />
            <rect x="10" y="14" width="4.5" height="10" fill={door} />
            <rect x="17" y="-3" width="3" height="5" fill="#8C7A66" />
            <circle className="sc-smoke" cx="18.5" cy="-5" r="2" fill="#F1ECE3" style={{ animationDelay: `${-x / 30}s` }} />
          </g>
        ))}
        {[[26, 140], [50, 146], [112, 136], [138, 148]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="sc-nod" style={{ animationDelay: `${-i}s` }}>
              <ellipse cx="0" cy="0" rx="5.5" ry="3.8" fill="#FBF8F1" />
              <circle cx="5.6" cy="-1.4" r="2" fill="#2A2925" />
            </g>
            <path d="M-3 3v3M3 3v3" stroke="#2A2925" strokeWidth="1.1" />
          </g>
        ))}
      </L>
      <L d={5}>
        <Birds y={58} delay={-6} color="#4A4A48" />
        <Birds y={76} delay={-13} color="#4A4A48" s={0.8} />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Pembrokeshire: coast path, sea pinks, St Davids and a puffin     */
/* ------------------------------------------------------------------ */
function Wales({ g }: SceneProps) {
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#BFDCE8"], ["0.6", "#E4EDE8"], ["1", "#F6EAD3"]]} />
      <LG id={g("cliff")} stops={[["0", "#8D8270"], ["1", "#6C6252"]]} />
      <LG id={g("top")} stops={[["0", "#7DAA67"], ["1", "#5E8E4F"]]} />
      <LG id={g("stone")} stops={[["0", "#B49A9E"], ["1", "#977C82"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={64} cy={42} r={11} core="#FFF6DA" glow="#FFE8B0" rays />
        <Cloud x={160} y={30} delay={-4} />
        <Cloud x={270} y={22} s={0.7} delay={-10} />
      </L>
      <L d={1}>
        {/* Ramsey Island in the haze */}
        <Far>
          <path d="M14 102c10-12 28-16 44-10 8 3 14 6 22 10Z" fill="#A9BDB6" />
        </Far>
      </L>
      <L d={2} under={<Water g={g} y={100} top="#5FA3B8" bottom="#2F7087" path={30} lines={[[30, 110, 20], [70, 120, 26], [20, 132, 22], [100, 140, 30], [60, 152, 24]]} />}>
        {/* the valley and the cathedral of St Davids */}
        <path d="M150 104C170 86 200 78 232 80S292 84 320 80V112H150Z" fill="#9DBB86" />
        <CastShadow x={209} y={100} w={50} h={34} />
        <g transform="translate(226 62)">
          <rect x="-34" y="20" width="34" height="18" fill={`url(#${g("stone")})`} />
          <path d="M-36 21 -17 10 2 21Z" fill="#6E5A5E" />
          <rect x="0" y="4" width="16" height="34" fill={`url(#${g("stone")})`} />
          {[0, 4.5, 9, 13.5].map((x) => (
            <rect key={x} x={x} y="0" width="2.5" height="5" fill="#977C82" />
          ))}
          <path d="M5 16a3 3 0 0 1 6 0v6H5Z" fill="#4E4044" />
          <path d="M-28 26h4v6h-4ZM-18 26h4v6h-4ZM-8 26h4v6h-4Z" fill="#4E4044" opacity="0.7" />
        </g>
      </L>
      <MistBank y={96} h={12} delay={-6} opacity={0.6} />
      <L d={3} over={<path className="sc-foam" d="M118 120q5-3 10 0t10 0" stroke="#F4F8F6" strokeWidth="1.6" fill="none" strokeLinecap="round" />}>
        <path d="M128 160V112C140 96 166 88 196 88 236 88 280 94 320 92V160Z" fill={`url(#${g("cliff")})`} />
        <path d="M124 114C138 96 166 86 196 86 236 86 280 92 320 90V100C280 102 236 96 196 96 170 96 148 104 134 118Z" fill={`url(#${g("top")})`} />
        <path d="M148 122v34M170 110v48M194 104v56M222 104v56" stroke="#5A5144" strokeWidth="0.9" opacity="0.55" />
        {/* coast path */}
        <path d="M150 104C178 94 214 92 250 94S300 96 320 94" stroke="#EADFC2" strokeWidth="1.6" fill="none" strokeDasharray="4 3" />
      </L>
      <L d={4}>
        {/* sea pinks (thrift) along the cliff top */}
        {[[244, 100], [256, 98], [270, 101], [284, 97], [298, 100], [310, 98], [232, 103], [190, 98], [204, 96]].map(([x, y], i) => (
          <g key={i} className="sc-sway" style={{ animationDelay: `${-i * 0.4}s` }}>
            <path d={`M${x} ${y + 4}v-4`} stroke="#4E7C42" strokeWidth="0.8" />
            <circle cx={x} cy={y} r="2" fill={i % 2 ? "#E58FB0" : "#F2A9C2"} />
          </g>
        ))}
        {/* puffin on a rock */}
        <path d="M24 160c2-14 12-22 26-22s22 10 24 22Z" fill="#6E6556" />
        <CastShadow x={48} y={145} w={12} h={22} />
        <g transform="translate(48 134)">
          <g className="sc-hop" style={{ animationDuration: "3.4s" }}>
            <ellipse cx="0" cy="0" rx="6.5" ry="9" fill="#1F1E1C" />
            <ellipse cx="2" cy="2.5" rx="4" ry="6" fill="#FBF8F1" />
            <circle cx="1.5" cy="-9" r="5.6" fill="#1F1E1C" />
            <ellipse cx="3" cy="-8.6" rx="3.4" ry="3" fill="#F1EEE6" />
            <circle cx="3.6" cy="-9" r="1" fill="#1F1E1C" />
            <path d="M6.2-10.6l6 1.8-6 3.2Z" fill="#E8742F" />
            <path d="M6.2-8.2l4.6 0.6" stroke="#F4C64A" strokeWidth="1" />
          </g>
          <path d="M-2 8.5v3M2.5 8.5v3" stroke="#E8742F" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </L>
      <L d={5}>
        <Birds y={50} delay={-3} color="#3F4A4E" />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 5. St Ives, Cornwall: turquoise bay, harbour town, Godrevy light    */
/* ------------------------------------------------------------------ */
function Cornwall({ g }: SceneProps) {
  const houses: [number, number, string][] = [
    [6, 88, "#FBF7EE"], [24, 82, "#F3EBDD"], [42, 86, "#FBF7EE"], [60, 92, "#EFE6D6"], [14, 100, "#F3EBDD"], [34, 98, "#FBF7EE"], [54, 104, "#F7F0E3"], [76, 102, "#FBF7EE"],
  ];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#8FCBE0"], ["0.7", "#D9EFEE"], ["1", "#F2F1E2"]]} />
      <LG id={g("hill")} stops={[["0", "#9CC18F"], ["1", "#7FA875"]]} />
      <LG id={g("sand")} stops={[["0", "#F6E7C3"], ["1", "#E9D3A3"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={150} cy={30} r={11} core="#FFFBEA" glow="#FFF1BF" rays />
        <Cloud x={70} y={30} delay={-6} />
        <Cloud x={250} y={22} s={0.8} delay={-1} />
      </L>
      <L
        d={2}
        under={<Water g={g} y={98} top="#3FB1B0" bottom="#1C7489" path={34} lines={[[120, 110, 22], [160, 118, 30], [210, 128, 24], [140, 136, 34], [230, 146, 26]]} />}
        over={
          <g transform="translate(270 54)">
            <path className="sc-beam" d="M14 0 86-18v34Z" fill="#FFE8A3" />
          </g>
        }
      >
        {/* Godrevy lighthouse on its island, out in the bay */}
        <Far>
          <path d="M232 100c8-12 26-16 44-14 18 2 30 8 44 6V104H232Z" fill="#8A7E68" />
          <path d="M236 98c10-8 24-11 40-10 16 1 30 6 44 4v4c-14 2-28-3-44-4-16-1-30 2-40 9Z" fill="#8DB57F" />
        </Far>
        <g transform="translate(270 54)">
          <path d="M1 38 4 4h10l3 34Z" fill="#FBF8F1" />
          <path d="M1 38 4 4h3l-2 34Z" fill="#E3DED2" />
          <rect x="2.5" y="-4" width="13" height="9" fill="#2F3A40" />
          <rect x="4" y="-2.5" width="10" height="5" fill="#FFE8A3" />
          <path d="M2-4h14l-7-5Z" fill="#2F3A40" />
          <rect x="-12" y="26" width="13" height="12" fill="#FBF8F1" />
          <path d="M-13 27l7.5-6 7.5 6Z" fill="#596770" />
        </g>
      </L>
      <MistBank y={94} h={12} delay={-8} opacity={0.55} />
      <L d={3} over={<path className="sc-foam" d="M40 112q20 1 40 6t28 8" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8" />}>
        <path d="M0 108C14 80 50 70 92 84L110 108Z" fill={`url(#${g("hill")})`} />
        {houses.map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="0" y="5" width="15" height="11" fill={c} />
            <path d="M-1 6 7.5 0 16 6Z" fill={i % 2 ? "#5F6B74" : "#4D5861"} />
            <rect x="3" y="9" width="3" height="3" fill="#6FB4C4" />
            <rect x="9" y="9" width="3" height="3" fill="#6FB4C4" />
          </g>
        ))}
        {/* the church tower by the harbour */}
        <g transform="translate(92 76)">
          <rect x="0" y="0" width="9" height="30" fill="#C9BFAE" />
          {[0, 3.3, 6.6].map((x) => (
            <rect key={x} x={x} y="-3" width="2.4" height="4" fill="#C9BFAE" />
          ))}
          <rect x="3" y="6" width="3" height="5" fill="#6A6258" />
        </g>
        <path d="M0 110C40 106 80 110 112 122 92 134 50 138 0 136Z" fill={`url(#${g("sand")})`} />
        <CastShadow x={96.5} y={109} w={9} h={30} />
      </L>
      <L d={4}>
        {/* harbour boats */}
        {[[132, 112, "#2F6FA7"], [176, 124, "#C44B3C"]].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="sc-bob" style={{ animationDelay: `${-i * 1.3}s` }}>
              <path d="M0 10h30l-6 7H5Z" fill={c as string} />
              <path d="M15 10V-12" stroke="#2A2925" strokeWidth="1" />
              <path d="M15.5-11 27 8H15.5Z" fill="#FBF8F1" />
              <path d="M14.5-8 6 8h8.5Z" fill="#F2C9A8" />
            </g>
          </g>
        ))}
      </L>
      <L d={5}>
        <Birds y={46} delay={-1} />
        <Birds y={64} delay={-10} s={0.8} />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 6. London at blue hour: Westminster, the Eye and a red bus          */
/* ------------------------------------------------------------------ */
function London({ g }: SceneProps) {
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#2C3763"], ["0.55", "#7B6B9C"], ["0.85", "#E2A383"], ["1", "#F4C796"]]} />
      <LG id={g("far")} stops={[["0", "#5A5A86"], ["1", "#7A6F98"]]} />
      <LG id={g("stone")} stops={[["0", "#E8C783"], ["1", "#B9935A"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        {[[30, 20], [90, 12], [140, 28], [200, 16], [300, 30], [250, 10]].map(([x, y], i) => (
          <circle key={i} className="sc-twinkle" style={{ animationDelay: `${-i * 0.8}s` }} cx={x} cy={y} r="0.9" fill="#FFF6E0" />
        ))}
        <Cloud x={120} y={40} s={0.8} tint="#C7A3B8" shade="#9E819F" delay={-7} />
        <LowSun />
      </L>
      <L d={1}>
        {/* the City far behind: the Shard and St Paul's */}
        <Far>
          <path d="M150 112V96h8v-8h10v8h6V90h8v22ZM186 112 196 58 206 112Z M214 112V92h4a9 9 0 0 1 18 0h4v20Z" fill={`url(#${g("far")})`} />
          <path d="M224 82v-6" stroke="#5A5A86" strokeWidth="1.5" />
        </Far>
      </L>
      <MistBank y={100} h={14} delay={-3} opacity={0.5} />
      <L
        d={2}
        over={
          <>
            {/* the Eye, turning very slowly */}
            <g transform="translate(270 70)">
              <g className="sc-spin">
            <circle r="34" fill="none" stroke="#E7D9EE" strokeWidth="1.6" opacity="0.85" />
            <circle r="31" fill="none" stroke="#E7D9EE" strokeWidth="0.6" opacity="0.6" />
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i * Math.PI) / 8;
              return <path key={i} d={`M0 0L${(31 * Math.cos(a)).toFixed(1)} ${(31 * Math.sin(a)).toFixed(1)}`} stroke="#E7D9EE" strokeWidth="0.4" opacity="0.6" />;
            })}
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i * Math.PI) / 8;
              return <circle key={`c${i}`} className="sc-twinkle" style={{ animationDelay: `${-i * 0.35}s` }} cx={(34 * Math.cos(a)).toFixed(1)} cy={(34 * Math.sin(a)).toFixed(1)} r="1.6" fill="#BFE4F0" />;
            })}
              </g>
              <circle r="3" fill="#E7D9EE" />
              <path d="M-16 42 0 0 16 42" stroke="#E7D9EE" strokeWidth="2" fill="none" />
            </g>
            {Array.from({ length: 12 }, (_, i) =>
              i % 4 ? null : <rect key={i} className="sc-flicker" style={{ animationDelay: `${-i * 0.5}s` }} x={68 + i * 7} y="104" width="2.2" height="4" fill="#FFE6A8" />,
            )}
            <circle className="sc-glow" cx="50" cy="54" r="11" fill="#FFE6A8" opacity="0.35" />
          </>
        }
      >
        {/* Palace of Westminster and the Elizabeth Tower */}
        <g>
          <rect x="62" y="84" width="92" height="30" fill={`url(#${g("stone")})`} />
          {[66, 80, 94, 108, 122, 136, 148].map((x, i) => (
            <path key={x} d={`M${x} 84v-${i % 2 ? 8 : 5}h3v${i % 2 ? 8 : 5}`} fill="#D9B470" />
          ))}
          <path d="M66 92h86M66 100h86" stroke="#9E7B45" strokeWidth="0.6" opacity="0.7" />
          {Array.from({ length: 12 }, (_, i) => (i % 4 ? <rect key={i} x={68 + i * 7} y="104" width="2.2" height="4" fill="#FFE6A8" /> : null))}
          <g transform="translate(40 18)">
            <rect x="0" y="26" width="20" height="96" fill={`url(#${g("stone")})`} />
            <path d="M0 26 10 2l10 24Z" fill="#3C4A60" />
            <path d="M10 2V-6" stroke="#3C4A60" strokeWidth="1.4" />
            <rect x="-1" y="26" width="22" height="20" fill="#D9B470" />
            <circle cx="10" cy="36" r="7" fill="#FFF2C9" />
            <path d="M10 36v-4.5M10 36l3.4 1.8" stroke="#2A2925" strokeWidth="1" strokeLinecap="round" />
            <path d="M4 56v60M10 56v60M16 56v60" stroke="#9E7B45" strokeWidth="0.7" />
          </g>
        </g>
      </L>
      <L
        d={3}
        over={
          <>
            {[20, 70, 120, 170, 220, 270].map((x) => (
              <circle key={x} className="sc-flicker" style={{ animationDelay: `${-x / 50}s` }} cx={x} cy="102" r="1.8" fill="#FFE6A8" />
            ))}
            <g className="sc-drive">
              <g transform="translate(150 94)">
                <CastShadow x={17} y={20} w={30} h={12} soft={0.8} />
            <rect x="0" y="0" width="34" height="18" rx="2.5" fill="#C8382F" />
            <rect x="3" y="3" width="28" height="4.5" rx="1" fill="#FFE9C2" />
            <rect x="3" y="10" width="22" height="4" rx="1" fill="#FFE9C2" />
            <circle cx="8" cy="18" r="2.6" fill="#1E1E1E" />
            <circle cx="27" cy="18" r="2.6" fill="#1E1E1E" />
              </g>
            </g>
          </>
        }
      >
        {/* Westminster Bridge */}
        <rect y="112" width="320" height="6" fill="#3F5B4E" />
        <path d="M0 118h320v3H0Z" fill="#2F463B" />
        {[20, 70, 120, 170, 220, 270].map((x) => (
          <path key={x} d={`M${x} 112v-9`} stroke="#2F463B" strokeWidth="1" />
        ))}
      </L>
      <L d={4}>
        <Water g={g} y={121} top="#3F4E7A" bottom="#1F2747" glint="#FFD98E" path={30} lines={[[44, 128, 14], [48, 138, 10], [52, 150, 16], [100, 130, 30], [120, 144, 24], [262, 130, 10], [270, 142, 14], [190, 136, 20]]} />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 7. The Highlands: misty loch, ruined castle, heather and Nessie     */
/* ------------------------------------------------------------------ */
function Scotland({ g }: SceneProps) {
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#C9D3E2"], ["0.6", "#E7E6E6"], ["1", "#F4E8D8"]]} />
      <LG id={g("m1")} stops={[["0", "#A4AEC4"], ["1", "#C6CBD8"]]} />
      <LG id={g("m2")} stops={[["0", "#7D879F"], ["1", "#A0A6B8"]]} />
      <LG id={g("m3")} stops={[["0", "#5E6B5E"], ["1", "#7A856E"]]} />
      <LG id={g("heather")} stops={[["0", "#8A6A9E"], ["1", "#5E4A6E"]]} />
      <LG id={g("mist")} stops={[["0", "#FFFFFF", 0], ["0.5", "#FFFFFF", 0.7], ["1", "#FFFFFF", 0]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={236} cy={40} r={10} core="#FFF6E2" glow="#FFE9C4" />
      </L>
      <L d={1}>
        <Far>
          <path d="M0 92 34 60 58 72 92 44 124 70 150 58 184 80 214 54 252 74 286 58 320 72V100H0Z" fill={`url(#${g("m1")})`} />
          <path d="M92 44l9 8-5-1-4 4-4-4-6 2ZM214 54l8 7-5-1-3 3-4-3-5 1Z" fill="#F4F4F6" opacity="0.9" />
        </Far>
      </L>
      <MistBank y={80} h={16} delay={-12} opacity={0.7} />
      <L d={2} over={<rect className="sc-mist" x="-40" y="88" width="400" height="16" fill={`url(#${g("mist")})`} />}>
        <path d="M0 104 40 78 74 92 110 70 150 94 190 76 228 96 262 80 320 98V112H0Z" fill={`url(#${g("m2")})`} />
      </L>
      <L
        d={3}
        under={<Water g={g} y={108} top="#7F98AE" bottom="#56708A" path={24} lines={[[40, 116, 20], [120, 122, 30], [230, 118, 24], [180, 130, 26]]} />}
        over={
          <>
            {/* Nessie, now and then */}
            <svg x="150" y="104" width="56" height="16" overflow="hidden">
              <g className="sc-nessie sc-nessie-rest" fill="#3A5444">
                <path d="M4 16c0-8 4-12 8-12s6 4 6 12Z" />
                <path d="M22 16c0-6 3-9 6-9s5 3 5 9Z" />
                <path d="M37 16c0-9 2-14 6-14 3 0 5 2 5 5h-3c0-1-1-2-2-2-2 0-2 4-2 11Z" />
                <circle cx="44" cy="4.5" r="0.8" fill="#E7E6E6" />
              </g>
            </svg>
            <g transform="translate(96 114)">
              <g className="sc-bob">
                <path d="M0 4h22l-4 5H3Z" fill="#FBF8F1" />
                <rect x="7" y="-3" width="7" height="7" fill="#B8463C" />
              </g>
            </g>
          </>
        }
      >
        {/* Urquhart Castle on its headland */}
        <path d="M196 132c10-14 30-20 54-18 24 2 48 8 70 6V136H196Z" fill={`url(#${g("m3")})`} />
        <CastShadow x={248} y={122} w={48} h={38} />
        <g transform="translate(224 82)">
          <path d="M0 40V6l3-4 2 3 3-5 3 4 3-2 2 4v34Z" fill="#8F897A" />
          <path d="M0 40V6l3-4 2 3 3-5 3 4" fill="none" stroke="#6F6A5E" strokeWidth="0.8" />
          <rect x="5" y="14" width="4" height="7" fill="#3C3A36" />
          <rect x="5" y="27" width="4" height="5" fill="#3C3A36" />
          <path d="M16 40V24h28l4 6v10Z" fill="#9C9686" />
          <path d="M16 24l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3" fill="none" stroke="#9C9686" strokeWidth="2" />
        </g>
      </L>
      <L d={4}>
        <path d="M0 132C50 124 110 124 170 132S280 140 320 134V160H0Z" fill={`url(#${g("heather")})`} />
        {Array.from({ length: 26 }, (_, i) => {
          const x = 6 + i * 12.3 + (i % 3) * 2;
          const y = 140 + (i % 4) * 4.5;
          return (
            <g key={i} className="sc-sway" style={{ animationDelay: `${-i * 0.3}s` }}>
              <path d={`M${x} ${y + 8}q1-5 0-9`} stroke="#4F5E3F" strokeWidth="1" fill="none" />
              <circle cx={x} cy={y - 1} r={2.2} fill={i % 3 ? "#B48ACB" : "#D3A8E2"} />
              <circle cx={x + 1.5} cy={y + 2.5} r={1.5} fill="#9C74B4" />
            </g>
          );
        })}
      </L>
      <L d={5}>
        <Birds y={46} delay={-8} color="#4A4E5A" />
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Louisiana: sunset on the Mississippi, steamboat and cypresses    */
/* ------------------------------------------------------------------ */
function Louisiana({ g }: SceneProps) {
  const lit = useLight();
  const balcony = (x: number, y: number, w: number) => (
    <g>
      <rect x={x} y={y} width={w} height="1.6" fill="#2E3A33" />
      {Array.from({ length: Math.floor(w / 4) + 1 }, (_, i) => (
        <path key={i} d={`M${x + i * 4} ${y}v-7`} stroke="#2E3A33" strokeWidth="0.7" />
      ))}
      <rect x={x} y={y - 8} width={w} height="1.2" fill="#2E3A33" />
    </g>
  );
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#6E5B8E"], ["0.4", "#D9837B"], ["0.75", "#F2B27A"], ["1", "#FAD39A"]]} />
      <LG id={g("river")} stops={[["0", "#C58A73"], ["1", "#5B4A62"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={212} cy={96} r={22} core="#FFD995" glow="#FFB66E" rays />
        <Cloud x={110} y={36} tint="#F2B4A0" shade="#C98A8C" delay={-3} />
        <Cloud x={280} y={48} s={0.7} tint="#F2B4A0" shade="#C98A8C" delay={-12} />
      </L>
      <L d={1}>
        <Far>
          <path d="M0 108h320v6H0Z" fill="#6F5D78" opacity="0.6" />
        </Far>
      </L>
      <L
        d={2}
        under={
          <>
            <rect y="112" width="320" height="48" fill={`url(#${g("river")})`} />
            {lit ? (
              <Glitter y={112.4} h={34} spread={30} />
            ) : (
              <g stroke="#FFD995" strokeLinecap="round">
                {[[196, 118, 32], [200, 126, 24], [204, 134, 18], [206, 144, 14], [208, 154, 10]].map(([x, y, w], i) => (
                  <path key={i} className="sc-shimmer" style={{ animationDelay: `${-i * 0.6}s` }} d={`M${x} ${y}h${w}`} strokeWidth="1.6" opacity="0.7" />
                ))}
              </g>
            )}
          </>
        }
      />
      <MistBank y={104} h={12} delay={-7} opacity={0.5} />
      <L
        d={3}
        over={
          <>
            {[22, 64].map((x) => (
              <circle key={x} className="sc-flicker" cx={x} cy="96" r="2.2" fill="#FFE29A" />
            ))}
            {/* paddle steamer with its stern wheel */}
            <g transform="translate(148 88)">
              {[0, 1.2, 2.4].map((d) => (
                <circle key={d} className="sc-smoke" cx="22" cy="-16" r="3.5" fill="#F3DCCB" style={{ animationDelay: `${-d}s` }} />
              ))}
              <g className="sc-bob" style={{ animationDuration: "5s" }}>
                <path d="M0 22h70l-6 8H6Z" fill="#FBF6EC" />
                <rect x="6" y="12" width="56" height="10" fill="#FBF6EC" />
                <rect x="14" y="4" width="38" height="8" fill="#FBF6EC" />
                {lit && <path d="M64 12V22M52 4v8M70 22l-6 8" stroke="#3A2A44" strokeWidth="3" opacity="0.18" />}
                <path d="M6 12h56M14 4h38M4 22h66" stroke="#B8463C" strokeWidth="1.6" />
                <path d="M10 17h48M18 8h30" stroke="#5B4A62" strokeWidth="0.8" strokeDasharray="2 2" />
                <rect x="19" y="-14" width="4" height="18" fill="#2A2925" />
                <rect x="29" y="-14" width="4" height="18" fill="#2A2925" />
                <path d="M18-14h6M28-14h6" stroke="#E0A93B" strokeWidth="1.6" />
                <g transform="translate(72 20)">
                  <g className="sc-spin-fast">
                    <circle r="9" fill="#B8463C" />
                    <path d="M0-9v18M-9 0h18M-6.4-6.4l12.8 12.8M6.4-6.4-6.4 6.4" stroke="#FBF6EC" strokeWidth="1" />
                  </g>
                </g>
              </g>
            </g>
          </>
        }
      >
        {/* French Quarter townhouses with galleries and gas lamps */}
        <g>
          <rect x="0" y="50" width="44" height="64" fill="#D98C86" />
          <rect x="44" y="60" width="42" height="54" fill="#E9C36E" />
          <rect x="86" y="68" width="30" height="46" fill="#8FB59E" />
          <path d="M0 50h44M44 60h42M86 68h30" stroke="#7C5A52" strokeWidth="2.6" />
          {[6, 20, 34].map((x) => (
            <g key={x}>
              <rect x={x} y="58" width="6" height="12" fill="#FFE7B8" opacity="0.85" />
              <rect x={x} y="88" width="6" height="16" fill="#FFE7B8" opacity="0.85" />
            </g>
          ))}
          {[52, 66, 76].map((x) => (
            <g key={x}>
              <rect x={x} y="68" width="5" height="10" fill="#FFE7B8" opacity="0.85" />
              <rect x={x} y="92" width="5" height="14" fill="#FFE7B8" opacity="0.85" />
            </g>
          ))}
          <rect x="94" y="78" width="5" height="10" fill="#FFE7B8" opacity="0.85" />
          <rect x="104" y="78" width="5" height="10" fill="#FFE7B8" opacity="0.85" />
          {balcony(0, 82, 44)}
          {balcony(44, 86, 42)}
          <rect y="112" width="120" height="3" fill="#4A3F4E" />
        </g>
      </L>
      <L d={4}>
        {/* bald cypresses with Spanish moss */}
        <g fill="#3A3138">
          <path d="M282 160 288 72h6l6 88Z" />
          <path d="M260 160c6-6 14-8 22-6l18 0c8-2 16 0 20 6Z" />
          <ellipse cx="292" cy="76" rx="30" ry="12" />
          <ellipse cx="276" cy="92" rx="18" ry="8" />
          <ellipse cx="308" cy="96" rx="16" ry="7" />
        </g>
        <g stroke="#7C7480" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
          {[[268, 84, 12], [278, 86, 16], [292, 86, 10], [304, 84, 14], [266, 98, 10], [300, 102, 12], [314, 100, 8]].map(([x, y, h], i) => (
            <path key={i} className="sc-sway" style={{ animationDelay: `${-i * 0.5}s` }} d={`M${x} ${y}v${h}`} />
          ))}
        </g>
        {[[230, 60], [250, 74], [180, 52], [300, 40], [126, 64], [210, 44]].map(([x, y], i) => (
          <circle key={i} className="sc-firefly" style={{ animationDelay: `${-i * 0.9}s` }} cx={x} cy={y} r="1.3" fill="#FFF4B0" />
        ))}
      </L>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 9. California: golden hour, fog under the Golden Gate, Big Sur     */
/* ------------------------------------------------------------------ */
function California({ g }: SceneProps) {
  const lit = useLight();
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#9C88B0"], ["0.45", "#F0A07C"], ["0.8", "#F9CD92"], ["1", "#FBE2B0"]]} />
      <LG id={g("sea")} stops={[["0", "#5C8C9C"], ["1", "#284C5E"]]} />
      <LG id={g("cliff")} stops={[["0", "#7A5C4A"], ["1", "#4A3A32"]]} />
      <LG id={g("fog")} stops={[["0", "#FFFFFF", 0], ["0.4", "#FFF4EA", 0.85], ["1", "#FFF4EA", 0]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={250} cy={104} r={18} core="#FFE3A6" glow="#FFB874" rays />
      </L>
      <L d={1}>
        <Far>
          <path d="M0 104c30-10 56-14 82-8 20-10 44-12 66-6V112H0Z" fill="#B58C8E" opacity="0.7" />
        </Far>
        <rect y="104" width="320" height="56" fill={`url(#${g("sea")})`} />
        {lit ? (
          <Glitter y={104.4} h={40} spread={34} />
        ) : (
          <g stroke="#FFE3A6" strokeLinecap="round">
            {[[232, 110, 36], [238, 118, 26], [242, 128, 20], [244, 140, 16], [246, 152, 12]].map(([x, y, w], i) => (
              <path key={i} className="sc-shimmer" style={{ animationDelay: `${-i * 0.5}s` }} d={`M${x} ${y}h${w}`} strokeWidth="1.6" opacity="0.75" />
            ))}
          </g>
        )}
      </L>
      <L
        d={2}
        over={
          <>
            <rect className="sc-fog" x="-60" y="94" width="300" height="24" rx="12" fill={`url(#${g("fog")})`} />
            <rect className="sc-fog" style={{ animationDelay: "-9s" }} x="120" y="100" width="260" height="18" rx="9" fill={`url(#${g("fog")})`} />
          </>
        }
      >
        {/* the Golden Gate Bridge, its far tower in the haze */}
        <g fill="none" stroke="#C0452F">
          <path d="M214 112V60" strokeWidth="3" opacity="0.7" />
          <path d="M120 112V30" strokeWidth="5" />
          <path d="M116 44h8M116 62h8M116 80h8M210 70h8M210 84h8" strokeWidth="1.6" />
          <path d="M40 106C80 104 108 70 120 32c14 44 60 68 94 30 8 20 30 40 70 46" strokeWidth="1.4" />
          <path d="M30 108h290" strokeWidth="3" />
          {Array.from({ length: 22 }, (_, i) => {
            const x = 44 + i * 12;
            if (Math.abs(x - 120) < 4 || Math.abs(x - 214) < 4) return null;
            return <path key={i} d={`M${x} 107v-${Math.max(2, 26 - Math.abs(((x - 120) % 94) - 47) * 0.5)}`} strokeWidth="0.5" opacity="0.8" />;
          })}
        </g>
      </L>
      <L d={3} over={<path className="sc-foam" d="M60 150q6-3 12 0t12 0" stroke="#FFF4EA" strokeWidth="1.6" fill="none" strokeLinecap="round" />}>
        {/* Big Sur headland with a windswept Monterey cypress */}
        <path d="M0 160V96c14-4 30-2 42 6 12 8 20 22 30 34 8 10 20 18 28 24Z" fill={`url(#${g("cliff")})`} />
        <path d="M0 96c14-4 30-2 42 6l-4 3c-12-6-26-8-38-5Z" fill="#7C8A5A" />
        <CastShadow x={25.5} y={99} w={8} h={34} />
        <g fill="#2F3A2C">
          <path d="M22 98 24 72h3l2 26Z" />
          <path d="M4 70c6-6 18-8 28-4 10-4 22-2 28 4-6 4-16 4-24 2-8 3-22 4-32-2Z" />
          <path d="M14 62c6-4 14-4 20-1 6-2 12-1 16 2-6 3-14 3-20 1-6 2-12 1-16-2Z" />
        </g>
      </L>
      <L d={4}>
        <Birds y={44} delay={-5} color="#5A3E40" s={1.2} />
        <Birds y={60} delay={-13} color="#5A3E40" />
      </L>
    </g>
  );
}

const SCENES: Record<string, (p: SceneProps) => React.ReactElement> = {
  bretagne: Brittany,
  gilford: Gilford,
  belfast: Belfast,
  w1: Ireland,
  cork: Cork,
  wales: Wales,
  w2: Cornwall,
  w3: London,
  scotland: Scotland,
  w4: Louisiana,
  w5: California,
};
