"use client";

import { createContext, useContext, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { CompanionStage, Slot } from "@/lib/engine/gamification";
import { DEFAULT_LOOK, paints, type Look } from "@/lib/look";

/** The look of the real horse (coat, markings, mane), provided once by the app shell. */
export const LookCtx = createContext<Look>(DEFAULT_LOOK);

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
const WHITE = "#FFFAF2";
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
  denim: ["#7E9DCB", "#4A6FA5", "#2B4672"],
  scarlet: ["#EE6A5C", "#C9352B", "#86201B"],
  tan: ["#F0D48E", "#D2A84E", "#93712A"],
  lime: ["#C9EC9A", "#8CC152", "#557F2A"],
  rust: ["#E9B07A", "#C27A3E", "#7E4A1E"],
  sea: ["#8FE0D2", "#3FB2A0", "#1F7568"],
  ice: ["#F4FBFF", "#CBE8F6", "#8FC3DD"],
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
  wind = false,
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
  /** mane, forelock and tail streaming in the wind (on a ferry deck) */
  wind?: boolean;
}) {
  const reduce = useReducedMotion();
  const p = "it" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const look = useContext(LookCtx);
  const c = paints(look, stage);
  const anim = !reduce && float;
  const bounce = mood === "cheer" ? { y: [0, -10, 0] } : anim ? { y: [0, -3, 0] } : undefined;
  const base = layers === "all";
  const hat = equipped.hat;
  const hoodOn = !!hat && HIDE_EARS.has(hat);
  const hatOnTop = !!hat && HAT_ON_TOP.has(hat);
  const wear = equipped.outfit ? LEG_WEAR[equipped.outfit] : undefined;
  const hasItems = Object.values(equipped).some(Boolean);

  return (
    <IdCtx.Provider value={p}>
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className={[className, anim ? "it-live" : "", wind ? "cb-wind" : ""].filter(Boolean).join(" ")}
        role="img"
        aria-label={label}
        animate={bounce}
        transition={{ duration: mood === "cheer" ? 0.6 : 4, repeat: mood === "cheer" ? 2 : Infinity, ease: "easeInOut" }}
      >
        {hasItems && <ItemDefs p={p} />}
        {base && <CoatDefs p={p} c={c} />}
        {base && stage === 5 && <circle cx="100" cy="112" r="94" fill={`url(#${p}-cb-halo)`} />}
        {base && <ellipse cx="100" cy="185" rx="56" ry="9" fill={`url(#${p}-cb-ground)`} />}

        {equipped.backpack && <ItemShape slot="backpack" id={equipped.backpack} />}
        {base && equipped.outfit && <OutfitBack id={equipped.outfit} />}
        {base && <Body c={c} mood={mood} stage={stage} wear={wear} socks={look.socks} />}
        {equipped.outfit && <ItemShape slot="outfit" id={equipped.outfit} legs={!base} />}
        {base && <Head c={c} face={look.face} />}
        {base && <Face mood={mood} />}
        {equipped.accessory && <ItemShape slot="accessory" id={equipped.accessory} />}
        {hat && !hatOnTop && <ItemShape slot="hat" id={hat} />}
        {base && !hoodOn && <Ears c={c} mood={mood} />}
        {base && (!hoodOn || hatOnTop) && <Forelock c={c} stage={stage} hidden={!!hat && !SHOW_FORELOCK.has(hat)} />}
        {hat && hatOnTop && <ItemShape slot="hat" id={hat} />}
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
function ItemShape({ slot, id, legs = true }: { slot: Slot; id: string; legs?: boolean }) {
  const m = useMat();
  switch (slot) {
    case "backpack":
      return (
        <g transform="translate(204 28) scale(-1 1)" filter={m("shadow")}>
          <Backpack id={id} />
        </g>
      );
    case "outfit":
      if (NATIVE_OUTFITS.has(id))
        return (
          <g>
            {legs && <OutfitBack id={id} />}
            {legs && <LegWearStatic id={id} />}
            <NativeOutfit id={id} />
          </g>
        );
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
      <svg viewBox={box} width={size} height={size} className={[className, animated && !reduce ? "it-live" : ""].filter(Boolean).join(" ")} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        <ItemDefs p={p} />
        <g ref={ref}>
          <ItemShape slot={slot} id={id} />
        </g>
      </svg>
    </IdCtx.Provider>
  );
}

/** Where each hat sits on the pony's head (items were drawn for a brim at y≈84). */
/** Hoods and helmets that cover the ears; hats that let the forelock show; hats drawn over everything (a glass helmet). */
const HIDE_EARS = new Set(["hat-ranger", "hat-dino", "hat-astro", "hat-hood", "hat-darkhelm", "hat-aviator"]);
const SHOW_FORELOCK = new Set(["hat-flower", "hat-crown", "hat-astro", "hat-tiara", "hat-heromask", "hat-antenna", "hat-shells"]);
const HAT_ON_TOP = new Set(["hat-astro", "hat-tiara", "hat-shells"]);

const HAT_AT: Record<string, string> = {
  "hat-jockey": "",
  "hat-bearskin": "",
  "hat-astro": "",
  "hat-pirate": "",
  "hat-fire": "",
  "hat-chef": "",
  "hat-dino": "",
  "hat-nightcap": "",
  "hat-deerstalker": "",
  "hat-hood": "",
  "hat-darkhelm": "",
  "hat-tiara": "",
  "hat-cowboy": "",
  "hat-heromask": "",
  "hat-bandana": "",
  "hat-antenna": "",
  "hat-shells": "",
  "hat-aviator": "",
  "hat-beanie": "translate(0 -18)",
  "hat-snow": "translate(0 -18)",
  "hat-explorer": "translate(0 -22)",
  "hat-straw": "translate(0 -22)",
  "hat-captain": "translate(0 -20)",
  "hat-flower": "translate(0 -18)",
  "hat-wizard": "translate(100 64) scale(0.75) translate(-100 -84)",
  "hat-witch": "translate(100 64) scale(0.78) translate(-100 -84)",
  "hat-santa": "translate(0 -18)",
  "hat-shamrock": "translate(0 -22)",
  "hat-crown": "translate(100 62) scale(0.62) translate(-100 -84)",
  "hat-graduate": "translate(0 -24)",
  "hat-ranger": "translate(100 100) scale(1.06 1.02) translate(-100 -96)",
  "hat-flatcap": "translate(0 -16)",
};
const ACCESSORY_AT: Record<string, string> = {
  "acc-moustache": "",
  "acc-scarf": "translate(0 30)",
  "acc-glasses": "translate(0 -12)",
  "acc-headphones": "translate(0 -14)",
  "acc-bowtie": "translate(0 38)",
  "acc-medal": "translate(0 32)",
  "acc-tartan": "translate(0 30)",
};

type Coat = ReturnType<typeof paints>;

/** Mix two #rrggbb colours (t = share of b). */
function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("")}`;
}
const LIT = "#FFF4E6";
const DEEP = "#2A1408";

/** `url(#…)` of one of the pony's own gradients (soft, rounded "plush" shading). */
function useCb() {
  const p = useContext(IdCtx);
  return (k: string) => `url(#${p}-cb-${k})`;
}

/** Gradients for the coat, mane, eyes and glow, built from the look's flat paints so every coat keeps its colour. */
function CoatDefs({ p, c }: { p: string; c: Coat }) {
  const id = (k: string) => `${p}-cb-${k}`;
  const ball = (k: string, base: string, hi = 0.22, lo = 0.28, cx = "38%", cy = "30%") => (
    <radialGradient id={id(k)} cx={cx} cy={cy} r="78%" fx={cx} fy={cy}>
      <stop offset="0" stopColor={mix(base, LIT, hi)} />
      <stop offset="0.55" stopColor={base} />
      <stop offset="1" stopColor={mix(base, DEEP, lo)} />
    </radialGradient>
  );
  return (
    <defs>
      {ball("head", c.coat)}
      {ball("body", c.coat, 0.16, 0.32, "42%", "24%")}
      {ball("muzzle", c.muzzle, 0.2, 0.3, "45%", "25%")}
      {ball("band", c.light, 0.22, 0.12, "45%", "20%")}
      {ball("ear", c.ear, 0.25, 0.25, "50%", "35%")}
      <linearGradient id={id("leg")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={mix(c.coat, DEEP, 0.3)} />
        <stop offset="0.45" stopColor={mix(c.coat, LIT, 0.1)} />
        <stop offset="1" stopColor={mix(c.coat, DEEP, 0.35)} />
      </linearGradient>
      <linearGradient id={id("legback")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={mix(c.shade, DEEP, 0.35)} />
        <stop offset="0.5" stopColor={c.shade} />
        <stop offset="1" stopColor={mix(c.shade, DEEP, 0.4)} />
      </linearGradient>
      <linearGradient id={id("hoof")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A4F48" />
        <stop offset="1" stopColor="#1E1916" />
      </linearGradient>
      <linearGradient id={id("mane")} x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor={mix(c.mane, LIT, 0.22)} />
        <stop offset="0.45" stopColor={c.mane} />
        <stop offset="1" stopColor={mix(c.mane, "#000000", 0.3)} />
      </linearGradient>
      <radialGradient id={id("eye")} cx="50%" cy="62%" r="62%">
        <stop offset="0" stopColor="#6B4633" />
        <stop offset="0.5" stopColor="#2E1E17" />
        <stop offset="1" stopColor="#120C0A" />
      </radialGradient>
      <radialGradient id={id("blush")}>
        <stop offset="0" stopColor="#F08C7C" stopOpacity="0.6" />
        <stop offset="1" stopColor="#F08C7C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("ao")}>
        <stop offset="0" stopColor={DEEP} stopOpacity="0.38" />
        <stop offset="1" stopColor={DEEP} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("ground")}>
        <stop offset="0" stopColor={INK} stopOpacity="0.22" />
        <stop offset="1" stopColor={INK} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("halo")}>
        <stop offset="0" stopColor="#FFF1C2" stopOpacity="0.85" />
        <stop offset="0.6" stopColor="#F6D27A" stopOpacity="0.35" />
        <stop offset="1" stopColor="#F6D27A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("tear")} cx="40%" cy="35%">
        <stop offset="0" stopColor="#E6F4FB" />
        <stop offset="1" stopColor="#6FAFD2" />
      </radialGradient>
    </defs>
  );
}

function Leg({ x, y, w, h, fill, sock, wear }: { x: number; y: number; w: number; h: number; fill: string; sock: string | null; wear?: LegWear }) {
  const u = useCb();
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w / 2} fill={fill} />
      {sock && <rect x={x} y={y + h - 18} width={w} height="16" rx="5" fill={sock} />}
      <rect x={x - 0.5} y={y + h - 9} width={w + 1} height="10" rx="4.5" fill={u("hoof")} />
      <path d={`M${x + 3} ${y + h - 6.5}h${w - 6}`} stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
      <path d={`M${x + w * 0.3} ${y + 6}v${h - 22}`} stroke={LIT} strokeOpacity="0.14" strokeWidth={w * 0.22} strokeLinecap="round" />
      {wear && <LegPiece wear={wear} x={x} w={w} top={y} />}
    </g>
  );
}

function Body({ c, mood, stage, wear, socks }: { c: Coat; mood: Mood; stage: CompanionStage; wear?: LegWear; socks: Look["socks"] }) {
  const u = useCb();
  const lift = mood === "cheer";
  const front = socks === "front" || socks === "four" ? WHITE : null;
  const hind = socks === "hind" || socks === "four" ? WHITE : null;
  return (
    <g>
      {/* tail */}
      <g className="it-tail">
        <path d="M134 146c18-6 32 4 34 20 1 10-4 17-11 18 3-10-1-20-11-25-5-3-9-6-12-13Z" fill={u("mane")} />
        <path d="M146 150c8 2 15 8 16 18" stroke={LIT} strokeOpacity="0.22" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M150 158c5 4 8 10 7 17" stroke={mix(c.mane, "#000000", 0.35)} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.7" />
      </g>
      {/* rear legs */}
      {[66, 118].map((x) => (
        <Leg key={x} x={x} y={150} w={16} h={32} fill={u("legback")} sock={hind} wear={wear} />
      ))}
      {/* body */}
      <ellipse cx="100" cy="150" rx="40" ry="25" fill={u("body")} />
      <ellipse cx="100" cy="161" rx="24" ry="10" fill={c.light} opacity="0.45" />
      <path d="M70 140c6-8 16-12 26-13" stroke={LIT} strokeOpacity="0.28" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* front legs */}
      <g transform={lift ? "rotate(28 91 156)" : undefined}>
        <Leg x={84} y={152} w={14} h={32} fill={u("leg")} sock={front} wear={wear} />
      </g>
      <g transform={lift ? "rotate(-28 109 156)" : undefined}>
        <Leg x={102} y={152} w={14} h={32} fill={u("leg")} sock={front} wear={wear} />
      </g>
      {/* soft shadow the big head casts on the chest */}
      <ellipse cx="100" cy="140" rx="38" ry="9" fill={u("ao")} />
      {stage >= 4 && <path d="M152 150l7-3-1 7Z" fill="#C4574A" />}
    </g>
  );
}

