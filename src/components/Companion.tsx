"use client";

import { createContext, useContext, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { CompanionStage, Slot } from "@/lib/engine/gamification";

export type Mood = "idle" | "happy" | "cheer" | "think" | "sad" | "sleepy";

/**
 * "Come Back" — an original pony companion drawn in SVG (viewBox 200×200, front view, chibi proportions).
 * Bay coat with black points and a white star + thin stripe. Stage (1–5) deepens the coat and adds details (flower, ribbon, golden glow).
 * Layer order: glow → saddlebag (left flank) → tail → rear legs → body → front legs → outfit → side mane → head
 * → face → accessory → hat → ears → forelock → held object.
 * Anchor points used by items: eyes (80,100)/(120,100), muzzle (100,124), chest (100,146), hat brim y≈62.
 * Items are shaded with shared "materials" (3-stop gradients), a soft drop shadow and highlights,
 * and a few of them move (lantern flame, steam, tassel, scarf tail, twinkling stars) unless motion is reduced.
 */
/** Bay coat (brown-red body, black mane, tail and lower legs), like the real horse it portrays. */
export const PONY_STAGES: Record<CompanionStage, { coat: string; shade: string; light: string; mane: string; maneDark: string }> = {
  1: { coat: "#A85C38", shade: "#8E4A2C", light: "#C07A52", mane: "#231C19", maneDark: "#3A302B" },
  2: { coat: "#A25734", shade: "#884629", light: "#BA744D", mane: "#201916", maneDark: "#3A302B" },
  3: { coat: "#9C5231", shade: "#824226", light: "#B46E48", mane: "#1D1714", maneDark: "#3A302B" },
  4: { coat: "#964D2E", shade: "#7C3E23", light: "#AE6843", mane: "#1B1512", maneDark: "#3A302B" },
  5: { coat: "#90482B", shade: "#763A21", light: "#A8623F", mane: "#181210", maneDark: "#4A3A30" },
};
const MUZZLE = "#5E3A2C";
const WHITE = "#FFFAF2";
const LEG_DARK = "#231C19";
const HOOF = "#3E3631";
const INK = "#2A2925";
const MOUTH = "#F3D9C2";

/** Item materials: light → mid → dark, painted top to bottom. */
const MATS = {
  gold: ["#FCE7A2", "#E8BC52", "#A97C22"],
  leather: ["#B8875A", "#8A5A35", "#5A3920"],
  teal: ["#79BDB6", "#4E8C88", "#2F5E5A"],
  red: ["#E8857A", "#C4574A", "#8A372E"],
  navy: ["#4A5880", "#283250", "#141A2C"],
  cream: ["#FFFFFF", "#FAF3E6", "#DCCDB2"],
  tweed: ["#A6967B", "#7A6A55", "#4E4334"],
  straw: ["#FBEBB6", "#EBCB7C", "#C29A4E"],
  khaki: ["#E2BD8E", "#C99C6B", "#93693E"],
  violet: ["#7D81C6", "#4A4E8C", "#2B2E5E"],
  steel: ["#F4F6F9", "#B9BFC9", "#767C87"],
  green: ["#6AAE7C", "#3F6B4E", "#24402E"],
  yellow: ["#FBE07E", "#EDBE44", "#BC8A1E"],
  ink: ["#57534B", "#2A2925", "#121110"],
  orange: ["#F5B07E", "#E08A52", "#A85A2A"],
  glass: ["#E9F4F7", "#BBD9E2", "#86AFBE"],
} as const;
type Mat = keyof typeof MATS;
const IdCtx = createContext("it");
/** `url(#…)` of a material, scoped to the current SVG so several companions can share a page. */
function useMat() {
  const p = useContext(IdCtx);
  return (k: Mat | "glow" | "shadow") => (k === "shadow" ? `url(#${p}-shadow)` : `url(#${p}-${k})`);
}

function ItemDefs({ p }: { p: string }) {
  return (
    <defs>
      {(Object.keys(MATS) as Mat[]).map((k) => (
        <linearGradient key={k} id={`${p}-${k}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={MATS[k][0]} />
          <stop offset="0.5" stopColor={MATS[k][1]} />
          <stop offset="1" stopColor={MATS[k][2]} />
        </linearGradient>
      ))}
      <radialGradient id={`${p}-glow`}>
        <stop offset="0" stopColor="#FFF3C4" stopOpacity="0.95" />
        <stop offset="0.45" stopColor="#F6CF6A" stopOpacity="0.45" />
        <stop offset="1" stopColor="#F6CF6A" stopOpacity="0" />
      </radialGradient>
      <filter id={`${p}-shadow`} x="-25%" y="-25%" width="150%" height="160%">
        <feDropShadow dx="0" dy="1.8" stdDeviation="1.4" floodColor="#2A1608" floodOpacity="0.3" />
      </filter>
    </defs>
  );
}

export function Companion({
  stage = 1,
  mood = "idle",
  equipped = {},
  size = 160,
  className,
  float = true,
  layers = "all",
  label = "Ton compagnon",
}: {
  stage?: CompanionStage;
  mood?: Mood;
  equipped?: Record<string, string>;
  size?: number;
  className?: string;
  float?: boolean;
  /** "items" draws only the equipped items (used for the reference sheet) */
  layers?: "all" | "items";
  label?: string;
}) {
  const reduce = useReducedMotion();
  const p = "it" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = PONY_STAGES[stage];
  const anim = !reduce && float;
  const bounce = mood === "cheer" ? { y: [0, -10, 0] } : anim ? { y: [0, -3, 0] } : undefined;
  const base = layers === "all";
  const hoodOn = equipped.hat === "hat-ranger";
  const hasItems = Object.values(equipped).some(Boolean);

  return (
    <IdCtx.Provider value={p}>
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className={[className, anim ? "it-live" : ""].filter(Boolean).join(" ")}
        role="img"
        aria-label={label}
        animate={bounce}
        transition={{ duration: mood === "cheer" ? 0.6 : 4, repeat: mood === "cheer" ? 2 : Infinity, ease: "easeInOut" }}
      >
        {hasItems && <ItemDefs p={p} />}
        {base && stage === 5 && <circle cx="100" cy="118" r="88" fill="#F2C66D" opacity="0.18" />}
        {base && <ellipse cx="100" cy="186" rx="50" ry="7" fill={INK} opacity="0.1" />}

        {equipped.backpack && <ItemShape slot="backpack" id={equipped.backpack} />}
        {base && <Body c={c} mood={mood} stage={stage} />}
        {equipped.outfit && <ItemShape slot="outfit" id={equipped.outfit} />}
        {base && <Head c={c} />}
        {base && <Face mood={mood} />}
        {equipped.accessory && <ItemShape slot="accessory" id={equipped.accessory} />}
        {equipped.hat && <ItemShape slot="hat" id={equipped.hat} />}
        {base && !hoodOn && <Ears c={c} mood={mood} />}
        {base && !hoodOn && <Forelock c={c} stage={stage} hidden={!!equipped.hat && equipped.hat !== "hat-flower" && equipped.hat !== "hat-crown"} />}
        {equipped.held && <ItemShape slot="held" id={equipped.held} />}

        {base && mood === "cheer" && (
          <g fill="#E3B54A">
            <path d="M28 64l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
            <path d="M170 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
            <path d="M164 96l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
          </g>
        )}
        {base && mood === "sleepy" && (
          <text x="146" y="56" fontFamily="var(--font-display)" fontSize="20" fill="#6F6A5F">
            z<tspan dy="-8" fontSize="14">z</tspan>
          </text>
        )}
      </motion.svg>
    </IdCtx.Provider>
  );
}

/** One item at its place on the pony (same transforms the full companion uses). */
function ItemShape({ slot, id }: { slot: Slot; id: string }) {
  const m = useMat();
  switch (slot) {
    case "backpack":
      return (
        <g transform="translate(204 28) scale(-1 1)" filter={m("shadow")}>
          <Backpack id={id} />
        </g>
      );
    case "outfit":
      return (
        <g transform="translate(100 150) scale(0.82 0.72) translate(-100 -134)">
          <Outfit id={id} />
        </g>
      );
    case "accessory":
      return (
        <g transform={ACCESSORY_AT[id] ?? ""} filter={m("shadow")}>
          <Accessory id={id} />
        </g>
      );
    case "hat":
      return (
        <g transform={HAT_AT[id] ?? "translate(0 -20)"} filter={m("shadow")}>
          <Hat id={id} />
        </g>
      );
    case "held":
      return (
        <g transform="translate(8 4)" filter={m("shadow")}>
          <Held id={id} />
        </g>
      );
  }
}

/**
 * The item on its own, framed tightly: the SVG measures what it drew and zooms on it.
 * Used for collection cards and the "new item" reveal.
 */
export function ItemThumb({ slot, id, size = 96, className, animated = true, label }: { slot: Slot; id: string; size?: number; className?: string; animated?: boolean; label?: string }) {
  const reduce = useReducedMotion();
  const p = "th" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<SVGGElement>(null);
  const [box, setBox] = useState("0 0 200 200");
  useLayoutEffect(() => {
    const g = ref.current;
    if (!g || typeof g.getBBox !== "function") return;
    try {
      const b = g.getBBox();
      if (!b.width || !b.height) return;
      const side = Math.max(b.width, b.height) * 1.18;
      const x = b.x + b.width / 2 - side / 2;
      const y = b.y + b.height / 2 - side / 2;
      setBox(`${x.toFixed(1)} ${y.toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`);
    } catch {
      /* not rendered yet (jsdom): keep the full frame */
    }
  }, [slot, id]);
  return (
    <IdCtx.Provider value={p}>
      <svg viewBox={box} width={size} height={size} className={[className, animated && !reduce ? "it-live" : ""].filter(Boolean).join(" ")} role="img" aria-label={label}>
        <ItemDefs p={p} />
        <g ref={ref}>
          <ItemShape slot={slot} id={id} />
        </g>
      </svg>
    </IdCtx.Provider>
  );
}

/** Where each hat sits on the pony's head (items were drawn for a brim at y≈84). */
const HAT_AT: Record<string, string> = {
  "hat-beanie": "translate(0 -18)",
  "hat-snow": "translate(0 -18)",
  "hat-explorer": "translate(0 -22)",
  "hat-straw": "translate(0 -22)",
  "hat-captain": "translate(0 -20)",
  "hat-flower": "translate(0 -18)",
  "hat-wizard": "translate(100 64) scale(0.75) translate(-100 -84)",
  "hat-crown": "translate(100 62) scale(0.62) translate(-100 -84)",
  "hat-graduate": "translate(0 -24)",
  "hat-ranger": "translate(100 100) scale(1.06 1.02) translate(-100 -96)",
  "hat-flatcap": "translate(0 -16)",
};
const ACCESSORY_AT: Record<string, string> = {
  "acc-scarf": "translate(0 30)",
  "acc-glasses": "translate(0 -12)",
  "acc-headphones": "translate(0 -14)",
  "acc-bowtie": "translate(0 38)",
  "acc-medal": "translate(0 32)",
  "acc-tartan": "translate(0 30)",
};

type Coat = (typeof PONY_STAGES)[CompanionStage];

function Body({ c, mood, stage }: { c: Coat; mood: Mood; stage: CompanionStage }) {
  const lift = mood === "cheer";
  return (
    <g>
      {/* tail */}
      <path d="M134 146c18-6 32 4 34 20 1 10-4 17-11 18 3-10-1-20-11-25-5-3-9-6-12-13Z" fill={c.mane} />
      <path d="M150 156c6 4 9 10 8 18" stroke={c.maneDark} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* rear legs */}
      {[66, 118].map((x) => (
        <g key={x}>
          <rect x={x} y="150" width="16" height="31" rx="7" fill={c.shade} />
          <rect x={x} y="163" width="16" height="16" rx="5" fill={LEG_DARK} />
          <rect x={x} y="173" width="16" height="9" rx="4" fill={HOOF} />
        </g>
      ))}
      {/* body */}
      <ellipse cx="100" cy="150" rx="40" ry="25" fill={c.coat} />
      <ellipse cx="100" cy="160" rx="25" ry="11" fill={c.light} opacity="0.7" />
      {/* front legs */}
      <g transform={lift ? "rotate(28 91 156)" : undefined}>
        <rect x="84" y="152" width="14" height="31" rx="7" fill={c.coat} />
        <rect x="84" y="165" width="14" height="15" rx="5" fill={LEG_DARK} />
        <rect x="84" y="175" width="14" height="9" rx="4" fill={HOOF} />
      </g>
      <g transform={lift ? "rotate(-28 109 156)" : undefined}>
        <rect x="102" y="152" width="14" height="31" rx="7" fill={c.coat} />
        <rect x="102" y="165" width="14" height="15" rx="5" fill={LEG_DARK} />
        <rect x="102" y="175" width="14" height="9" rx="4" fill={HOOF} />
      </g>
      {stage >= 4 && <path d="M152 150l7-3-1 7Z" fill="#C4574A" />}
    </g>
  );
}

function Head({ c }: { c: Coat }) {
  return (
    <g>
      {/* mane falling on both sides, behind the head */}
      <path d="M126 62c24 6 34 28 30 52-2 14-8 24-16 30 3-14 1-26-6-36Z" fill={c.mane} />
      <path d="M74 62c-22 8-30 28-26 50 2 10 6 17 11 21-2-13 0-26 7-36Z" fill={c.mane} />
      <path d="M100 58c28 0 46 18 46 44 0 26-18 42-46 42s-46-16-46-42c0-26 18-44 46-44Z" fill={c.coat} />
      {/* muzzle: lighter band then dark nose, as on a bay */}
      <ellipse cx="100" cy="122" rx="30" ry="19" fill={c.light} />
      <ellipse cx="100" cy="127" rx="25" ry="14" fill={MUZZLE} />
      <ellipse cx="91" cy="123" rx="2.8" ry="3.6" fill="#1E1613" />
      <ellipse cx="109" cy="123" rx="2.8" ry="3.6" fill="#1E1613" />
      {/* white star with a thin, slightly off-centre stripe down the face */}
      <path d="M95 76c3-3 9-3 11 1 1 3-1 6-3 8-1 1-2 3-2 5l-1 14c0 2-1 3-2 3s-1-1-1-3l0-13c0-2-1-4-2-6-2-2-2-6 0-9Z" fill={WHITE} />
    </g>
  );
}

function Ears({ c, mood }: { c: Coat; mood: Mood }) {
  const droop = mood === "sad" || mood === "sleepy";
  const ear = (
    <g transform={droop ? "rotate(-28 76 68)" : undefined}>
      <path d="M68 76C60 60 59 46 63 34c11 6 20 17 22 31Z" fill={c.coat} />
      <path d="M70 68c-4-9-5-18-3-26 6 5 10 11 12 19Z" fill="#C98A70" />
      <path d="M63 34c4 2 7 4 10 7l-9 3c-1-3-1-7-1-10Z" fill={LEG_DARK} />
    </g>
  );
  return (
    <g>
      {ear}
      <g transform="translate(200 0) scale(-1 1)">{ear}</g>
    </g>
  );
}

function Forelock({ c, stage, hidden }: { c: Coat; stage: CompanionStage; hidden: boolean }) {
  return (
    <g>
      {!hidden && (
        <>
          <path d="M80 70c4-14 18-20 30-16 10 3 16 11 16 22-6-6-12-8-17-6 3 6 1 12-5 17 0-8-4-12-10-13-4 3-9 5-15 5 2-4 2-7 1-9Z" fill={c.mane} />
          <path d="M98 60c8 0 14 4 18 10" stroke={c.maneDark} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
        </>
      )}
      {stage >= 3 && (
        <g transform="translate(134 70)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-5.5" rx="3.6" ry="5.5" fill="#F4B6A6" transform={`rotate(${r})`} />
          ))}
          <circle r="3.2" fill="#E3B54A" />
        </g>
      )}
      {stage >= 5 && (
        <g fill="#F2C66D">
          <circle cx="56" cy="50" r="3" />
          <circle cx="146" cy="40" r="3" />
          <circle cx="100" cy="28" r="2.5" />
        </g>
      )}
    </g>
  );
}

function Face({ mood }: { mood: Mood }) {
  const eyes =
    mood === "happy" || mood === "cheer" ? (
      <>
        <path d="M72 101q8-9 16 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M112 101q8-9 16 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      </>
    ) : mood === "sleepy" ? (
      <>
        <path d="M72 100q8 6 16 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M112 100q8 6 16 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        {[80, 120].map((x) => (
          <g key={x} className="companion-eye">
            <ellipse cx={x} cy={mood === "think" ? 96 : 100} rx="8" ry="10" fill={INK} />
            <circle cx={x + 3} cy={mood === "think" ? 92 : 96} r="3" fill="#fff" />
          </g>
        ))}
        <path d="M71 94l-4-3M129 94l4-3" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  const mouth =
    mood === "sad" ? (
      <path d="M93 137q7-5 14 0" stroke={MOUTH} strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : mood === "cheer" ? (
      <path d="M91 131q9 12 18 0Z" fill="#C4574A" stroke={MOUTH} strokeWidth="2" strokeLinejoin="round" />
    ) : mood === "think" ? (
      <path d="M95 135h10" stroke={MOUTH} strokeWidth="3" strokeLinecap="round" />
    ) : (
      <path d="M93 132q7 6 14 0" stroke={MOUTH} strokeWidth="3" fill="none" strokeLinecap="round" />
    );
  return (
    <g>
      {mood === "sad" && <path d="M70 88l14 4M130 88l-14 4" stroke={INK} strokeWidth="3" strokeLinecap="round" />}
      {eyes}
      <ellipse cx="64" cy="112" rx="8" ry="5" fill="#F09A8A" opacity="0.45" />
      <ellipse cx="136" cy="112" rx="8" ry="5" fill="#F09A8A" opacity="0.45" />
      {mouth}
      {mood === "sad" && <path d="M146 92c3 5 5 8 5 10a5 5 0 0 1-10 0c0-2 2-5 5-10Z" fill="#9CC9E0" />}
    </g>
  );
}


/* ------------------------------------------------------------------ */
/* Items                                                               */
/* ------------------------------------------------------------------ */

const HI = "#FFFFFF";

function Sparkle({ x, y, r = 4, className = "it-twinkle", fill = "#FFF6D6", delay }: { x: number; y: number; r?: number; className?: string; fill?: string; delay?: number }) {
  return (
    <path
      className={className}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      d={`M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}Z`}
      fill={fill}
    />
  );
}

function Hat({ id }: { id: string }) {
  const m = useMat();
  switch (id) {
    case "hat-beanie":
    case "hat-snow": {
      const snow = id === "hat-snow";
      const knit = snow ? "#8A372E" : "#2F5E5A";
      return (
        <g>
          <path d="M58 86c0-26 19-40 42-40s42 14 42 40Z" fill={m(snow ? "red" : "teal")} />
          {[-28, -14, 0, 14, 28].map((dx) => (
            <path key={dx} d={`M${100 + dx * 0.55} 49q${dx * 0.35} 16 ${dx * 0.45} 31`} stroke={knit} strokeWidth="2.2" fill="none" opacity="0.45" strokeLinecap="round" />
          ))}
          {snow && (
            <g fill="#FFF8EA" opacity="0.9">
              {[72, 100, 128].map((x) => (
                <path key={x} d={`M${x} 64l1.4 3.2 3.4.4-2.6 2.2.8 3.4-3-1.8-3 1.8.8-3.4-2.6-2.2 3.4-.4z`} />
              ))}
            </g>
          )}
          <path d="M68 74c3-13 12-21 24-24" stroke={HI} strokeWidth="4" fill="none" opacity="0.3" strokeLinecap="round" />
          <rect x="54" y="78" width="92" height="16" rx="8" fill={m("cream")} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${61 + i * 6} 81v10`} stroke="#C9BBA2" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          ))}
          {snow ? (
            <g>
              <circle cx="100" cy="42" r="10" fill={m("cream")} />
              <circle cx="95" cy="38" r="3" fill={HI} opacity="0.8" />
              <path d="M92 46q8 5 16 0" stroke="#D5C7AE" strokeWidth="1.5" fill="none" />
            </g>
          ) : (
            <rect x="122" y="80" width="11" height="9" rx="2" fill={m("leather")} />
          )}
        </g>
      );
    }
    case "hat-flatcap":
      return (
        <g>
          <path d="M60 86c0-22 18-34 42-34 22 0 38 12 38 30Z" fill={m("tweed")} />
          <g stroke="#B5A68B" strokeWidth="1.2" opacity="0.55" strokeLinecap="round">
            {[66, 76, 86, 96, 106, 116, 126].map((x, i) => (
              <path key={x} d={`M${x} ${80 - (i % 2) * 2}l4 -6M${x + 4} ${74 - (i % 2) * 2}l4 6M${x + 2} ${66 - (i % 3)}l4 -5`} />
            ))}
          </g>
          <path d="M58 86q42 16 86-4l-2-7q-40 14-82 2Z" fill={m("ink")} opacity="0.85" />
          <path d="M62 85q40 12 78-3" stroke="#8C7B63" strokeWidth="1.2" fill="none" strokeDasharray="2 2.5" />
          <path d="M74 64q18-10 40-8" stroke={HI} strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
          <circle cx="102" cy="54" r="3.5" fill={m("tweed")} stroke="#4E4334" strokeWidth="1" />
        </g>
      );
    case "hat-explorer":
      return (
        <g>
          <ellipse cx="100" cy="85" rx="60" ry="11" fill={m("leather")} />
          <ellipse cx="100" cy="83" rx="56" ry="8" fill="#A97A4C" />
          <path d="M70 84c0-22 13-33 30-33s30 11 30 33Z" fill={m("khaki")} />
          <path d="M100 52q-3 10 0 18" stroke="#93693E" strokeWidth="2" fill="none" opacity="0.6" />
          <rect x="70" y="72" width="60" height="8" rx="1.5" fill={m("leather")} />
          <rect x="94" y="71.5" width="8" height="9" rx="1.5" fill="none" stroke={MATS.gold[1]} strokeWidth="1.6" />
          <g className="it-sway" style={{ transformOrigin: "118px 76px" }}>
            <path d="M116 76c4-12 12-20 22-24-4 10-10 18-20 25Z" fill={m("red")} />
            <path d="M117 76q9-10 19-22" stroke="#8A372E" strokeWidth="1" fill="none" />
          </g>
          <path d="M78 66q8-10 20-12" stroke={HI} strokeWidth="3" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case "hat-captain":
      return (
        <g>
          <path d="M60 82c4-21 21-30 40-30s36 9 40 30Z" fill={m("cream")} />
          <path d="M72 62q28-10 56 0" stroke={HI} strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
          <rect x="62" y="77" width="76" height="12" rx="3" fill={m("navy")} />
          <path d="M66 89q34 14 68 0l-2 5q-32 12-64 0Z" fill={m("ink")} />
          <path d="M72 91q28 8 56 0" stroke={HI} strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M70 81q30 7 60 0" stroke={MATS.gold[1]} strokeWidth="1.8" fill="none" />
          <g transform="translate(100 69)">
            <path d="M-11 0c0-6 5-10 11-10s11 4 11 10c-3 4-7 6-11 6s-8-2-11-6Z" fill={m("gold")} />
            <path d="M0-6v9M-4-3h8M-4 1q4 4 8 0" stroke="#7A5716" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </g>
          <Sparkle x={112} y={63} r={3} />
        </g>
      );
    case "hat-flower": {
      const fl: Mat[] = ["red", "yellow", "cream", "yellow", "red"];
      return (
        <g>
          <path d="M60 84q40-18 80 0" stroke={m("green")} strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M62 82q38-15 76 0" stroke="#8FC79A" strokeWidth="1.5" fill="none" opacity="0.6" />
          {[73, 91, 109, 127].map((x, i) => (
            <path key={x} d={`M${x} ${79 - (i % 2) * 3}q5 -7 11 -3q-5 6 -11 3Z`} fill={m("green")} />
          ))}
          {[66, 83, 100, 117, 134].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 2 ? 72 : i % 2 ? 76 : 81})`}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx="0" cy="-4.6" rx="3.8" ry="5.4" fill={fl[i] === "red" ? m("red") : m(fl[i])} opacity={fl[i] === "red" ? 0.75 : 1} transform={`rotate(${r})`} />
              ))}
              <circle r="2.8" fill={m("orange")} />
              <circle cx="-0.8" cy="-0.8" r="0.9" fill={HI} opacity="0.8" />
            </g>
          ))}
        </g>
      );
    }
    case "hat-wizard":
      return (
        <g>
          <path d="M100 6c4 8 2 16 6 22l30 58H64l30-58c2-8 0-14 6-22Z" fill={m("violet")} />
          <path d="M98 14c-2 18-14 44-22 64" stroke={HI} strokeWidth="4" fill="none" opacity="0.2" strokeLinecap="round" />
          <ellipse cx="100" cy="86" rx="54" ry="10" fill={m("violet")} />
          <ellipse cx="100" cy="84" rx="48" ry="6" fill="#3A3D72" opacity="0.6" />
          <path d="M70 76q30 8 60 0l2 6q-32 9-64 0Z" fill={m("gold")} />
          <path d="M108 34a7 7 0 1 0 0 12 5.5 5.5 0 1 1 0-12Z" fill={m("gold")} />
          <Sparkle x={90} y={48} r={5} fill="#FCE7A2" />
          <Sparkle x={112} y={62} r={3.5} fill="#FCE7A2" delay={0.9} />
          <Sparkle x={84} y={66} r={2.5} fill="#FCE7A2" delay={1.6} />
        </g>
      );
    case "hat-ranger":
      return (
        <g>
          <path d="M52 96c0-34 22-52 48-52s48 18 48 52c-10-14-28-22-48-22s-38 8-48 22Z" fill={m("green")} />
          <path d="M60 86c6-10 20-16 40-16s34 6 40 16" stroke="#24402E" strokeWidth="3" fill="none" opacity="0.55" />
          <path d="M100 44v14" stroke="#24402E" strokeWidth="1.5" strokeDasharray="2.5 2" opacity="0.7" />
          <path d="M66 66c6-12 18-18 30-19" stroke={HI} strokeWidth="4" fill="none" opacity="0.22" strokeLinecap="round" />
          <g className="it-swing" style={{ transformOrigin: "62px 92px" }}>
            <path d="M62 92v14" stroke="#DCCDB2" strokeWidth="1.6" />
            <rect x="59.5" y="104" width="5" height="7" rx="2" fill={m("leather")} />
          </g>
          <g className="it-swing" style={{ transformOrigin: "138px 92px", animationDelay: "0.6s" }}>
            <path d="M138 92v14" stroke="#DCCDB2" strokeWidth="1.6" />
            <rect x="135.5" y="104" width="5" height="7" rx="2" fill={m("leather")} />
          </g>
        </g>
      );
    case "hat-crown":
      return (
        <g>
          <path d="M66 86l-5-32 19 16 20-27 20 27 19-16-5 32Z" fill={m("gold")} stroke="#A97C22" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M66 86h68v-7H66Z" fill={m("gold")} stroke="#A97C22" strokeWidth="1.2" />
          <path d="M70 60l8 16M100 47v22" stroke={HI} strokeWidth="2.5" opacity="0.4" strokeLinecap="round" />
          {[
            [61, 54],
            [100, 43],
            [139, 54],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3.6" fill={m("cream")} />
          ))}
          <ellipse cx="100" cy="73" rx="5" ry="6" fill={m("red")} />
          <circle cx="98.5" cy="71" r="1.6" fill={HI} opacity="0.85" />
          {[81, 119].map((x) => (
            <g key={x}>
              <circle cx={x} cy="77" r="3.6" fill={m("teal")} />
              <circle cx={x - 1} cy="76" r="1.1" fill={HI} opacity="0.85" />
            </g>
          ))}
          <Sparkle x={128} y={60} r={4.5} />
          <Sparkle x={72} y={68} r={3} delay={1.2} />
        </g>
      );
    case "hat-graduate":
      return (
        <g>
          <path d="M66 72h68v16q-34 8-68 0Z" fill={m("ink")} />
          <path d="M100 48l54 17-54 17-54-17Z" fill={m("ink")} />
          <path d="M100 51l46 14" stroke={HI} strokeWidth="1.6" opacity="0.25" />
          <circle cx="100" cy="65" r="3" fill={m("gold")} />
          <g className="it-swing" style={{ transformOrigin: "100px 65px" }}>
            <path d="M100 65l40 4v22" stroke={MATS.gold[1]} strokeWidth="2.2" fill="none" />
            <path d="M136 90h8l1 10h-10Z" fill={m("gold")} />
            <path d="M137 100v4M140 100v5M143 100v4" stroke={MATS.gold[2]} strokeWidth="1.2" />
          </g>
        </g>
      );
    case "hat-straw":
      return (
        <g>
          <ellipse cx="100" cy="85" rx="63" ry="13" fill={m("straw")} />
          {[54, 46, 38].map((rx) => (
            <ellipse key={rx} cx="100" cy="85" rx={rx} ry={rx / 5} fill="none" stroke="#C29A4E" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.7" />
          ))}
          <path d="M68 84c0-22 14-33 32-33s32 11 32 33Z" fill={m("straw")} />
          <g stroke="#C29A4E" strokeWidth="1" opacity="0.55">
            {[60, 66, 72].map((y) => (
              <path key={y} d={`M${70 + (72 - y) * 0.3} ${y}h${60 - (72 - y) * 0.6}`} strokeDasharray="3 2.5" />
            ))}
          </g>
          <rect x="68" y="72" width="64" height="8" fill={m("red")} />
          <path d="M126 76c6-4 12-2 12 4-6 1-10 0-12-4Zm0 0c2 6 0 12-4 14-1-6 0-10 4-14Z" fill={m("red")} />
          <g transform="translate(80 75)">
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="0" cy="-3.6" rx="2.2" ry="3.6" fill={HI} transform={`rotate(${r})`} />
            ))}
            <circle r="2" fill={m("yellow")} />
          </g>
          <path d="M78 64q8-10 20-12" stroke={HI} strokeWidth="3" fill="none" opacity="0.4" strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

function Outfit({ id }: { id: string }) {
  const m = useMat();
  const p = useContext(IdCtx);
  const shape = "M58 104c12 10 72 10 84 0l8 52c-22 18-78 18-100 0Z";
  const fold = <path d="M70 116c-3 14-4 28-2 40M130 116c3 14 4 28 2 40" stroke="#000" strokeWidth="3" fill="none" opacity="0.08" strokeLinecap="round" />;
  switch (id) {
    case "outfit-traveller":
      return (
        <g>
          <path d="M58 104c10 10 74 10 84 0l9 52c-20 18-82 18-102 0Z" fill={m("khaki")} />
          {fold}
          <path d="M54 150c22 15 70 15 94 0" stroke="#93693E" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
          <path d="M60 104c12 12 68 12 80 0l-4 10c-16 10-56 10-72 0Z" fill={m("leather")} />
          <path d="M84 108l16 14 16-14" fill="none" stroke="#5A3920" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="123" r="5.5" fill={m("gold")} stroke="#A97C22" strokeWidth="1" />
          <circle cx="98.5" cy="121.5" r="1.6" fill={HI} opacity="0.8" />
          <path d="M66 118c-2 10-2 20 0 28" stroke={HI} strokeWidth="3" fill="none" opacity="0.18" strokeLinecap="round" />
        </g>
      );
    case "outfit-raincoat":
      return (
        <g>
          <path d="M58 104c12 10 72 10 84 0l10 54c-22 20-82 20-104 0Z" fill={m("yellow")} />
          {fold}
          <path d="M66 104c10 8 22 10 34 10l-12 12Zm68 0c-10 8-22 10-34 10l12 12Z" fill={m("yellow")} stroke="#BC8A1E" strokeWidth="1.2" />
          <path d="M100 114v56" stroke="#BC8A1E" strokeWidth="2.5" />
          {[130, 146].map((y) => (
            <g key={y}>
              <circle cx="94" cy={y} r="3" fill={m("ink")} />
              <circle cx="93.2" cy={y - 0.8} r="0.9" fill={HI} opacity="0.7" />
            </g>
          ))}
          <path d="M70 146h18v4H70ZM112 146h18v4h-18Z" fill="#BC8A1E" opacity="0.7" />
          <path d="M66 118c-2 12-2 24 0 34" stroke={HI} strokeWidth="4" fill="none" opacity="0.35" strokeLinecap="round" />
        </g>
      );
    case "outfit-sailor":
      return (
        <g>
          <clipPath id={`${p}-sailor`}>
            <path d="M58 108c12 8 72 8 84 0l8 50c-22 18-78 18-100 0Z" />
          </clipPath>
          <path d="M58 108c12 8 72 8 84 0l8 50c-22 18-78 18-100 0Z" fill={m("cream")} />
          <g clipPath={`url(#${p}-sailor)`}>
            {[122, 134, 146, 158, 170].map((y) => (
              <path key={y} d={`M40 ${y}q60 6 120 0`} stroke="#263048" strokeWidth="5" fill="none" />
            ))}
            {fold}
          </g>
          <path d="M70 106l30 18 30-18-4 10-26 18-26-18Z" fill={m("navy")} />
          <path d="M74 110l26 16 26-16" stroke={HI} strokeWidth="1.3" fill="none" opacity="0.85" />
          <path d="M100 126l-6 10 6-3 6 3Z" fill={m("red")} />
          <circle cx="100" cy="126" r="3.4" fill={m("red")} />
        </g>
      );
    case "outfit-scholar":
      return (
        <g>
          <path d="M56 104c12 10 76 10 88 0l10 56c-22 20-86 20-108 0Z" fill={m("violet")} />
          {fold}
          <path d="M88 106l12 56 12-56Z" fill={m("cream")} />
          <path d="M86 106l-6 58M114 106l6 58" stroke={m("gold")} strokeWidth="4" strokeLinecap="round" />
          <path d="M96 116h8M96 124h8" stroke="#DCCDB2" strokeWidth="1.5" />
          <rect x="66" y="128" width="12" height="9" rx="1.5" fill={m("gold")} />
          <path d="M72 128v9" stroke="#A97C22" strokeWidth="1" />
          <path d="M64 116c-3 12-3 24-1 34" stroke={HI} strokeWidth="3" fill="none" opacity="0.18" strokeLinecap="round" />
        </g>
      );
    case "outfit-knight":
      return (
        <g>
          <path d="M58 106c12 10 72 10 84 0l6 50c-20 18-76 18-96 0Z" fill={m("steel")} />
          <path d="M61 120c14 8 64 8 78 0M60 136c16 8 64 8 80 0" stroke="#767C87" strokeWidth="2.5" fill="none" />
          <path d="M62 123c14 7 62 7 76 0M61 139c16 7 62 7 78 0" stroke={HI} strokeWidth="1.2" fill="none" opacity="0.8" />
          {[66, 134].map((x) =>
            [114, 130, 146].map((y) => <circle key={`${x}${y}`} cx={x + (y - 114) * (x < 100 ? -0.05 : 0.05)} cy={y} r="1.6" fill="#767C87" />),
          )}
          <path d="M86 110h28l-2 52q-12 4-24 0Z" fill={m("red")} />
          <path d="M88 112h24" stroke={MATS.gold[1]} strokeWidth="2" />
          <path d="M100 122l7 9-7 13-7-13Z" fill={m("gold")} />
          <path d="M98 126l2-3" stroke={HI} strokeWidth="1.2" opacity="0.8" />
        </g>
      );
    case "outfit-sweater":
      return (
        <g>
          <path d={shape} fill={m("red")} />
          {fold}
          <path d="M60 126l10-6 10 6 10-6 10 6 10-6 10 6 10-6 10 6 10-6" stroke="#FFF8EA" strokeWidth="3" fill="none" strokeLinejoin="round" />
          <path d="M61 132l10-6 10 6 10-6 10 6 10-6 10 6 10-6 10 6 10-6" stroke="#4E8C88" strokeWidth="2" fill="none" strokeLinejoin="round" opacity="0.9" />
          {[72, 128].map((x) => (
            <g key={x} stroke="#FFF8EA" strokeWidth="1.4" strokeLinecap="round">
              <path d={`M${x} 140v10M${x - 5} 145h10M${x - 3.5} 141.5l7 7M${x + 3.5} 141.5l-7 7`} />
            </g>
          ))}
          <path d="M100 138l4 7 7 1-5 5 1 7-7-3-7 3 1-7-5-5 7-1z" fill={m("gold")} />
          <path d="M54 154c24 16 68 16 92 0" stroke="#8A372E" strokeWidth="5" fill="none" />
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M${60 + i * 6.6} ${157 + Math.sin((i / 12) * Math.PI) * 6}v4`} stroke="#E8857A" strokeWidth="1.2" opacity="0.7" />
          ))}
        </g>
      );
    default:
      return null;
  }
}

function Accessory({ id }: { id: string }) {
  const m = useMat();
  switch (id) {
    case "acc-scarf":
    case "acc-tartan": {
      const tartan = id === "acc-tartan";
      return (
        <g>
          <g className="it-sway" style={{ transformOrigin: "118px 112px" }}>
            <path d="M120 112l7 30-12 2-5-28Z" fill={m(tartan ? "green" : "red")} />
            {tartan ? (
              <path d="M116 120l9-1M117 128l9-1M119 136l8-1" stroke="#C4574A" strokeWidth="1.5" />
            ) : (
              <path d="M117 124l8-1.5M119 132l8-1.5" stroke="#FFF8EA" strokeWidth="2.4" />
            )}
            <path d="M115 144l-1 6M118.5 143.5l0 6M122 143l1 6M125 142.5l1.5 5.5" stroke={tartan ? "#24402E" : "#8A372E"} strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <path d="M62 104c20 12 56 12 76 0l2 11c-22 12-58 12-80 0Z" fill={m(tartan ? "green" : "red")} />
          {tartan ? (
            <>
              <path d="M63 107.5c20 12 54 12 74 0M61.5 111.5c21 12 56 12 77 0" stroke="#C4574A" strokeWidth="1.6" fill="none" />
              <path d="M76 110v12M90 113v12M104 113v12M118 112v12M131 108v11" stroke="#263048" strokeWidth="3" opacity="0.55" />
              <path d="M83 112v12M111 113v12" stroke="#E8BC52" strokeWidth="1" opacity="0.8" />
            </>
          ) : (
            <path d="M80 109v12M92 111v12M108 111v12M120 109v12" stroke="#FFF8EA" strokeWidth="2.4" opacity="0.9" />
          )}
          <path d="M66 106c14 8 34 10 50 8" stroke={HI} strokeWidth="2" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    }
    case "acc-bridle":
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M62 74q38-10 76 0" stroke="#6B4524" strokeWidth="5" />
          <path d="M64 72.5q36-9 72 0" stroke="#C49A6C" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M62 74l6 40M138 74l-6 40" stroke="#6B4524" strokeWidth="4.5" />
          <path d="M63 76l5.4 36M137 76l-5.4 36" stroke="#B8875A" strokeWidth="1" opacity="0.8" />
          <path d="M70 114q30 12 60 0" stroke="#6B4524" strokeWidth="5.5" />
          <path d="M72 113q28 10 56 0" stroke="#C49A6C" strokeWidth="1" strokeDasharray="2 2" />
          {[
            [68, 114],
            [132, 114],
            [62, 74],
            [138, 74],
          ].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="4.2" fill={m("gold")} stroke="#A97C22" strokeWidth="1" />
              <circle cx={x - 1.2} cy={y - 1.2} r="1.2" fill={HI} stroke="none" opacity="0.85" />
            </g>
          ))}
        </g>
      );
    case "acc-glasses":
      return (
        <g>
          {[80, 120].map((x) => (
            <g key={x}>
              <circle cx={x} cy="112" r="13" fill={m("glass")} opacity="0.35" />
              <circle cx={x} cy="112" r="13" fill="none" stroke={m("gold")} strokeWidth="3.2" />
              <path d={`M${x - 7} ${108}l6-6`} stroke={HI} strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
            </g>
          ))}
          <path d="M93 110q7-5 14 0" stroke="#A97C22" strokeWidth="3" fill="none" />
          <Sparkle x={128} y={104} r={3.2} delay={0.4} />
        </g>
      );
    case "acc-headphones":
      return (
        <g>
          <path d="M52 112c0-34 20-50 48-50s48 16 48 50" stroke="#2A2925" strokeWidth="7" fill="none" />
          <path d="M56 104c2-26 20-38 44-38" stroke="#6A665E" strokeWidth="1.6" fill="none" />
          {[42, 142].map((x) => (
            <g key={x}>
              <rect x={x} y="102" width="16" height="30" rx="7.5" fill={m("orange")} />
              <rect x={x + (x < 100 ? 11 : 0)} y="105" width="5" height="24" rx="2.5" fill={m("ink")} />
              <path d={`M${x + 4} 108v10`} stroke={HI} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
            </g>
          ))}
          <g stroke="#E08A52" strokeWidth="2" fill="none" strokeLinecap="round">
            <path className="it-twinkle" d="M34 108q-5 9 0 18" />
            <path className="it-twinkle" style={{ animationDelay: "0.5s" }} d="M28 104q-7 13 0 26" />
            <path className="it-twinkle" style={{ animationDelay: "0.25s" }} d="M166 108q5 9 0 18" />
          </g>
        </g>
      );
    case "acc-bowtie":
      return (
        <g>
          <path d="M100 110l-19-10q-3 10 0 20Zm0 0 19-10q3 10 0 20Z" fill={m("teal")} />
          <path d="M84 104l12 6-12 6M116 104l-12 6 12 6" stroke="#2F5E5A" strokeWidth="1.2" fill="none" opacity="0.6" />
          {[
            [87, 106],
            [88, 114],
            [113, 106],
            [112, 114],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="1.4" fill="#FFF8EA" opacity="0.9" />
          ))}
          <rect x="96" y="105" width="8" height="10" rx="3" fill={m("teal")} stroke="#2F5E5A" strokeWidth="1" />
        </g>
      );
    case "acc-medal":
      return (
        <g>
          <path d="M86 102l10 24h8l10-24h-8l-6 14-6-14Z" fill={m("teal")} />
          <path d="M92 102l6 16M108 102l-6 16" stroke="#FFF8EA" strokeWidth="1.5" opacity="0.8" />
          <circle cx="100" cy="133" r="10.5" fill={m("gold")} stroke="#A97C22" strokeWidth="1.6" />
          <circle cx="100" cy="133" r="7" fill="none" stroke="#A97C22" strokeWidth="1" opacity="0.6" />
          <path d="M100 127.5l1.7 3.4 3.7.5-2.7 2.6.7 3.7-3.4-1.8-3.4 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#FFF8EA" />
          <Sparkle x={107} y={126} r={3.4} />
        </g>
      );
    default:
      return null;
  }
}

function Backpack({ id }: { id: string }) {
  const m = useMat();
  if (id === "bag-explorer")
    return (
      <g>
        <rect x="126" y="96" width="40" height="56" rx="12" fill={m("teal")} />
        <rect x="130" y="80" width="32" height="15" rx="7.5" fill={m("cream")} />
        <path d="M136 80v15M156 80v15" stroke="#5A3920" strokeWidth="2.5" />
        <path d="M134 84q2 3 0 7" stroke="#DCCDB2" strokeWidth="1.2" fill="none" />
        <rect x="131" y="120" width="30" height="20" rx="6" fill={m("teal")} stroke="#2F5E5A" strokeWidth="1.2" />
        <path d="M131 126h30" stroke="#2F5E5A" strokeWidth="1" />
        <rect x="143" y="124" width="6" height="7" rx="1.2" fill={m("gold")} />
        <path d="M130 102c-1 10-1 20 0 30" stroke={HI} strokeWidth="2.5" opacity="0.3" strokeLinecap="round" />
      </g>
    );
  if (id === "bag-scroll")
    return (
      <g>
        {[
          [132, 78, "red"],
          [144, 72, "teal"],
          [155, 82, "gold"],
        ].map(([x, y, tie]) => (
          <g key={x as number}>
            <rect x={x as number} y={y as number} width="8.5" height={104 - (y as number)} rx="3" fill={m("cream")} />
            <ellipse cx={(x as number) + 4.25} cy={y as number} rx="4.25" ry="1.8" fill="#DCCDB2" />
            <rect x={(x as number) - 0.5} y={(y as number) + 8} width="9.5" height="3" fill={m(tie as Mat)} />
          </g>
        ))}
        <rect x="126" y="96" width="40" height="56" rx="12" fill={m("leather")} />
        <path d="M126 104h40M126 140h40" stroke={MATS.gold[1]} strokeWidth="2.5" />
        <path d="M130 110v26M162 110v26" stroke="#C49A6C" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M131 102c-1 10-1 20 0 30" stroke={HI} strokeWidth="2.5" opacity="0.25" strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      <rect x="126" y="96" width="40" height="56" rx="12" fill={m("leather")} />
      <path d="M126 108c0-8 6-12 12-12h16c6 0 12 4 12 12v20q-20 6-40 0Z" fill={m("leather")} stroke="#5A3920" strokeWidth="1.2" />
      <path d="M130 106v19q16 5 32 0v-19" stroke="#C49A6C" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <rect x="142" y="122" width="8" height="10" rx="1.5" fill="none" stroke={MATS.gold[1]} strokeWidth="2" />
      <path d="M146 116v10" stroke="#5A3920" strokeWidth="3" />
      <path d="M131 104c-1 10-1 20 0 30" stroke={HI} strokeWidth="2.5" opacity="0.25" strokeLinecap="round" />
    </g>
  );
}

function Held({ id }: { id: string }) {
  const m = useMat();
  const at = "translate(150 128)";
  switch (id) {
    case "held-lantern":
      return (
        <g transform={at}>
          <circle className="it-glow" cx="8" cy="1" r="22" fill={m("glow")} />
          <path d="M8 -22a5 5 0 0 1 0 10" stroke="#2A2925" strokeWidth="2" fill="none" />
          <path d="M-1 -12h18l-2 -3H1Z" fill={m("ink")} />
          <rect x="-1" y="-12" width="18" height="26" rx="4" fill={m("ink")} />
          <rect x="2" y="-9" width="12" height="20" rx="2.5" fill="#FBE7A6" />
          <path className="it-flicker" d="M8 -5c3 4 4 7 2 10a3 3 0 0 1-5 0c-1-3 1-6 3-10Z" fill="#F2A33A" />
          <path d="M8 -1c1 2 1.5 3 .5 4.5a1.4 1.4 0 0 1-2 0c-.5-1.5.5-3 1.5-4.5Z" fill="#FFF6D6" />
          <path d="M8 -9v20M2 1h12" stroke="#2A2925" strokeWidth="1.2" opacity="0.5" />
          <path d="M-2 14h20l-2 3H0Z" fill={m("ink")} />
        </g>
      );
    case "held-daffodil":
      return (
        <g transform={at}>
          <g className="it-sway" style={{ transformOrigin: "8px 22px" }}>
            <path d="M8 22C8 10 6 0 8 -10" stroke={m("green")} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M8 14c-6-2-10-8-10-14 6 2 9 7 10 14Z" fill={m("green")} />
            <g transform="translate(8 -16)">
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <ellipse key={a} cx="0" cy="-8" rx="5" ry="8" fill={m("yellow")} transform={`rotate(${a})`} />
              ))}
              <circle r="7" fill={m("orange")} />
              <circle r="4" fill="#C8702A" />
              <path d="M-4 -4a5 5 0 0 1 4 -2" stroke={HI} strokeWidth="1.4" fill="none" opacity="0.7" />
            </g>
          </g>
        </g>
      );
    case "held-book":
      return (
        <g transform={at}>
          <rect x="0" y="-8" width="22" height="28" rx="2.5" fill={m("cream")} />
          <path d="M3 -5v22M6 -5v22" stroke="#DCCDB2" strokeWidth="1" />
          <rect x="-4" y="-10" width="22" height="30" rx="3" fill={m("red")} />
          <rect x="-1" y="-10" width="3.5" height="30" fill="#8A372E" />
          <rect x="5" y="-3" width="10" height="7" rx="1" fill="none" stroke={MATS.gold[1]} strokeWidth="1.3" />
          <path d="M13 -10l0 34 3-3 3 3V-10Z" fill={m("teal")} transform="translate(-2 0)" />
          <path d="M14 -9v26" stroke={HI} strokeWidth="1.5" opacity="0.3" />
        </g>
      );
    case "held-mug":
      return (
        <g transform={at}>
          <path className="it-steam" d="M2 -9c-3-4 3-6 0-11" stroke="#C9C2B4" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path className="it-steam" style={{ animationDelay: "1.2s" }} d="M10 -9c-3-4 3-6 0-11" stroke="#C9C2B4" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M16 1c7 0 7 11 0 11" stroke={m("cream")} strokeWidth="4" fill="none" />
          <path d="M-4 -4h20v17q0 5-5 5H1q-5 0-5-5Z" fill={m("cream")} />
          <ellipse cx="6" cy="-4" rx="10" ry="2.4" fill="#8A5A35" />
          <rect x="-4" y="4" width="20" height="4" fill={m("teal")} />
          <path d="M-1 0v12" stroke={HI} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
        </g>
      );
    case "held-umbrella":
      return (
        <g transform="translate(150 120)">
          <path d="M8 -36v52q0 6-6 6" stroke={m("leather")} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M-18 -30a26 20 0 0 1 52 0q-6-5-13 0-6-5-13 0-6-5-13 0-7-5-13 0Z" fill={m("navy")} />
          <path d="M8 -49q-8 8-8 19M8 -49q8 8 8 19" stroke="#4A5880" strokeWidth="1.2" fill="none" />
          <path d="M-12 -34q6-12 18-14" stroke={HI} strokeWidth="2.5" fill="none" opacity="0.3" strokeLinecap="round" />
          <circle cx="8" cy="-50" r="2" fill={m("gold")} />
        </g>
      );
    case "held-telescope":
      return (
        <g transform="translate(146 126) rotate(-35)">
          <rect x="-2" y="-4" width="16" height="9" rx="2" fill={m("leather")} />
          <rect x="12" y="-5.5" width="16" height="12" rx="2" fill={m("gold")} />
          <rect x="27" y="-7" width="15" height="15" rx="2.5" fill={m("gold")} />
          <path d="M12 -5.5v12M27 -7v15" stroke="#A97C22" strokeWidth="1.5" />
          <ellipse cx="42" cy="0.5" rx="2" ry="7.5" fill={m("glass")} />
          <path d="M14 -3h12M29 -5h11" stroke={HI} strokeWidth="1.5" opacity="0.6" />
          <Sparkle x={45} y={-6} r={3.5} />
        </g>
      );
    case "held-quill":
      return (
        <g transform="translate(150 132) rotate(25)">
          <path d="M0 0C4-20 14-34 26-40 20-26 14-12 2 2Z" fill={m("cream")} />
          <path d="M1 0C8-14 16-28 25-39" stroke="#B5AA97" strokeWidth="1" fill="none" />
          {[-8, -14, -20, -26].map((y, i) => (
            <path key={y} d={`M${4 + i * 3} ${y}l${5 + i} -3`} stroke="#DCCDB2" strokeWidth="0.9" />
          ))}
          <path d="M0 0l2 8" stroke="#2A2925" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="2.4" cy="11" r="1.4" fill="#263048" className="it-twinkle" />
        </g>
      );
    case "held-star":
      return (
        <g transform="translate(160 120)">
          <circle className="it-glow" r="20" fill={m("glow")} />
          <g className="it-spin-slow">
            <path d="M0-13l3.8 8 8.7 1.1-6.4 6 1.7 8.6L0 6.5l-7.8 4.2 1.7-8.6-6.4-6 8.7-1.1Z" fill={m("gold")} stroke="#A97C22" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M-2-6l2-4" stroke={HI} strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />
          </g>
          <Sparkle x={14} y={-12} r={3.5} />
          <Sparkle x={-15} y={8} r={2.6} delay={1.1} />
        </g>
      );
    case "held-mic":
      return (
        <g transform={at}>
          <rect x="5.5" y="2" width="5" height="18" rx="2.5" fill={m("ink")} />
          <rect x="4" y="2" width="8" height="4" rx="1" fill={m("gold")} />
          <rect x="1" y="-16" width="14" height="19" rx="7" fill={m("steel")} />
          <path d="M3 -11h10M2 -7h12M2 -3h12M4 -14.5v14M8 -16v18M12 -14.5v14" stroke="#767C87" strokeWidth="0.8" opacity="0.8" />
          <path d="M4 -12q0-3 3-3" stroke={HI} strokeWidth="1.5" fill="none" />
          <g stroke="#E08A52" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path className="it-twinkle" d="M19 -12q4 5 0 10" />
            <path className="it-twinkle" style={{ animationDelay: "0.4s" }} d="M23 -15q6 8 0 16" />
          </g>
        </g>
      );
    default:
      return null;
  }
}