function Head({ c, face }: { c: Coat; face: Look["face"] }) {
  const u = useCb();
  const dark = mix(c.mane, "#000000", 0.3);
  return (
    <g>
      {/* mane falling on both sides, behind the head */}
      <g className="cb-mane">
        <path d="M126 62c24 6 34 28 30 52-2 14-8 24-16 30 3-14 1-26-6-36Z" fill={u("mane")} />
        <path d="M136 72c10 8 14 22 12 38" stroke={LIT} strokeOpacity="0.2" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M140 96c0 12-3 22-8 30" stroke={dark} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.6" />
      </g>
      <g className="cb-mane cb-mane-l">
        <path d="M74 62c-22 8-30 28-26 50 2 10 6 17 11 21-2-13 0-26 7-36Z" fill={u("mane")} />
        <path d="M64 74c-9 8-12 20-10 34" stroke={LIT} strokeOpacity="0.2" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
      <path d="M100 58c28 0 46 18 46 44 0 26-18 42-46 42s-46-16-46-42c0-26 18-44 46-44Z" fill={u("head")} />
      {/* rim light on the top-left, the plush look */}
      <path d="M64 88c4-14 16-24 30-27" stroke={LIT} strokeOpacity="0.26" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M62 120c6 12 20 20 38 21" stroke={DEEP} strokeOpacity="0.12" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* muzzle: lighter band then dark nose, as on a bay */}
      <ellipse cx="100" cy="122" rx="30" ry="19" fill={u("band")} />
      <ellipse cx="100" cy="127" rx="25" ry="14" fill={face === "bald" ? "#E8C9B8" : u("muzzle")} />
      <ellipse cx="96" cy="119" rx="10" ry="3.2" fill="#FFFFFF" opacity="0.16" />
      <path d="M88.5 121.5q2.5-3 5 0q-.5 3.5-2.5 3.8q-2-.3-2.5-3.8Z" fill="#1A110E" />
      <path d="M106.5 121.5q2.5-3 5 0q-.5 3.5-2.5 3.8q-2-.3-2.5-3.8Z" fill="#1A110E" />
      <FaceMark face={face} />
    </g>
  );
}

/** White marking on the face: star, star and stripe, blaze, or bald face. */
function FaceMark({ face }: { face: Look["face"] }) {
  if (face === "none") return null;
  const d =
    face === "star"
      ? "M100 74l4 6 6 2-5 4 1 7-6-3-6 3 1-7-5-4 6-2Z"
      : face === "star-stripe"
        ? "M95 76c3-3 9-3 11 1 1 3-1 6-3 8-1 1-2 3-2 5l-1 14c0 2-1 3-2 3s-1-1-1-3l0-13c0-2-1-4-2-6-2-2-2-6 0-9Z"
        : face === "blaze"
          ? "M92 72c5-4 12-4 16 0l-2 12c-1 6-1 12 0 18l3 10c1 4-2 7-9 7s-10-3-9-7l3-10c1-6 1-12 0-18Z"
          : "M86 70c8-6 20-6 28 0 3 10 2 22 6 34 4 12-6 22-20 22s-24-10-20-22c4-12 3-24 6-34Z";
  return (
    <g>
      <path d={d} fill={WHITE} />
      <path d={d} fill="none" stroke="#E9D9C6" strokeWidth="1" opacity="0.7" />
    </g>
  );
}

function Ears({ c, mood }: { c: Coat; mood: Mood }) {
  const u = useCb();
  const droop = mood === "sad" || mood === "sleepy";
  const ear = (
    <g transform={droop ? "rotate(-28 76 68)" : undefined}>
      <path d="M68 76C60 60 59 46 63 34c11 6 20 17 22 31Z" fill={u("head")} />
      <path d="M70 68c-4-9-5-18-3-26 6 5 10 11 12 19Z" fill={u("ear")} />
      <path d="M70 66c-2-6-3-12-2-18" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M63 34c4 2 7 4 10 7l-9 3c-1-3-1-7-1-10Z" fill={c.points} />
    </g>
  );
  return (
    <g>
      {ear}
      <g transform="translate(200 0) scale(-1 1)">
        <g className="it-ear">{ear}</g>
      </g>
    </g>
  );
}

function Forelock({ c, stage, hidden }: { c: Coat; stage: CompanionStage; hidden: boolean }) {
  const u = useCb();
  return (
    <g>
      {!hidden && (
        <g className="cb-forelock">
          <path d="M80 70c4-14 18-20 30-16 10 3 16 11 16 22-6-6-12-8-17-6 3 6 1 12-5 17 0-8-4-12-10-13-4 3-9 5-15 5 2-4 2-7 1-9Z" fill={u("mane")} />
          <path d="M90 62c6-5 14-6 21-3" stroke={LIT} strokeOpacity="0.32" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M98 64c8 0 14 4 18 10" stroke={mix(c.mane, LIT, 0.35)} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.5" />
        </g>
      )}
      {stage >= 3 && (
        <g transform="translate(134 70)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-5.5" rx="3.8" ry="5.6" fill="#F6B9AA" stroke="#E7988A" strokeWidth="0.8" transform={`rotate(${r})`} />
          ))}
          <circle r="3.2" fill="#E8BC52" />
          <circle cx="-1" cy="-1" r="1.1" fill="#FFF3C4" />
        </g>
      )}
      {stage >= 5 && (
        <g fill="#F2C66D">
          <Sparkle x={56} y={50} r={4} />
          <Sparkle x={148} y={40} r={4.5} delay={0.7} />
          <Sparkle x={100} y={26} r={3.4} delay={1.4} />
        </g>
      )}
    </g>
  );
}

function Face({ mood }: { mood: Mood }) {
  const u = useCb();
  const arc = (d: string) => <path d={d} stroke={INK} strokeWidth="4.4" fill="none" strokeLinecap="round" />;
  const eyes =
    mood === "happy" || mood === "cheer" ? (
      <>
        {arc("M71 102q9-10 18 0")}
        {arc("M111 102q9-10 18 0")}
      </>
    ) : mood === "sleepy" ? (
      <>
        {arc("M71 100q9 7 18 0")}
        {arc("M111 100q9 7 18 0")}
        <path d="M72 101l-3 3M128 101l3 3" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </>
    ) : (
      <>
        {[80, 120].map((x) => {
          const y = mood === "think" ? 96 : 100;
          return (
            <g key={x} className="companion-eye">
              <ellipse cx={x} cy={y} rx="9" ry="11" fill={u("eye")} />
              <ellipse cx={x} cy={y} rx="9" ry="11" fill="none" stroke="#0E0907" strokeWidth="1.2" />
              <circle cx={x + 3.2} cy={y - 4.4} r="3.6" fill="#fff" />
              <circle cx={x - 3.2} cy={y + 4.4} r="1.6" fill="#fff" opacity="0.8" />
            </g>
          );
        })}
        <path d="M70.5 94l-4-3.4M129.5 94l4-3.4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  const mouth =
    mood === "sad" ? (
      <path d="M93 137q7-5 14 0" stroke={MOUTH} strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : mood === "cheer" ? (
      <g>
        <path d="M90 130q10 14 20 0Z" fill="#6E2A24" stroke={MOUTH} strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="100" cy="136.5" rx="5.5" ry="3" fill="#E8857A" />
      </g>
    ) : mood === "happy" ? (
      <g>
        <path d="M92.5 131q7.5 9 15 0Z" fill="#6E2A24" stroke={MOUTH} strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="100" cy="135" rx="4" ry="2" fill="#E8857A" />
      </g>
    ) : mood === "think" ? (
      <path d="M95 135h10" stroke={MOUTH} strokeWidth="3" strokeLinecap="round" />
    ) : (
      <path d="M93 132q7 6 14 0" stroke={MOUTH} strokeWidth="3" fill="none" strokeLinecap="round" />
    );
  return (
    <g>
      {mood === "sad" && <path d="M70 88l14 4M130 88l-14 4" stroke={INK} strokeWidth="3" strokeLinecap="round" />}
      {eyes}
      <ellipse cx="65" cy="113" rx="11" ry="7" fill={u("blush")} />
      <ellipse cx="135" cy="113" rx="11" ry="7" fill={u("blush")} />
      {mouth}
      {mood === "sad" && <path d="M146 92c3 5 5 8 5 10a5 5 0 0 1-10 0c0-2 2-5 5-10Z" fill={u("tear")} />}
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
    case "hat-santa":
      return (
        <g>
          <path d="M58 84c2-26 20-42 44-42 20 0 34 10 42 24 6 10 10 22 18 30-10 2-18-4-22-12-4 8-6 4-10 0Z" fill={m("scarlet")} />
          <path d="M70 70c6-14 18-22 32-22" stroke={HI} strokeWidth="4" fill="none" opacity="0.25" strokeLinecap="round" />
          <path d="M124 54c10 6 16 18 24 30" stroke="#86201B" strokeWidth="2" fill="none" opacity="0.35" strokeLinecap="round" />
          <rect x="54" y="78" width="94" height="16" rx="8" fill={m("cream")} />
          <g fill="#E4D8C2" opacity="0.8">
            {[62, 74, 86, 98, 110, 122, 134].map((x, i) => (
              <circle key={x} cx={x} cy={86 + (i % 2) * 2} r="2.2" />
            ))}
          </g>
          <circle cx="160" cy="98" r="9" fill={m("cream")} />
          <circle cx="157" cy="95" r="2.6" fill={HI} opacity="0.8" />
        </g>
      );
    case "hat-witch":
      return (
        <g>
          <path d="M104 4c-2 10 4 14 0 24l28 58H66l26-54c4-10 4-20 12-28Z" fill={m("ink")} />
          <path d="M96 22c-4 18-14 40-20 56" stroke={HI} strokeWidth="4" fill="none" opacity="0.14" strokeLinecap="round" />
          <ellipse cx="100" cy="86" rx="56" ry="10" fill={m("ink")} />
          <ellipse cx="100" cy="84" rx="48" ry="6" fill="#000" opacity="0.35" />
          <path d="M70 74q30 8 60 0l2 8q-32 9-64 0Z" fill={m("orange")} />
          <rect x="93" y="74" width="14" height="11" rx="2" fill="none" stroke={MATS.gold[1]} strokeWidth="2.4" />
          <g transform="translate(112 44) rotate(-12)">
            <path d="M0 0c-4-4-9-4-12 0 2 0 4 1 5 3 1-2 4-3 7-3Zm0 0c4-4 9-4 12 0-2 0-4 1-5 3-1-2-4-3-7-3Z" fill={MATS.orange[1]} />
            <circle r="2.2" fill={MATS.orange[1]} />
          </g>
        </g>
      );
    case "hat-shamrock":
      return (
        <g>
          <ellipse cx="100" cy="86" rx="52" ry="10" fill={m("green")} />
          <path d="M70 86l4-38c0-6 12-10 26-10s26 4 26 10l4 38Z" fill={m("green")} />
          <ellipse cx="100" cy="48" rx="26" ry="6" fill="#4F8A62" />
          <path d="M78 80l3-30" stroke={HI} strokeWidth="4" fill="none" opacity="0.22" strokeLinecap="round" />
          <rect x="72" y="70" width="56" height="10" fill={m("ink")} />
          <rect x="94" y="69" width="12" height="12" rx="1.5" fill="none" stroke={MATS.gold[1]} strokeWidth="2.4" />
          <g transform="translate(116 62)" fill={MATS.lime[1]}>
            <circle cx="0" cy="-4" r="4" />
            <circle cx="-4" cy="1" r="4" />
            <circle cx="4" cy="1" r="4" />
            <path d="M0 2q1 6 4 9" stroke={MATS.green[2]} strokeWidth="1.6" fill="none" />
          </g>
        </g>
      );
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
    case "hat-postman":
      return (
        <g>
          <path d="M64 80c0-20 16-32 36-32s36 12 36 32Z" fill={m("navy")} />
          <rect x="64" y="72" width="72" height="10" rx="3" fill={m("scarlet")} />
          <path d="M60 84q40 -6 80 0q-6 10-40 10t-40-10Z" fill={m("ink")} />
          <rect x="91" y="56" width="18" height="13" rx="2.5" fill={m("gold")} />
          <path d="M92 57.5l8 6 8-6" stroke="#A97C22" strokeWidth="1.4" fill="none" />
          <path d="M74 60q12-10 28-10" stroke={HI} strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        </g>
      );
    case "hat-heath":
      return (
        <g>
          <ellipse cx="100" cy="84" rx="58" ry="10" fill={m("green")} />
          <path d="M68 84c0-24 14-36 32-36s32 12 32 36Z" fill={m("green")} />
          <path d="M68 76q32 8 64 0v6q-32 8-64 0Z" fill={m("leather")} />
          <g transform="translate(118 58) rotate(18)">
            <path d="M0 22V-4" stroke="#5C7A3A" strokeWidth="2" strokeLinecap="round" />
            {[-2, 3, 8, 13, 18].map((y, i) => (
              <g key={y}>
                <circle cx={-3} cy={y} r="2.6" fill={m("violet")} />
                <circle cx={3} cy={y + 2} r="2.4" fill={i % 2 ? "#B79AD6" : "#9C7CC8"} />
              </g>
            ))}
          </g>
          <path d="M76 66q10-14 26-16" stroke={HI} strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        </g>
      );
    case "hat-aviator":
      return (
        <g>
          <path d="M51 112V94c0-28 20-46 49-46s49 18 49 46v18c0 5-3 8-7 8s-7-3-7-8V92c-6-9-20-14-35-14s-29 5-35 14v20c0 5-3 8-7 8s-7-3-7-8Z" fill={m("leather")} />
          {[58, 142].map((x) => (
            <g key={x}>
              <path d={`M${x} 104v14`} stroke="#5A3920" strokeWidth="3.2" strokeLinecap="round" />
              <rect x={x - 3} y="108" width="6" height="5" rx="1" fill="none" stroke={MATS.gold[1]} strokeWidth="1.4" />
            </g>
          ))}
          <path d="M65 92c6-9 20-14 35-14s29 5 35 14" stroke={m("cream")} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M100 49v27" stroke="#5A3920" strokeWidth="1.5" strokeDasharray="3 2.5" opacity="0.6" />
          <path d="M57 70q43-12 86 0" stroke={m("ink")} strokeWidth="5" fill="none" strokeLinecap="round" />
          {[84, 116].map((x) => (
            <g key={x}>
              <circle cx={x} cy="64" r="10" fill={m("gold")} />
              <circle cx={x} cy="64" r="7.2" fill={m("glass")} />
              <path d={`M${x - 3.5} 60.5q2.5-2.5 6-2`} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.9" />
            </g>
          ))}
          <path d="M66 62q10-10 22-12" stroke={HI} strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        </g>
      );
    default:
      return <NativeHat id={id} />;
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
    case "acc-moustache":
      return (
        <g>
          <path d="M100 127c-6-5-16-6-22-1-4 3-6 0-9-3 1 6 5 10 11 10 8 0 13-3 20-6 7 3 12 6 20 6 6 0 10-4 11-10-3 3-5 6-9 3-6-5-16-4-22 1Z" fill={m("leather")} />
          <path d="M84 127q8-3 14 0M102 127q8-3 14 0" stroke={HI} strokeWidth="1.4" fill="none" opacity="0.35" strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

function Backpack({ id }: { id: string }) {
  const m = useMat();
  if (id === "bag-mail")
    return (
      <g>
        <path d="M134 84q12-14 24 0" stroke={m("leather")} strokeWidth="4" fill="none" />
        <rect x="126" y="102" width="42" height="40" rx="8" fill={m("leather")} />
        <rect x="132" y="94" width="14" height="14" rx="1.5" fill={m("cream")} transform="rotate(-10 139 101)" />
        <rect x="146" y="92" width="14" height="14" rx="1.5" fill="#FBF4E4" transform="rotate(8 153 99)" />
        <path d="M126 104h42v14q-21 8-42 0Z" fill={m("leather")} stroke="#5A3920" strokeWidth="1" />
        <rect x="143" y="112" width="8" height="8" rx="1.5" fill={m("gold")} />
        <path d="M130 136h34" stroke="#5A3920" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      </g>
    );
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
    case "held-saber":
    case "held-redsaber": {
      const blue = id === "held-saber";
      const [hi, mid, lo] = blue ? ["#E6F6FF", "#8FD0F5", "#3F8FC4"] : ["#FFE6E2", "#F59A8F", "#C4473C"];
      return (
        <g transform="translate(150 146) rotate(18)">
          {/* faceted crystal blade */}
          <path d="M6 -60l5.5 10v40H.5v-40Z" fill={mid} className="it-glow" opacity="0.35" transform="scale(1.25) translate(-1.2 2)" />
          <path d="M6 -60l5.5 10v40H.5v-40Z" fill={mid} stroke={lo} strokeWidth="1" strokeLinejoin="round" />
          <path d="M6 -60v50H.5v-40Z" fill={hi} opacity="0.85" />
          <path d="M3 -46v30" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
          {/* golden horseshoe crossguard */}
          <path d="M-5 -12q11 9 22 0l1 3q-12 10-24 0Z" fill={m("gold")} stroke="#A97C22" strokeWidth="0.8" />
          <circle cx="-4" cy="-10.5" r="1.4" fill="#A97C22" />
          <circle cx="16" cy="-10.5" r="1.4" fill="#A97C22" />
          {/* leather grip and gem pommel */}
          <rect x="3" y="-7" width="6" height="15" rx="2" fill={m("leather")} />
          <path d="M3 -4l6 3M3 1l6 3" stroke="#5A3920" strokeWidth="1" />
          <circle cx="6" cy="11" r="3.6" fill={m("gold")} stroke="#A97C22" strokeWidth="0.8" />
          <circle cx="6" cy="11" r="1.8" fill={mid} />
          <Sparkle x={14} y={-52} r={3.2} />
          <Sparkle x={-4} y={-38} r={2.2} delay={0.9} />
        </g>
      );
    }
    case "held-wand":
      return (
        <g transform="translate(152 142) rotate(26)">
          <path d="M4 16L4 -32" stroke="#6B4426" strokeWidth="5" strokeLinecap="round" />
          <path d="M3 -28V12" stroke={HI} strokeWidth="1.4" opacity="0.35" strokeLinecap="round" />
          <path d="M4 16L4 2" stroke="#3A2414" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="4" cy="4" r="3" fill="#3A2414" />
          <Sparkle x={4} y={-36} r={4.5} />
          <Sparkle x={-6} y={-28} r={2.6} delay={0.6} />
          <Sparkle x={13} y={-44} r={2.2} delay={1.3} />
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
    case "held-letter":
      return (
        <g transform={`${at} rotate(-12)`}>
          <rect x="-12" y="-10" width="30" height="21" rx="2" fill={m("cream")} />
          <path d="M-12 -9l15 11 15-11" stroke="#DCCDB2" strokeWidth="1.6" fill="none" />
          <circle cx="3" cy="3" r="5" fill={m("scarlet")} />
          <path d="M0 5a3 3 0 1 1 6 0" stroke="#FFD9CF" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "held-compass":
      return (
        <g transform={at}>
          <path d="M8 -18a5 5 0 0 1 0 8" stroke={m("gold")} strokeWidth="2.6" fill="none" />
          <circle cx="8" cy="2" r="13" fill={m("gold")} />
          <circle cx="8" cy="2" r="10" fill="#FBF4E4" />
          <path d="M8 -6l3 8-3 8-3-8Z" fill="#C9352B" />
          <path d="M8 2l3 0-3 8-3-8Z" fill="#283250" />
          <circle cx="8" cy="2" r="1.4" fill={m("gold")} />
          <path d="M1 -4q3-3 7-3" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.8" strokeLinecap="round" />
        </g>
      );
    case "held-syrup":
      return (
        <g transform={at}>
          <rect x="3" y="-22" width="10" height="7" rx="1.5" fill="#A97C4C" />
          <path d="M4 -16h8v5c6 3 9 8 9 14v8q0 6-6 6H1q-6 0-6-6v-8c0-6 3-11 9-14Z" fill={m("orange")} />
          <rect x="-2" y="0" width="20" height="10" rx="2" fill={m("cream")} />
          <path d="M5 3l6 2-6 4Z" fill="#E08A52" />
          <path d="M11 4l3-2M11 5l3 1" stroke="#3F6B4E" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M0 -6q-2 4-2 10" stroke="#fff" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
        </g>
      );
    case "held-kite":
      return (
        <g transform={at}>
          <path d="M6 10q10-14 18-36" stroke="#7A6A55" strokeWidth="1" fill="none" />
          <g transform="translate(24 -42) rotate(14)">
            <path d="M0 -16l12 16-12 18-12-18Z" fill={m("teal")} />
            <path d="M0 -16l12 16H0Z" fill={m("yellow")} />
            <path d="M0 2l-12 0 12 16Z" fill={m("scarlet")} />
            <path d="M0 -16V18M-12 0h24" stroke="#5A3920" strokeWidth="1" />
            <path className="it-sway" d="M0 18q-6 6 0 10t0 10" stroke="#7A6A55" strokeWidth="1" fill="none" />
            {[22, 29, 36].map((y, i) => (
              <path key={y} d={`M-3 ${y}l3 -2 3 2-3 2Z`} fill={i % 2 ? "#C9352B" : "#EDBE44"} />
            ))}
          </g>
          <rect x="0" y="4" width="10" height="9" rx="3" fill={m("leather")} />
        </g>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Full costumes (drawn in the pony's own coordinates)                 */
/* ------------------------------------------------------------------ */

/** Chest-and-belly shape every costume starts from: under the chin, over the body, down to the top of the legs. */
const TORSO = "M59 154c0-19 17-31 41-31s41 12 41 31c0 10-17 17-41 17s-41-7-41-17Z";

type LegWear = { fill: Mat; to: number; boots?: Mat; bootsFrom?: number; stripe?: string; cuff?: string; claws?: boolean; dots?: string };
/** Trousers, breeches, boots: drawn on each leg inside the leg's own group, so they follow a jump. */
export const LEG_WEAR: Record<string, LegWear> = {
  "outfit-jockey": { fill: "cream", to: 166, boots: "ink", bootsFrom: 163 },
  "outfit-riding": { fill: "cream", to: 166, boots: "ink", bootsFrom: 163 },
  "outfit-overalls": { fill: "denim", to: 173, cuff: "#9DB7DD" },
  "outfit-wetsuit": { fill: "ink", to: 176, stripe: "#4E8C88" },
  "outfit-guard": { fill: "navy", to: 175, stripe: "#C2302A" },
  "outfit-kilt": { fill: "cream", to: 172, cuff: "#C2302A" },
  "outfit-jazz": { fill: "ink", to: 175, stripe: "#7D81C6" },
  "outfit-hawaii": { fill: "khaki", to: 162 },
  "outfit-astronaut": { fill: "steel", to: 169, boots: "ink", bootsFrom: 167 },
  "outfit-pirate": { fill: "navy", to: 164, boots: "leather", bootsFrom: 161 },
  "outfit-firefighter": { fill: "tan", to: 172, stripe: "#F4F6F9", boots: "ink", bootsFrom: 171 },
  "outfit-chef": { fill: "ink", to: 175, dots: "#B9BFC9" },
  "outfit-dino": { fill: "green", to: 178, claws: true },
  "outfit-pyjama": { fill: "navy", to: 176, dots: "#FBEBB6" },
  "outfit-rugby": { fill: "cream", to: 160 },
  "outfit-spaceknight": { fill: "khaki", to: 172, boots: "leather", bootsFrom: 170 },
  "outfit-darkknight": { fill: "navy", to: 176, boots: "steel", bootsFrom: 168 },
  "outfit-icequeen": { fill: "ice", to: 182 },
  "outfit-spaceranger": { fill: "denim", to: 172, boots: "steel", bootsFrom: 169 },
  "outfit-sheriff": { fill: "denim", to: 168, boots: "leather", bootsFrom: 166 },
  "outfit-hero": { fill: "denim", to: 170, boots: "scarlet", bootsFrom: 166 },
  "outfit-corsair": { fill: "khaki", to: 166, boots: "leather", bootsFrom: 164 },
  "outfit-wizard": { fill: "ink", to: 176 },
  "outfit-robot": { fill: "steel", to: 172, boots: "ink", bootsFrom: 172, stripe: "#767C87" },
  "outfit-mermaid": { fill: "sea", to: 182 },
};
/** Costumes drawn at the pony's scale (the six first outfits use the older, scaled bib). */
export const NATIVE_OUTFITS = new Set([...Object.keys(LEG_WEAR), "outfit-detective", "outfit-pumpkin", "outfit-aran", "outfit-postman", "outfit-heathvest", "outfit-aviator"]);

const LEGS: { x: number; w: number; top: number; front?: "l" | "r" }[] = [
  { x: 66, w: 16, top: 150 },
  { x: 118, w: 16, top: 150 },
  { x: 84, w: 14, top: 152, front: "l" },
  { x: 102, w: 14, top: 152, front: "r" },
];

/** What a costume puts on one leg (x, width and top of that leg). */
function LegPiece({ wear, x, w, top }: { wear: LegWear; x: number; w: number; top: number }) {
  const m = useMat();
  return (
    <g>
      <rect x={x - 0.6} y={top} width={w + 1.2} height={wear.to - top} rx="5" fill={m(wear.fill)} />
      {wear.stripe && <rect x={x + w / 2 - 1.2} y={top + 4} width="2.4" height={wear.to - top - 6} rx="1.2" fill={wear.stripe} opacity="0.9" />}
      {wear.dots &&
        [0, 1, 2].map((i) => <circle key={i} cx={x + (i % 2 ? w * 0.68 : w * 0.32)} cy={top + 6 + i * 6} r="1.3" fill={wear.dots} opacity="0.85" />)}
      {wear.cuff && <rect x={x - 0.6} y={wear.to - 4} width={w + 1.2} height="4" rx="2" fill={wear.cuff} />}
      {wear.boots && <rect x={x - 1} y={wear.bootsFrom ?? wear.to - 6} width={w + 2} height={180 - (wear.bootsFrom ?? wear.to - 6)} rx="4" fill={m(wear.boots)} />}
      {wear.boots && <path d={`M${x + 2} ${(wear.bootsFrom ?? wear.to - 6) + 3}v8`} stroke={HI} strokeWidth="1.6" opacity="0.35" strokeLinecap="round" />}
      {wear.claws && (
        <g fill="#FFF8EA">
          {[0.2, 0.5, 0.8].map((k) => (
            <path key={k} d={`M${x + w * k - 2} ${wear.to - 1}l2 4 2-4Z`} />
          ))}
        </g>
      )}
      <path d={`M${x + 2.5} ${top + 4}v${Math.max(4, (wear.bootsFrom ?? wear.to) - top - 9)}`} stroke={HI} strokeWidth="2" opacity="0.18" strokeLinecap="round" />
    </g>
  );
}

/** Leg wear in the standing pose, for item cards and sheets where the pony itself isn't drawn. */
function LegWearStatic({ id }: { id: string }) {
  const wear = LEG_WEAR[id];
  if (!wear) return null;
  return (
    <g>
      {LEGS.map((l) => (
        <LegPiece key={l.x} wear={wear} x={l.x} w={l.w} top={l.top} />
      ))}
    </g>
  );
}

/** Base garment with shading, a soft fold and a highlight; patterns go in `children` (clipped to the garment). */
function Garment({ fill, children, shape = TORSO }: { fill: Mat; children?: React.ReactNode; shape?: string }) {
  const m = useMat();
  const p = useContext(IdCtx);
  const clip = `${p}-clip-${fill}-${shape.length}`;
  return (
    <g>
      <clipPath id={clip}>
        <path d={shape} />
      </clipPath>
      <path d={shape} fill={m(fill)} />
      <g clipPath={`url(#${clip})`}>
        {children}
        <ellipse cx="100" cy="176" rx="46" ry="12" fill="#000" opacity="0.13" />
        <path d="M68 140c-5 8-7 16-6 24M132 140c5 8 7 16 6 24" stroke="#000" strokeWidth="3" fill="none" opacity="0.08" strokeLinecap="round" />
      </g>
      <path d="M70 138c-4 6-6 12-6 18" stroke={HI} strokeWidth="3.5" fill="none" opacity="0.22" strokeLinecap="round" />
    </g>
  );
}

function Buttons({ x, ys, fill = "gold", r = 2.4 }: { x: number; ys: number[]; fill?: Mat; r?: number }) {
  const m = useMat();
  return (
    <g>
      {ys.map((y) => (
        <g key={y}>
          <circle cx={x} cy={y} r={r} fill={m(fill)} stroke="#000" strokeOpacity="0.2" strokeWidth="0.6" />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill={HI} opacity="0.75" />
        </g>
      ))}
    </g>
  );
}

/** Capes, wings and cloaks, drawn behind the pony. */
const OUTFIT_BACK = new Set(["outfit-spaceknight", "outfit-darkknight", "outfit-icequeen", "outfit-spaceranger", "outfit-hero"]);
function OutfitBack({ id }: { id: string }) {
  const m = useMat();
  if (!OUTFIT_BACK.has(id)) return null;
  const cape = "M68 124C50 138 42 162 42 184h116c0-22-8-46-26-60Z";
  switch (id) {
    case "outfit-spaceknight":
      return <path d={cape} fill={m("leather")} />;
    case "outfit-darkknight":
      return (
        <g className="it-sway" style={{ transformOrigin: "100px 124px" }}>
          <path d={cape} fill={m("violet")} />
          <path d="M58 150c-4 10-6 22-6 32M142 150c4 10 6 22 6 32" stroke="#2B2E5E" strokeWidth="2" fill="none" />
          {[
            [50, 172],
            [148, 166],
            [58, 154],
            [140, 182],
          ].map(([x, y], i) => (
            <Sparkle key={i} x={x} y={y} r={2.6} fill="#E9ECFF" delay={i * 0.6} />
          ))}
        </g>
      );
    case "outfit-icequeen":
      return (
        <g className="it-sway" style={{ transformOrigin: "100px 124px" }}>
          <path d="M68 124C46 140 36 166 34 190h132c-2-24-12-50-34-66Z" fill={m("ice")} opacity="0.75" />
          {[
            [46, 176],
            [154, 170],
            [56, 150],
            [146, 186],
          ].map(([x, y]) => (
            <path key={`${x}${y}`} d="M0 -4v8M-3.5 -2l7 4M-3.5 2l7 -4" transform={`translate(${x} ${y})`} stroke="#8FC3DD" strokeWidth="1.3" strokeLinecap="round" />
          ))}
        </g>
      );
    case "outfit-spaceranger":
      return (
        <g>
          {/* small twin thrusters on the back, with a flickering flame */}
          {[44, 142].map((x) => (
            <g key={x}>
              <rect x={x} y="124" width="14" height="28" rx="6" fill={m("steel")} stroke="#767C87" strokeWidth="1" />
              <rect x={x + 1} y="131" width="12" height="3" rx="1.5" fill="#E08A52" />
              <rect x={x + 2} y="149" width="10" height="6" rx="2" fill={m("ink")} />
              <path className="it-twinkle" d={`M${x + 3} 156q4 12 4 14q0-2 4-14Z`} fill="#F5B07E" />
            </g>
          ))}
        </g>
      );
    case "outfit-hero":
      return (
        <g className="it-sway" style={{ transformOrigin: "100px 124px" }}>
          <path d={cape} fill={m("scarlet")} />
          <path d="M60 140c-6 12-10 28-10 42M140 140c6 12 10 28 10 42" stroke="#86201B" strokeWidth="2" fill="none" opacity="0.5" />
        </g>
      );
    default:
      return null;
  }
}

function NativeOutfit({ id }: { id: string }) {
  const m = useMat();
  switch (id) {
    case "outfit-jockey":
      return (
        <Garment fill="orange">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const x = 58 + col * 16 + (row % 2) * 8;
              const y = 128 + row * 13;
              return <path key={`${row}-${col}`} d={`M${x} ${y - 6.5}l8 6.5-8 6.5-8-6.5Z`} fill={m("green")} />;
            }),
          )}
          <path d="M60 148c26 6 54 6 80 0" stroke={MATS.cream[1]} strokeWidth="2" fill="none" opacity="0.6" />
        </Garment>
      );
    case "outfit-riding":
      return (
        <g>
          <Garment fill="navy">
            <path d="M100 140l-14 31M100 140l14 31" stroke="#141A2C" strokeWidth="3" />
            <path d="M74 160h12M114 160h12" stroke="#4A5880" strokeWidth="2" strokeLinecap="round" />
          </Garment>
          <path d="M92 140q8 8 16 0l-2 12q-6 4-12 0Z" fill={m("cream")} />
          <circle cx="100" cy="147" r="1.8" fill={m("gold")} />
          <Buttons x={100} ys={[158, 165]} />
        </g>
      );
    case "outfit-overalls":
      return (
        <g>
          <Garment fill="red">
            {[64, 74, 84, 94, 104, 114, 124, 134].map((x) => (
              <path key={x} d={`M${x} 120v52`} stroke="#8A372E" strokeWidth="2" opacity="0.45" />
            ))}
            {[130, 140, 150].map((y) => (
              <path key={y} d={`M56 ${y}h90`} stroke="#8A372E" strokeWidth="2" opacity="0.45" />
            ))}
            <path d="M56 154h90v20H56Z" fill={m("denim")} />
            <path d="M82 145h36v12H82Z" fill={m("denim")} />
            <path d="M84 147h32v8H84Z" fill="none" stroke="#E8BC52" strokeWidth="0.9" strokeDasharray="2 1.6" opacity="0.8" />
            <path d="M58 158q42 6 84 0" stroke="#E8BC52" strokeWidth="0.9" strokeDasharray="2 1.6" fill="none" opacity="0.8" />
          </Garment>
          <path d="M83 146L68 133M117 146l15-13" stroke={m("denim")} strokeWidth="5" strokeLinecap="round" />
          <Buttons x={84} ys={[147]} r={2.6} />
          <Buttons x={116} ys={[147]} r={2.6} />
          <rect x="93" y="160" width="14" height="9" rx="2" fill="#284470" opacity="0.5" />
        </g>
      );
    case "outfit-aran":
      return (
        <Garment fill="cream">
          {[70, 130].map((x) => (
            <g key={x} stroke="#D2C2A4" strokeWidth="2.4" fill="none" strokeLinecap="round">
              {[124, 134, 144, 154, 164].map((y) => (
                <path key={y} d={`M${x - 4} ${y}q4 5 8 0M${x - 4} ${y + 5}q4 -5 8 0`} />
              ))}
            </g>
          ))}
          <g stroke="#D2C2A4" strokeWidth="2.2" fill="none">
            {[132, 150].map((y) => (
              <path key={y} d={`M100 ${y - 9}l9 9-9 9-9-9Z`} />
            ))}
          </g>
          {[84, 116].map((x) =>
            [126, 136, 146, 156].map((y) => <circle key={`${x}${y}`} cx={x + ((y / 10) % 2 ? 2 : -2)} cy={y} r="1.1" fill="#C8B796" />),
          )}
          <path d="M56 164q44 12 88 0v12H56Z" fill="#E7DCC6" />
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${60 + i * 5.6} ${166 + Math.sin((i / 14) * Math.PI) * 4}v6`} stroke="#C8B796" strokeWidth="1.2" />
          ))}
        </Garment>
      );
    case "outfit-rugby":
      return (
        <g>
          <Garment fill="scarlet">
            <path d="M56 150q44 10 88 0v5q-44 10-88 0Z" fill="#FFF8EA" />
            <path d="M58 156q42 9 84 0" stroke="#24402E" strokeWidth="2.4" fill="none" />
          </Garment>
          <path d="M90 141l10 9 10-9-3-2-7 6-7-6Z" fill={m("cream")} />
          <text x="100" y="167" textAnchor="middle" fontFamily="var(--font-display), Georgia, serif" fontWeight="700" fontSize="11" fill="#FFF8EA">
            10
          </text>
        </g>
      );
    case "outfit-wetsuit":
      return (
        <g>
          <Garment fill="ink">
            <path d="M58 132c10 10 12 26 8 42h-10V132ZM142 132c-10 10-12 26-8 42h10V132Z" fill={m("teal")} />
            <path d="M100 140v32" stroke="#57534B" strokeWidth="1.5" />
            <path d="M74 150q26 6 52 0" stroke="#4E8C88" strokeWidth="1.6" fill="none" opacity="0.8" />
          </Garment>
          <rect x="98.2" y="140" width="3.6" height="7" rx="1.4" fill={m("steel")} />
        </g>
      );
    case "outfit-guard":
      return (
        <g>
          <Garment fill="scarlet">
            <path d="M56 158h90v8H56Z" fill={m("cream")} />
            <path d="M60 136q40 8 80 0" stroke="#E8BC52" strokeWidth="1.6" fill="none" />
          </Garment>
          <Buttons x={100} ys={[146, 153]} />
          <rect x="95" y="158.5" width="10" height="7" rx="1.5" fill={m("gold")} stroke="#A97C22" strokeWidth="0.8" />
        </g>
      );
    case "outfit-kilt": {
      const kilt = "M58 156c14 6 70 6 84 0l4 16c-26 9-66 9-92 0Z";
      return (
        <g>
          <Garment fill="cream">
            <path d="M100 140v14" stroke="#DCCDB2" strokeWidth="1.2" />
          </Garment>
          <Buttons x={100} ys={[146, 152]} fill="cream" r={1.8} />
          <Garment fill="scarlet" shape={kilt}>
            {[60, 72, 84, 96, 108, 120, 132, 144].map((x) => (
              <path key={x} d={`M${x} 150v30`} stroke="#24402E" strokeWidth="3" opacity="0.6" />
            ))}
            {[160, 167].map((y) => (
              <path key={y} d={`M50 ${y}h100`} stroke="#24402E" strokeWidth="3" opacity="0.6" />
            ))}
            {[66, 90, 114, 138].map((x) => (
              <path key={x} d={`M${x} 150v30`} stroke="#FBE07E" strokeWidth="0.9" opacity="0.8" />
            ))}
          </Garment>
          <path d="M100 156v14" stroke="#000" opacity="0" />
          <g>
            <path d="M92 160h16l-1 10q-7 4-14 0Z" fill={m("leather")} />
            <circle cx="100" cy="162" r="2" fill={m("gold")} />
            {[95, 100, 105].map((x) => (
              <path key={x} d={`M${x} 168v6`} stroke="#FFF8EA" strokeWidth="2.2" strokeLinecap="round" />
            ))}
          </g>
          <rect x="127" y="160" width="3" height="9" rx="1" fill={m("gold")} transform="rotate(-12 128 164)" />
        </g>
      );
    }
    case "outfit-jazz":
      return (
        <g>
          <Garment fill="violet">
            {Array.from({ length: 48 }, (_, i) => (
              <circle key={i} cx={58 + (i % 12) * 7.6 + ((Math.floor(i / 12) % 2) * 3.8)} cy={128 + Math.floor(i / 12) * 11} r="1.5" fill="#C6C8F2" opacity="0.55" />
            ))}
          </Garment>
          <path d="M100 141l-10 31h-7l12-34ZM100 141l10 31h7l-12-34Z" fill={m("ink")} />
          <path d="M96 140l4 4 4-4v32h-8Z" fill={m("cream")} />
          <Sparkle x={74} y={150} r={3.4} />
          <Sparkle x={128} y={158} r={2.8} delay={0.8} />
          <Sparkle x={118} y={136} r={2.4} delay={1.5} />
        </g>
      );
    case "outfit-hawaii":
      return (
        <g>
          <Garment fill="teal">
            {[
              [70, 140],
              [120, 132],
              [88, 162],
              [132, 158],
              [62, 164],
              [108, 150],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}>
                <path d="M-8 2q4-8 10-6-2 6-10 6Z" fill="#3F6B4E" />
                {[0, 72, 144, 216, 288].map((r) => (
                  <ellipse key={r} cx="0" cy="-3.4" rx="2.6" ry="3.6" fill={i % 2 ? "#F4B6A6" : "#FBE07E"} transform={`rotate(${r})`} />
                ))}
                <circle r="1.4" fill="#C4574A" />
              </g>
            ))}
          </Garment>
          <path d="M88 140l12 12 12-12-4-2-8 8-8-8Z" fill={m("cream")} />
          <Buttons x={100} ys={[158, 166]} fill="cream" r={1.7} />
        </g>
      );
    case "outfit-astronaut":
      return (
        <g>
          <Garment fill="steel">
            <path d="M58 150q42 8 84 0" stroke="#767C87" strokeWidth="1.5" fill="none" />
          </Garment>
          <rect x="88" y="148" width="24" height="15" rx="3" fill={m("ink")} />
          {[
            [93, 153, "#E8857A"],
            [100, 153, "#79BDB6"],
            [107, 153, "#FBE07E"],
          ].map(([x, y, f]) => (
            <circle key={x as number} cx={x as number} cy={y as number} r="2" fill={f as string} className="it-twinkle" style={{ animationDelay: `${(x as number) / 40}s` }} />
          ))}
          <rect x="91" y="158" width="18" height="2" rx="1" fill="#57534B" />
          <circle cx="72" cy="150" r="5" fill={m("navy")} />
          <path d="M72 146.5l1 2.2 2.4.3-1.8 1.6.5 2.3-2.1-1.2-2.1 1.2.5-2.3-1.8-1.6 2.4-.3Z" fill="#FFF8EA" />
          <path d="M118 165q10 6 18-2" stroke="#767C87" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "outfit-pirate":
      return (
        <g>
          <Garment fill="cream">
            {[128, 136, 144].map((y) => (
              <path key={y} d={`M84 ${y}q16 3 32 0`} stroke="#DCCDB2" strokeWidth="1.2" fill="none" />
            ))}
            <path d="M58 128c12 2 22 8 26 18l-6 28H56ZM142 128c-12 2-22 8-26 18l6 28h22Z" fill={m("leather")} />
            <path d="M56 156q44 9 88 0v7q-44 9-88 0Z" fill={m("red")} />
          </Garment>
          <path d="M120 160l6 12-5 1-4-11ZM124 159l9 9-4 3-7-10Z" fill={m("red")} />
          <Buttons x={80} ys={[150]} r={1.8} />
          <Buttons x={120} ys={[150]} r={1.8} />
        </g>
      );
    case "outfit-firefighter":
      return (
        <g>
          <Garment fill="tan">
            {[156, 165].map((y) => (
              <g key={y}>
                <path d={`M54 ${y}q46 8 92 0v5q-46 8-92 0Z`} fill="#FBE07E" />
                <path d={`M54 ${y + 1.6}q46 8 92 0`} stroke="#F4F6F9" strokeWidth="1.6" fill="none" />
              </g>
            ))}
            <path d="M100 140v34" stroke="#93712A" strokeWidth="1.5" />
          </Garment>
          {[146, 152].map((y) => (
            <rect key={y} x="97" y={y} width="6" height="3" rx="1" fill={m("ink")} />
          ))}
        </g>
      );
    case "outfit-chef":
      return (
        <g>
          <Garment fill="cream">
            <path d="M100 140c-6 10-8 22-6 34" stroke="#DCCDB2" strokeWidth="1.4" fill="none" />
          </Garment>
          <path d="M92 140l8 6 8-6-3 8h-10Z" fill={m("red")} />
          {[90, 110].map((x) => (
            <g key={x}>
              {[152, 160, 168].map((y) => (
                <circle key={y} cx={x} cy={y} r="2" fill="#FFFFFF" stroke="#B9BFC9" strokeWidth="1" />
              ))}
            </g>
          ))}
          <path d="M70 156h8v8h-8Z" fill="none" stroke="#DCCDB2" strokeWidth="1.2" />
        </g>
      );
    case "outfit-dino":
      return (
        <g>
          <g className="it-sway" style={{ transformOrigin: "136px 160px" }}>
            <path d="M132 150c16 2 30 10 38 26-12-2-24-6-36-14Z" fill={m("green")} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${144 + i * 8} ${153 + i * 5}l3-7 4 7Z`} fill={m("orange")} />
            ))}
          </g>
          <Garment fill="green">
            <ellipse cx="100" cy="160" rx="24" ry="16" fill="#C7E3B4" />
            {[150, 157, 164].map((y) => (
              <path key={y} d={`M80 ${y}q20 4 40 0`} stroke="#8FBF7C" strokeWidth="1.4" fill="none" />
            ))}
          </Garment>
          {[
            [58, 140, -50],
            [142, 140, 50],
            [60, 152, -70],
            [140, 152, 70],
          ].map(([x, y, r]) => (
            <path key={`${x}${y}`} d="M-4 0l4-8 4 8Z" fill={m("orange")} transform={`translate(${x} ${y}) rotate(${r})`} />
          ))}
        </g>
      );
    case "outfit-pyjama":
      return (
        <g>
          <Garment fill="navy">
            {[
              [70, 136, 2.6],
              [126, 132, 2.2],
              [84, 160, 2],
              [134, 160, 2.6],
              [64, 156, 1.8],
              [116, 150, 1.6],
            ].map(([x, y, r], i) => (
              <path key={i} d={`M${x} ${y - r * 1.6}l${r * 0.5} ${r * 1.1} ${r * 1.1} ${r * 0.5}-${r * 1.1} ${r * 0.5}-${r * 0.5} ${r * 1.1}-${r * 0.5}-${r * 1.1}-${r * 1.1}-${r * 0.5} ${r * 1.1}-${r * 0.5}Z`} fill="#FBEBB6" />
            ))}
            <path d="M58 166q42 9 84 0" stroke="#79BDB6" strokeWidth="2.2" fill="none" />
          </Garment>
          <path d="M106 150a5 5 0 1 0 0 8 4 4 0 1 1 0-8Z" fill="#FBEBB6" />
          <Buttons x={100} ys={[148, 158]} fill="cream" r={1.8} />
        </g>
      );
    case "outfit-detective":
      return (
        <g>
          <Garment fill="khaki" shape="M57 154c0-19 17-31 43-31s43 12 43 31l2 18c-12 8-78 8-90 0Z">
            <path d="M100 140l-16 34M100 140l16 34" stroke="#93693E" strokeWidth="2.4" />
            <path d="M54 160q46 9 92 0v6q-46 9-92 0Z" fill="#93693E" />
          </Garment>
          <rect x="95" y="161" width="10" height="7" rx="1.5" fill="none" stroke={MATS.gold[1]} strokeWidth="1.8" />
          <Buttons x={90} ys={[150, 156]} fill="leather" r={2} />
          <Buttons x={110} ys={[150, 156]} fill="leather" r={2} />
        </g>
      );
    case "outfit-spaceknight":
      return (
        <g>
          <Garment fill="khaki">
            <path d="M74 126l26 34 26-34" stroke="#93693E" strokeWidth="2" fill="none" />
            <path d="M80 126l20 26 20-26" stroke={MATS.cream[1]} strokeWidth="5" fill="none" opacity="0.6" />
            <path d="M54 128c12 2 18 10 20 22l-2 28H50ZM146 128c-12 2-18 10-20 22l2 28h22Z" fill={m("leather")} />
            <path d="M56 152q44 10 88 0v8q-44 10-88 0Z" fill={m("leather")} />
          </Garment>
          <path d="M70 136c-2 6-2 12 0 18" stroke="#5A3920" strokeWidth="1.5" fill="none" opacity="0.6" />
          <rect x="80" y="154" width="8" height="9" rx="2" fill={m("leather")} stroke="#5A3920" strokeWidth="0.8" />
          <rect x="112" y="154" width="8" height="9" rx="2" fill={m("leather")} stroke="#5A3920" strokeWidth="0.8" />
          <rect x="95" y="155" width="10" height="7" rx="1.5" fill={m("steel")} />
        </g>
      );
    case "outfit-darkknight":
      return (
        <g>
          <Garment fill="navy">
            <path d="M74 128q26 10 52 0" stroke={MATS.steel[1]} strokeWidth="2.4" fill="none" />
            <path d="M64 146q36 8 72 0M62 160q38 8 76 0" stroke="#4A5880" strokeWidth="1.6" fill="none" />
          </Garment>
          {/* rounded shoulder plates with a silver rim */}
          <path d="M54 142c0-12 8-18 22-18l3 14c-9 0-17 2-25 4ZM146 142c0-12-8-18-22-18l-3 14c9 0 17 2 25 4Z" fill={m("navy")} stroke={MATS.steel[1]} strokeWidth="1.6" />
          {/* silver star emblem */}
          <circle cx="100" cy="150" r="10" fill={m("steel")} stroke="#767C87" strokeWidth="0.8" />
          <path d="M100 143l2 4.4 4.8.6-3.5 3.2 1 4.8-4.3-2.4-4.3 2.4 1-4.8-3.5-3.2 4.8-.6Z" fill={m("navy")} />
          <path d="M60 166q40 8 80 0v5q-40 8-80 0Z" fill={m("steel")} />
          <Sparkle x={112} y={140} r={2.4} fill="#FFFFFF" />
        </g>
      );
    case "outfit-icequeen":
      return (
        <g>
          <Garment fill="ice" shape="M60 150c0-18 16-28 40-28s40 10 40 28l12 34H48Z">
            <path d="M58 152q42 -10 84 0" stroke="#8FC3DD" strokeWidth="1.5" fill="none" />
            <path d="M80 152l-10 32M100 152v32M120 152l10 32" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" />
          </Garment>
          <path d="M70 128c8 6 20 8 30 8s22-2 30-8l8 22q-38 8-76 0Z" fill={m("ice")} stroke="#8FC3DD" strokeWidth="1" />
          {[
            [84, 140],
            [116, 140],
            [72, 168],
            [128, 172],
            [100, 176],
            [88, 160],
            [114, 162],
          ].map(([x, y], i) => (
            <path key={i} d="M0 -4v8M-3.5 -2l7 4M-3.5 2l7 -4" transform={`translate(${x} ${y})`} stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" className="it-twinkle" style={{ animationDelay: `${i * 0.35}s` }} />
          ))}
          <Sparkle x={60} y={176} r={3} />
          <Sparkle x={140} y={150} r={2.6} delay={1.2} />
        </g>
      );
    case "outfit-spaceranger":
      return (
        <g>
          <Garment fill="denim">
            {/* comet trail across the suit */}
            <path d="M58 172c20-6 44-18 66-36l6 6c-22 18-46 30-70 36Z" fill={m("orange")} />
            <path d="M62 174c18-5 38-14 56-28" stroke="#FFF1DE" strokeWidth="1.6" fill="none" opacity="0.7" />
          </Garment>
          <path d="M76 126q24 8 48 0l-2 5q-22 7-44 0Z" fill={m("steel")} />
          {/* mission patch: a horseshoe under a star */}
          <circle cx="84" cy="146" r="8" fill={m("cream")} stroke="#B9BFC9" strokeWidth="1" />
          <path d="M80.5 150v-4a3.5 3.5 0 0 1 7 0v4" stroke={MATS.gold[2]} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M84 139.5l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" fill="#E08A52" />
          <rect x="108" y="146" width="12" height="7" rx="2" fill={m("steel")} />
          <circle cx="111.5" cy="149.5" r="1.4" fill="#6FA8E8" className="it-twinkle" />
          <circle cx="116.5" cy="149.5" r="1.4" fill="#F5B07E" className="it-twinkle" style={{ animationDelay: "0.8s" }} />
        </g>
      );
    case "outfit-sheriff":
      return (
        <g>
          <Garment fill="yellow">
            {[66, 76, 86, 96, 106, 116, 126, 136].map((x) => (
              <path key={x} d={`M${x} 120v56`} stroke="#C4574A" strokeWidth="1.6" opacity="0.5" />
            ))}
            {[130, 140, 150, 160, 170].map((y) => (
              <path key={y} d={`M56 ${y}h88`} stroke="#C4574A" strokeWidth="1.6" opacity="0.5" />
            ))}
            <path d="M56 128c12 2 22 8 26 18l-4 30H54ZM144 128c-12 2-22 8-26 18l4 30h22Z" fill={m("leather")} />
          </Garment>
          <path d="M84 140h32l-16 14Z" fill={m("red")} />
          <path d="M97 150l-4 10 6-3ZM103 150l4 10-6-3Z" fill={m("red")} />
          <g transform="translate(72 150)">
            <path d="M0 -7l2 4.6 5 .6-3.7 3.3 1 5L0 4 -4.3 6.5l1-5L-7 -1.8l5-.6Z" fill={m("gold")} stroke="#A97C22" strokeWidth="0.8" strokeLinejoin="round" />
            <circle r="1.6" fill="#A97C22" />
          </g>
          <Sparkle x={76} y={144} r={2.4} />
        </g>
      );
    case "outfit-hero":
      return (
        <g>
          <Garment fill="denim">
            <path d="M58 163q42 8 84 0v6q-42 8-84 0Z" fill={m("yellow")} />
          </Garment>
          <path d="M84 144h32l-4 10-12 9-12-9Z" fill={m("yellow")} stroke="#BC8A1E" strokeWidth="1" strokeLinejoin="round" />
          <text x="100" y="154" textAnchor="middle" fontFamily="var(--font-display), Georgia, serif" fontWeight="800" fontSize="10" fill="#C9352B">
            CB
          </text>
          <rect x="95" y="163" width="10" height="7" rx="2" fill={m("gold")} />
        </g>
      );
    case "outfit-corsair":
      return (
        <g>
          <Garment fill="cream">
            {[130, 138, 146].map((y) => (
              <path key={y} d={`M86 ${y}q14 3 28 0`} stroke="#DCCDB2" strokeWidth="1.2" fill="none" />
            ))}
          </Garment>
          <path d="M60 128c12 0 20 8 24 20l-2 34H56c-4-18-2-38 4-54ZM140 128c-12 0-20 8-24 20l2 34h26c4-18 2-38-4-54Z" fill={m("leather")} />
          <path d="M62 132c-4 14-4 30-2 46M138 132c4 14 4 30 2 46" stroke="#5A3920" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M64 130l10 2-2 10ZM136 130l-10 2 2 10Z" fill={m("gold")} opacity="0.85" />
          <path d="M76 154q24 7 48 0v8q-24 7-48 0Z" fill={m("scarlet")} />
          <path d="M120 160l4 16-5 1-3-15ZM124 158l8 12-4 3-7-13Z" fill={m("scarlet")} />
          <Buttons x={80} ys={[146, 168]} r={1.8} />
          <Buttons x={120} ys={[146]} r={1.8} />
          <circle cx="84" cy="126" r="2" fill={m("teal")} />
          <circle cx="88" cy="129" r="2" fill={m("red")} />
        </g>
      );
    case "outfit-wizard":
      return (
        <g>
          <Garment fill="ink">
            <path d="M100 150v30" stroke="#57534B" strokeWidth="1.5" />
          </Garment>
          <path d="M86 138l14 22 14-22Z" fill={m("cream")} />
          <path d="M96 141h8l2 4-2 13-4 5-4-5-2-13Z" fill={m("gold")} />
          {[147, 153, 159].map((y) => (
            <path key={y} d={`M95 ${y}l10 -3`} stroke="#2F5E5A" strokeWidth="2.4" />
          ))}
          <path d="M70 148h14v8q0 6-7 8-7-2-7-8Z" fill={m("teal")} stroke={MATS.gold[1]} strokeWidth="1.2" />
          <path d="M77 151v8M74 155h6" stroke={MATS.gold[1]} strokeWidth="1.2" />
          <path d="M58 168q8-6 16 0M126 168q8-6 16 0" stroke="#57534B" strokeWidth="1.5" fill="none" />
        </g>
      );
    case "outfit-robot":
      return (
        <g>
          <rect x="62" y="125" width="76" height="48" rx="7" fill={m("rust")} stroke="#7E4A1E" strokeWidth="1.2" />
          <path d="M66 129h68" stroke="#F4D2AE" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
          <rect x="80" y="134" width="40" height="30" rx="3" fill={m("steel")} stroke="#767C87" strokeWidth="1" />
          <circle cx="92" cy="149" r="6" fill="#121110" />
          <circle className="it-glow" cx="92" cy="149" r="4" fill="#F2C66D" />
          <rect x="102" y="140" width="13" height="4" rx="1" fill="#6CCB7E" className="it-twinkle" />
          <rect x="102" y="147" width="13" height="4" rx="1" fill="#E8574A" />
          <rect x="102" y="154" width="13" height="4" rx="1" fill="#767C87" />
          {[
            [66, 129],
            [134, 129],
            [66, 169],
            [134, 169],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill="#7E4A1E" />
          ))}
          <path d="M66 140l6 4-3 6M132 158l-5-3 2-6" stroke="#7E4A1E" strokeWidth="1.4" fill="none" opacity="0.6" />
        </g>
      );
    case "outfit-mermaid":
      return (
        <g>
          <g className="it-sway" style={{ transformOrigin: "100px 180px" }}>
            <path d="M88 176c-12 6-24 14-30 20 14 2 30-2 42-12 12 10 28 14 42 12-6-6-18-14-30-20Z" fill={m("sea")} stroke="#1F7568" strokeWidth="1" />
            <path d="M68 192q10-4 22-10M132 192q-10-4-22-10" stroke="#8FE0D2" strokeWidth="1.2" fill="none" />
          </g>
          <Garment fill="sea" shape="M62 150c0-14 16-22 38-22s38 8 38 22l-6 30c-12 4-52 4-64 0Z">
            {[138, 147, 156, 165, 174].map((y, r) =>
              [0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={`${y}${k}`} d={`M${60 + k * 11 + (r % 2) * 5.5} ${y}q5.5 6 11 0`} stroke="#1F7568" strokeWidth="1.1" fill="none" opacity="0.55" />),
            )}
          </Garment>
          <path d="M66 136q34 -10 68 0" stroke="#8FE0D2" strokeWidth="2" fill="none" />
          {[86, 114].map((x) => (
            <g key={x} transform={`translate(${x} 132)`}>
              <path d="M-8 4a8 8 0 0 1 16 0Z" fill={m("violet")} />
              <path d="M0 4l-5-7M0 4v-8M0 4l5-7" stroke="#2B2E5E" strokeWidth="1" />
            </g>
          ))}
          <circle cx="100" cy="128" r="2.4" fill={m("cream")} />
          <Sparkle x={70} y={160} r={2.6} />
        </g>
      );
    case "outfit-pumpkin":
      return (
        <g>
          <ellipse cx="100" cy="154" rx="47" ry="22" fill={m("orange")} />
          {[-30, -15, 0, 15, 30].map((dx) => (
            <path key={dx} d={`M${100 + dx} 133q${dx * 0.4} 21 0 42`} stroke="#A85A2A" strokeWidth="1.8" fill="none" opacity="0.55" />
          ))}
          <path d="M84 150l6-6 6 6ZM104 150l6-6 6 6Z" fill="#5A2E12" />
          <path d="M86 160q14 8 28 0l-4 4-3-3-3 3-4-3-4 3-3-3Z" fill="#5A2E12" />
          <path d="M66 146c-3 6-3 12 0 18" stroke={HI} strokeWidth="3" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case "outfit-postman":
      return (
        <Garment fill="navy">
          <path d="M58 132q42 16 84 0v8q-42 16-84 0Z" fill={m("scarlet")} />
          <path d="M100 124v46" stroke="#141A2C" strokeWidth="1.4" opacity="0.6" />
          <Buttons x={106} ys={[142, 152, 162]} />
          <path d="M64 168q36 8 72 0" stroke="#C9352B" strokeWidth="2" fill="none" />
        </Garment>
      );
    case "outfit-heathvest":
      return (
        <Garment fill="green">
          {[64, 76, 88, 112, 124, 136].map((x) => (
            <path key={x} d={`M${x} 128v40`} stroke="#24402E" strokeWidth="1.6" opacity="0.35" strokeDasharray="2.5 2" />
          ))}
          <path d="M92 124l8 14 8-14" fill={m("cream")} />
          {[146, 156].map((y) => (
            <g key={y}>
              <ellipse cx="100" cy={y + 1} rx="2.6" ry="3" fill="#A97C4C" />
              <path d={`M97 ${y - 1}h6`} stroke="#5A3920" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          <rect x="58" y="160" width="84" height="7" fill={m("leather")} />
          <rect x="118" y="158" width="14" height="12" rx="3" fill={m("leather")} stroke="#5A3920" strokeWidth="1" />
          <rect x="96" y="160" width="8" height="7" rx="1" fill="none" stroke={MATS.gold[1]} strokeWidth="1.6" />
        </Garment>
      );
    case "outfit-aviator":
      return (
        <Garment fill="leather">
          <path d="M60 136q40-22 80 0l-4 8q-36-16-72 0Z" fill={m("cream")} />
          <path d="M100 132v38" stroke="#3E2716" strokeWidth="2" />
          {[140, 148, 156, 164].map((y) => (
            <path key={y} d={`M98 ${y}h4`} stroke={MATS.gold[1]} strokeWidth="1.6" />
          ))}
          <rect x="68" y="150" width="16" height="10" rx="2" fill="none" stroke="#5A3920" strokeWidth="1.4" />
          <rect x="116" y="150" width="16" height="10" rx="2" fill="none" stroke="#5A3920" strokeWidth="1.4" />
          <path d="M58 164q42 10 84 0v6q-42 10-84 0Z" fill={m("cream")} opacity="0.9" />
        </Garment>
      );
    default:
      return null;
  }
}

/** Hats drawn at the pony's scale: brim on the forehead at y ≈ 64. */
function NativeHat({ id }: { id: string }) {
  const m = useMat();
  switch (id) {
    case "hat-jockey":
      return (
        <g>
          <path d="M64 66c0-22 16-36 36-36s36 14 36 36Z" fill={m("orange")} />
          <path d="M100 30c-8 10-10 24-10 36h20c0-12-2-26-10-36Z" fill={m("green")} />
          <path d="M64 66c0-10 4-18 10-24l6 24ZM136 66c0-10-4-18-10-24l-6 24Z" fill={m("green")} />
          <path d="M70 64q30 8 60 0l2 6q-32 10-64 0Z" fill={m("green")} />
          <circle cx="100" cy="30" r="5" fill={m("orange")} />
          <path d="M76 48q10-12 24-14" stroke={HI} strokeWidth="3" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case "hat-bearskin":
      return (
        <g>
          <path d="M70 66c-3-24-1-44 6-54 6-8 18-10 24-10s18 2 24 10c7 10 9 30 6 54q-30 6-60 0Z" fill={m("ink")} />
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${74 + (i % 8) * 7} ${14 + Math.floor(i / 8) * 24 + (i % 3) * 4}q2 6 0 12`} stroke="#57534B" strokeWidth="1.4" fill="none" opacity="0.8" />
          ))}
          <path d="M72 64q-8 24-6 48M128 64q8 24 6 48" stroke={MATS.gold[1]} strokeWidth="2" fill="none" strokeDasharray="2.5 1.5" />
          <path d="M80 22q8-10 18-12" stroke={HI} strokeWidth="3" fill="none" opacity="0.18" strokeLinecap="round" />
        </g>
      );
    case "hat-astro":
      return (
        <g>
          <circle cx="100" cy="98" r="62" fill={m("glass")} opacity="0.2" />
          <circle cx="100" cy="98" r="62" fill="none" stroke={m("steel")} strokeWidth="3.5" />
          <path d="M58 60a56 56 0 0 1 36-20" stroke={HI} strokeWidth="5" fill="none" opacity="0.75" strokeLinecap="round" />
          <path d="M148 120a52 52 0 0 1-10 18" stroke={HI} strokeWidth="3" fill="none" opacity="0.5" strokeLinecap="round" />
          <ellipse cx="100" cy="156" rx="40" ry="7" fill={m("steel")} />
          <circle cx="62" cy="152" r="3" fill="#E8857A" className="it-twinkle" />
        </g>
      );
    case "hat-pirate":
      return (
        <g>
          <path d="M56 66c8-4 14-22 44-24 30 2 36 20 44 24-10 6-28 0-44 6-16-6-34 0-44-6Z" fill={m("ink")} />
          <path d="M56 66c10 6 28 0 44 6 16-6 34 0 44-6" stroke={MATS.gold[1]} strokeWidth="2.2" fill="none" />
          <g transform="translate(100 54)">
            <circle r="5.5" fill="#FFF8EA" />
            <circle cx="-2" cy="-0.5" r="1.3" fill="#121110" />
            <circle cx="2" cy="-0.5" r="1.3" fill="#121110" />
            <path d="M-8 6l16 6M8 6l-16 6" stroke="#FFF8EA" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className="it-sway" style={{ transformOrigin: "128px 56px" }}>
            <path d="M126 58c6-14 16-22 26-24-4 12-12 20-24 26Z" fill={m("red")} />
          </g>
        </g>
      );
    case "hat-fire":
      return (
        <g>
          <path d="M66 64c0-22 15-34 34-34s34 12 34 34Z" fill={m("red")} />
          <path d="M100 30v34" stroke="#8A372E" strokeWidth="4" />
          <path d="M56 64q44 14 88 0l6 6q-50 18-100 0Z" fill={m("red")} />
          <path d="M92 40h16l2 18c-6 4-14 4-20 0Z" fill={m("gold")} stroke="#A97C22" strokeWidth="1" />
          <text x="100" y="54" textAnchor="middle" fontFamily="var(--font-display), Georgia, serif" fontWeight="700" fontSize="10" fill="#7A5716">
            1
          </text>
          <path d="M74 50q8-14 20-16" stroke={HI} strokeWidth="3" fill="none" opacity="0.35" strokeLinecap="round" />
        </g>
      );
    case "hat-chef":
      return (
        <g>
          <circle cx="82" cy="34" r="15" fill={m("cream")} />
          <circle cx="118" cy="34" r="15" fill={m("cream")} />
          <circle cx="100" cy="24" r="18" fill={m("cream")} />
          <path d="M72 66V40h56v26q-28 6-56 0Z" fill={m("cream")} />
          <path d="M84 44v18M100 44v20M116 44v18" stroke="#DCCDB2" strokeWidth="1.5" />
        </g>
      );
    case "hat-dino":
      return (
        <g>
          <path d="M52 96c0-34 22-52 48-52s48 18 48 52c-10-14-28-22-48-22s-38 8-48 22Z" fill={m("green")} />
          {[
            [70, 54, -40],
            [84, 46, -18],
            [100, 43, 0],
            [116, 46, 18],
            [130, 54, 40],
          ].map(([x, y, r]) => (
            <path key={x} d="M-6 2l6-12 6 12Z" fill={m("orange")} transform={`translate(${x} ${y}) rotate(${r})`} />
          ))}
          <circle cx="84" cy="60" r="4" fill="#FFF8EA" />
          <circle cx="116" cy="60" r="4" fill="#FFF8EA" />
          <circle cx="85" cy="61" r="2" fill="#121110" />
          <circle cx="117" cy="61" r="2" fill="#121110" />
          <path d="M60 86c6-10 20-16 40-16s34 6 40 16" stroke="#24402E" strokeWidth="3" fill="none" opacity="0.5" />
        </g>
      );
    case "hat-nightcap":
      return (
        <g>
          <g className="it-sway" style={{ transformOrigin: "100px 62px" }}>
            <path d="M66 64c4-24 22-36 46-34 18 2 30 16 38 34-6-8-16-12-24-10l-6 10Z" fill={m("navy")} />
            {[
              [92, 44],
              [114, 40],
              [80, 56],
              [134, 50],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="1.6" fill="#FBEBB6" />
            ))}
            <circle cx="152" cy="66" r="7" fill={m("cream")} />
          </g>
          <rect x="62" y="58" width="76" height="11" rx="5.5" fill={m("cream")} />
        </g>
      );
    case "hat-hood":
      return (
        <g>
          <path d="M50 132C44 82 64 42 100 42s56 40 50 90c-4-20-10-34-18-42-8-10-20-14-32-14s-24 4-32 14c-8 8-14 22-18 42Z" fill={m("leather")} />
          <path d="M60 116c2-14 8-24 16-30 8-6 16-9 24-9s16 3 24 9c8 6 14 16 16 30" stroke="#5A3920" strokeWidth="3" fill="none" opacity="0.6" />
          <path d="M70 56q14-12 30-12" stroke={HI} strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        </g>
      );
    case "hat-darkhelm":
      return (
        <g>
          {/* violet plume */}
          <g className="it-sway" style={{ transformOrigin: "100px 46px" }}>
            <path d="M100 48c-4-14 2-26 14-32-2 10 2 16 8 18-8 2-14 6-16 14Z" fill={m("violet")} />
            <path d="M104 40c0-8 4-14 10-18" stroke="#B5B8EA" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </g>
          {/* rounded midnight-blue helm with open face and cheek guards */}
          <path d="M50 126C46 90 62 50 100 48c38 2 54 42 50 78l-10-2c0-22-4-36-12-44-8-8-18-10-28-10s-20 2-28 10c-8 8-12 22-12 44Z" fill={m("navy")} />
          <path d="M58 90q42-26 84 0" stroke={MATS.steel[1]} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M58 90q42-26 84 0" stroke="#FFFFFF" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.5" />
          <path d="M100 50v26" stroke={MATS.steel[1]} strokeWidth="3" strokeLinecap="round" />
          {[62, 138].map((x) => (
            <circle key={x} cx={x} cy={104} r="2.4" fill={m("steel")} />
          ))}
          <path d="M100 63l1.8 3.8 4.2.5-3.1 2.8.8 4.1-3.7-2-3.7 2 .8-4.1-3.1-2.8 4.2-.5Z" fill={m("steel")} />
          <path d="M66 70q14-16 30-18" stroke={HI} strokeWidth="3.5" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case "hat-tiara":
      return (
        <g>
          <path d="M74 64q26-8 52 0l-1 4q-25-7-50 0Z" fill={m("ice")} stroke="#8FC3DD" strokeWidth="0.8" />
          {[
            [82, 50, 0.7],
            [91, 44, 0.85],
            [100, 36, 1.1],
            [109, 44, 0.85],
            [118, 50, 0.7],
          ].map(([x, y, s]) => (
            <path key={x} d="M0 -14l4 12-4 6-4-6Z" transform={`translate(${x} ${(y as number) + 14}) scale(${s})`} fill={m("ice")} stroke="#8FC3DD" strokeWidth="1" strokeLinejoin="round" />
          ))}
          <circle cx="100" cy="58" r="2.6" fill="#6FA8E8" />
          <Sparkle x={100} y={34} r={3.2} />
          <Sparkle x={84} y={44} r={2.2} delay={0.9} />
        </g>
      );
    case "hat-cowboy":
      return (
        <g>
          <path d="M72 64c-2-14 0-26 6-32 6-4 12 2 22 2s16-6 22-2c6 6 8 18 6 32Z" fill={m("khaki")} />
          <path d="M100 34c-4 8-4 16-2 24" stroke="#93693E" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M42 58c10 10 30 14 58 14s48-4 58-14c2 8-6 16-18 18-12 2-26 2-40 2s-28 0-40-2c-12-2-20-10-18-18Z" fill={m("khaki")} />
          <path d="M73 56q27 6 54 0v6q-27 6-54 0Z" fill={m("leather")} />
          <path d="M100 52l1.6 3.4 3.7.5-2.7 2.5.7 3.7-3.3-1.8-3.3 1.8.7-3.7-2.7-2.5 3.7-.5Z" fill={m("gold")} />
          <path d="M80 40q6-6 14-6" stroke={HI} strokeWidth="3" fill="none" opacity="0.3" strokeLinecap="round" />
        </g>
      );
    case "hat-heromask":
      return (
        <g>
          <g className="it-sway" style={{ transformOrigin: "140px 98px" }}>
            <path d="M138 96c8 0 14 4 20 10l-4 4c-4-4-10-8-16-8ZM138 100c6 4 10 10 12 18l-5 1c-2-6-4-10-8-14Z" fill={m("scarlet")} />
          </g>
          <path
            fillRule="evenodd"
            d="M58 96c6-12 24-14 42-7 18-7 36-5 42 7 3 10-4 18-16 18-12 0-20-6-26-10-6 4-14 10-26 10-12 0-19-8-16-18ZM71 100a9 10.5 0 1 0 18 0a9 10.5 0 1 0 -18 0ZM111 100a9 10.5 0 1 0 18 0a9 10.5 0 1 0 -18 0Z"
            fill={m("scarlet")}
          />
          <path d="M64 92q8-6 18-6" stroke={HI} strokeWidth="2" fill="none" opacity="0.35" strokeLinecap="round" />
        </g>
      );
    case "hat-bandana":
      return (
        <g>
          <path d="M56 82C56 58 76 44 100 44s44 14 44 38c-14-8-28-11-44-11s-30 3-44 11Z" fill={m("scarlet")} />
          {[
            [74, 60],
            [92, 52],
            [112, 54],
            [128, 64],
            [84, 68],
            [104, 64],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#FFF8EA" opacity="0.9" />
          ))}
          <g className="it-sway" style={{ transformOrigin: "144px 80px" }}>
            <circle cx="144" cy="80" r="5" fill={m("scarlet")} />
            <path d="M146 82l10 18-6 2-7-18ZM146 80l14 10-4 5-11-12Z" fill={m("scarlet")} />
          </g>
          <path d="M60 84v24M66 82v18" stroke="#5A3920" strokeWidth="1.2" />
          {[
            [60, 98, "#4E8C88"],
            [60, 106, "#E8BC52"],
            [66, 92, "#C4574A"],
            [66, 100, "#FFF8EA"],
          ].map(([x, y, f]) => (
            <circle key={`${x}${y}`} cx={x as number} cy={y as number} r="2.4" fill={f as string} />
          ))}
        </g>
      );
    case "hat-antenna":
      return (
        <g>
          <path d="M60 80c2-22 20-34 40-34s38 12 40 34" stroke={m("steel")} strokeWidth="5" fill="none" strokeLinecap="round" />
          {[
            [84, 48, 76, 22],
            [116, 48, 124, 22],
          ].map(([x1, y1, x2, y2], i) => (
            <g key={x1}>
              <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#767C87" strokeWidth="2.4" strokeLinecap="round" />
              <circle className="it-glow" cx={x2} cy={y2} r="8" fill={m("glow")} />
              <circle className="it-twinkle" style={{ animationDelay: `${i * 0.8}s` }} cx={x2} cy={y2} r="4.5" fill={i ? "#6CCB7E" : "#E8574A"} />
            </g>
          ))}
          <rect x="56" y="76" width="9" height="12" rx="3" fill={m("steel")} />
          <rect x="135" y="76" width="9" height="12" rx="3" fill={m("steel")} />
        </g>
      );
    case "hat-shells":
      return (
        <g>
          <path d="M72 66q28-10 56 0" stroke={m("cream")} strokeWidth="3" fill="none" />
          {[76, 88, 112, 124].map((x, i) => (
            <circle key={x} cx={x} cy={i === 0 || i === 3 ? 64 : 60} r="2.4" fill={m("cream")} />
          ))}
          {[
            [100, 52, 1.2, "violet"],
            [86, 58, 0.8, "orange"],
            [114, 58, 0.8, "sea"],
          ].map(([x, y, s, f]) => (
            <g key={x as number} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-9 6a9 11 0 0 1 18 0l-3 3h-12Z" fill={m(f as Mat)} stroke="#2B2E5E" strokeOpacity="0.4" strokeWidth="0.8" />
              <path d="M0 8V-4M0 8l-5-9M0 8l5-9" stroke="#000" strokeOpacity="0.25" strokeWidth="1" />
            </g>
          ))}
          <Sparkle x={120} y={44} r={2.6} />
        </g>
      );
    case "hat-deerstalker":
      return (
        <g>
          <path d="M66 64c0-20 15-32 34-32s34 12 34 32Z" fill={m("tweed")} />
          <path d="M100 32v32M78 40q8 12 8 24M122 40q-8 12-8 24" stroke="#4E4334" strokeWidth="1.2" opacity="0.7" />
          <path d="M62 64q38 10 76 0l-4 7q-34 8-68 0Z" fill={m("tweed")} />
          <path d="M66 62c-6 6-8 16-6 26l8-4c-1-8 0-14 4-20ZM134 62c6 6 8 16 6 26l-8-4c1-8 0-14-4-20Z" fill={m("tweed")} />
          <path d="M94 32q6-6 12 0M100 31v-5" stroke="#4E4334" strokeWidth="2" fill="none" strokeLinecap="round" />
          <g stroke="#B5A68B" strokeWidth="1" opacity="0.5">
            {[74, 86, 98, 110, 122].map((x) => (
              <path key={x} d={`M${x} 56l3-5M${x + 3} 51l3 5`} />
            ))}
          </g>
        </g>
      );
    default:
      return null;
  }
}
