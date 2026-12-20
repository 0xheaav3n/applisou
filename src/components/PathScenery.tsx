"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { hashString, rng } from "@/lib/engine/random";
import { NO_SNOW, useAmbience, type Ambience } from "@/lib/ambience";
import { Weather } from "./Ambience";

/**
 * The landscape behind a world's lesson path: a tinted meadow, a sandy trail drawn through the
 * real positions of the nodes (golden where the learner has already walked), and small original
 * props chosen for each stop of the journey. Purely decorative: aria-hidden, no pointer events.
 */

type Prop =
  | "tree"
  | "pine"
  | "bush"
  | "flowers"
  | "tuft"
  | "rock"
  | "fence"
  | "hay"
  | "lamp"
  | "crate"
  | "thistle"
  | "cairn"
  | "sheep"
  | "daffodil"
  | "wall"
  | "cottage"
  | "boat"
  | "lighthouse"
  | "postbox"
  | "cypress"
  | "lily"
  | "palm"
  | "cactus";

/** Big props shown beside nodes, then small fillers scattered around. */
const DECOR: Record<string, { big: Prop[]; small: Prop[] }> = {
  bretagne: {
    big: ["tree", "hay", "cottage", "tree", "fence"],
    small: ["flowers", "bush", "tuft"],
  },
  cork: {
    big: ["boat", "cottage", "lighthouse", "boat", "rock"],
    small: ["tuft", "flowers", "rock"],
  },
  gilford: {
    big: ["tree", "fence", "hay", "tree", "bush"],
    small: ["flowers", "tuft", "bush"],
  },
  belfast: {
    big: ["lamp", "crate", "tree", "lamp", "bush"],
    small: ["tuft", "rock", "flowers"],
  },
  scotland: {
    big: ["pine", "cairn", "sheep", "pine", "thistle"],
    small: ["thistle", "tuft", "rock"],
  },
  wales: {
    big: ["sheep", "wall", "tree", "sheep", "daffodil"],
    small: ["daffodil", "tuft", "flowers"],
  },
  w1: {
    big: ["cottage", "wall", "sheep", "rock", "wall"],
    small: ["tuft", "flowers", "rock"],
  },
  w2: {
    big: ["lighthouse", "boat", "rock", "bush", "boat"],
    small: ["tuft", "flowers", "rock"],
  },
  w3: {
    big: ["lamp", "postbox", "tree", "lamp", "bush"],
    small: ["flowers", "tuft", "bush"],
  },
  w4: {
    big: ["cypress", "lily", "cypress", "bush", "lily"],
    small: ["tuft", "flowers", "lily"],
  },
  w5: {
    big: ["palm", "cactus", "palm", "rock", "cactus"],
    small: ["tuft", "rock", "flowers"],
  },
};
const FALLBACK = {
  big: ["tree", "bush", "pine", "rock"] as Prop[],
  small: ["tuft", "flowers"] as Prop[],
};

/** Ground colour of each stop: grass almost everywhere, sand in California. */
const BASE: Record<string, string> = { w5: "#f2e3c3", w2: "#e6ecd3", belfast: "#e1eacf" };

/** Full-bleed tinted meadow with a rolling top edge. */
export function Meadow({
  ground,
  worldId,
  children,
  className,
}: {
  ground: string;
  worldId: string;
  children: ReactNode;
  className?: string;
}) {
  const ambience = useAmbience();
  const base = groundFor(BASE[worldId] ?? "#e2edcf", worldId, ambience);
  const tint = `color-mix(in oklab, ${ground} 10%, ${base})`;
  const dot = `color-mix(in oklab, ${ground} 17%, ${base})`;
  return (
    <div
      className={["relative -mx-5 px-5", className].filter(Boolean).join(" ")}
      style={{
        background: tint,
        backgroundImage: `radial-gradient(ellipse 48px 16px at 22% 28%, ${dot} 0 94%, transparent 100%), radial-gradient(ellipse 30px 11px at 74% 72%, ${dot} 0 94%, transparent 100%)`,
        backgroundSize: "200px 150px",
        backgroundPosition: "6px 10px",
      }}
    >
      <svg
        className="pointer-events-none absolute inset-x-0 -top-[27px] h-7 w-full"
        viewBox="0 0 400 28"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 28 V16 C40 4 80 4 120 14 S200 26 250 12 S340 0 400 14 V28 Z"
          fill={tint}
        />
      </svg>
      {children}
      <Weather ambience={ambience} worldId={worldId} count={90} />
    </div>
  );
}

/** Snowy, autumnal or evening meadow. */
function groundFor(base: string, worldId: string, a: Ambience): string {
  let c = base;
  if (a.season === "winter" && !NO_SNOW.has(worldId)) c = `color-mix(in oklab, ${c} 45%, #f3f6f9)`;
  else if (a.season === "autumn") c = `color-mix(in oklab, ${c} 70%, #e6c993)`;
  if (a.phase === "night") c = `color-mix(in oklab, ${c} 62%, #22304a)`;
  else if (a.phase === "dusk") c = `color-mix(in oklab, ${c} 82%, #f1a77e)`;
  else if (a.phase === "dawn") c = `color-mix(in oklab, ${c} 88%, #ffd3bd)`;
  return c;
}

/** An <ol> of path nodes with its trail and props drawn behind. */
export function ScenicPath({
  worldId,
  seed,
  accent,
  className,
  children,
}: {
  worldId: string;
  seed: string;
  accent: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLOListElement>(null);
  return (
    // the trail comes after the list so the list's ref is set when it measures; z-order puts it behind
    <div className="relative isolate">
      <ol ref={ref} className={["relative z-[1]", className].filter(Boolean).join(" ")}>
        {children}
      </ol>
      <Trail listRef={ref} worldId={worldId} seed={seed} accent={accent} />
    </div>
  );
}

type Pt = { x: number; y: number; kind: string; dx: number };

/** Trail + props behind an <ol> whose <li> carry data-kind and data-dx (their winding offset). */
export function Trail({
  listRef,
  worldId,
  seed,
  accent,
}: {
  listRef: RefObject<HTMLOListElement | null>;
  worldId: string;
  seed: string;
  accent: string;
}) {
  const ambience = useAmbience();
  const look: Look = {
    snow: ambience.season === "winter" && !NO_SNOW.has(worldId),
    autumn: ambience.season === "autumn",
    night: ambience.phase === "night" || ambience.phase === "dusk",
  };
  const [pts, setPts] = useState<Pt[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const ol = listRef.current;
    if (!ol) return;
    const measure = () => {
      const box = (ol.parentElement ?? ol).getBoundingClientRect();
      const next: Pt[] = [];
      for (const li of Array.from(ol.children) as HTMLElement[]) {
        const node = li.querySelector<HTMLElement>("[data-node]");
        if (!node) continue;
        const r = node.getBoundingClientRect();
        // the node's spring entrance scales it; the centre stays put, so this is stable
        next.push({
          x: r.left + r.width / 2 - box.left,
          y: r.top + r.height / 2 - box.top,
          kind: li.dataset.kind ?? "",
          dx: Number(li.dataset.dx ?? 0),
        });
      }
      setPts(next);
      setSize({ w: box.width, h: box.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    return () => ro.disconnect();
  }, [listRef]);

  if (pts.length < 2) return null;
  const seg = (a: Pt, b: Pt) => {
    const my = (a.y + b.y) / 2;
    return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  };
  const all = pts
    .slice(1)
    .map((b, i) => seg(pts[i], b))
    .join(" ");
  const walked = pts
    .slice(1)
    .map((b, i) =>
      pts[i].kind === "done" &&
      (b.kind === "done" ||
        b.kind === "current" ||
        b.kind === "chest-ready" ||
        b.kind === "chest-opened")
        ? seg(pts[i], b)
        : "",
    )
    .join(" ");

  // props: one big prop in the free space beside each node, a few small ones around
  const decor = DECOR[worldId] ?? FALLBACK;
  const r = rng(hashString(`${worldId}-${seed}`));
  const items: { p: Prop; x: number; y: number; s: number; flip: boolean }[] =
    [];
  let bi = Math.floor(r() * decor.big.length);
  const nextBig = () => decor.big[bi++ % decor.big.length];
  const small = () => decor.small[Math.floor(r() * decor.small.length)];
  pts.forEach((pt, i) => {
    const side = pt.dx > 0 ? -1 : pt.dx < 0 ? 1 : i % 2 ? 1 : -1;
    const room = side < 0 ? pt.x : size.w - pt.x;
    const current = pt.kind === "current"; // Come Back stands on the free side: keep it clear
    if (!current && room > 95) {
      items.push({ p: nextBig(), x: pt.x + side * (72 + r() * 22), y: pt.y + 32 + r() * 10, s: 1.3 + r() * 0.3, flip: r() > 0.5 });
    }
    if (room > (current ? 185 : 155)) {
      items.push({ p: nextBig(), x: pt.x + side * (room - 16 - r() * 12), y: pt.y - 14 + r() * 18, s: 1.05 + r() * 0.25, flip: r() > 0.5 });
    }
    // the narrow side gets small things near the edge of the screen
    const rm = side < 0 ? size.w - pt.x : pt.x;
    if (rm > 62) {
      items.push({ p: small(), x: pt.x - side * (rm - 10 - r() * 16), y: pt.y + 6 + r() * 26, s: 1.05 + r() * 0.2, flip: r() > 0.5 });
    }
    if (rm > 120 && r() > 0.4) {
      items.push({ p: small(), x: pt.x - side * (rm - 40 - r() * 20), y: pt.y - 40 + r() * 12, s: 0.9 + r() * 0.2, flip: r() > 0.5 });
    }
  });
  items.sort((a, b) => a.y - b.y); // painter's order: farther (higher) first

  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      width={size.w}
      height={size.h}
      aria-hidden
    >
      <path
        d={all}
        fill="none"
        stroke="rgba(120,95,55,0.16)"
        strokeWidth={34}
        strokeLinecap="round"
      />
      <path
        d={all}
        fill="none"
        stroke="#efe2c6"
        strokeWidth={26}
        strokeLinecap="round"
      />
      <path
        d={all}
        fill="none"
        stroke="#fff8e8"
        strokeWidth={3}
        strokeDasharray="2 12"
        strokeLinecap="round"
        opacity={0.9}
      />
      {walked && (
        <path
          d={walked}
          fill="none"
          stroke="var(--color-sun)"
          strokeWidth={6}
          strokeDasharray="1 11"
          strokeLinecap="round"
        />
      )}
      {items.map((it, i) => (
        <g
          key={i}
          transform={`translate(${it.x} ${it.y}) scale(${it.flip ? -it.s : it.s} ${it.s})`}
        >
          <ellipse cx={0} cy={1} rx={14} ry={3.5} fill="rgba(40,50,30,0.13)" />
          <PropArt p={it.p} accent={accent} look={look} />
          {look.snow && <SnowCap p={it.p} />}
        </g>
      ))}
    </svg>
  );
}

/** Each prop is drawn standing on (0,0), about 40–60 units tall. */
type Look = { snow: boolean; autumn: boolean; night: boolean };

const LEAVES = { a: "#4e8f4a", b: "#5fa257", c: "#7cbb6b" };
const LEAVES_AUTUMN = { a: "#c4612b", b: "#d9862e", c: "#e8b04a" };

/** A little snow on top of the props that can hold it. */
function SnowCap({ p }: { p: Prop }) {
  const W = "#fbfdff";
  switch (p) {
    case "tree":
      return <path d="M-13 -48 Q0 -60 13 -48 Q8 -52 0 -52 Q-7 -52 -13 -48 Z M-20 -32 Q-12 -42 -2 -36 Q-12 -38 -20 -32 Z M4 -36 Q14 -44 21 -34 Q12 -39 4 -36 Z" fill={W} />;
    case "pine":
      return <path d="M0 -58 L7 -44 Q2 -46 0 -43 Q-3 -46 -7 -44 Z M-12 -30 Q-8 -33 -6 -30 L-10 -26 Z M12 -30 Q8 -33 6 -30 L10 -26 Z M-17 -11 Q-11 -15 -6 -12 Z M17 -11 Q11 -15 6 -12 Z" fill={W} />;
    case "bush":
      return <path d="M-8 -22 Q0 -27 8 -21 Q0 -24 -8 -22 Z M-16 -12 Q-11 -18 -4 -15 Q-11 -15 -16 -12 Z" fill={W} />;
    case "fence":
      return <path d="M-20 -18 h40 v-1.6 q-20 -3 -40 0 Z M-18.5 -22 h5 v-2 h-5 Z M-2.5 -22 h5 v-2 h-5 Z M13.5 -22 h5 v-2 h-5 Z" fill={W} />;
    case "hay":
      return <path d="M-15 -19 Q0 -25 15 -19 Q15 -21 11 -22 Q0 -24 -11 -22 Q-15 -21 -15 -19 Z" fill={W} />;
    case "wall":
      return <path d="M-24 -12 Q-20 -17 -12 -16 Q-4 -19 4 -16 Q14 -18 24 -14 V-12 Q14 -15 4 -13 Q-4 -16 -12 -13 Q-20 -14 -24 -11 Z" fill={W} />;
    case "cottage":
      return <path d="M-22 -18 Q-20 -32 0 -34 Q20 -32 22 -18 Q18 -27 0 -29 Q-18 -27 -22 -18 Z" fill={W} />;
    case "crate":
      return <rect x={-12} y={-24} width={24} height={3.5} rx={1.7} fill={W} />;
    case "cairn":
      return <ellipse cx={0} cy={-33.5} rx={5} ry={2} fill={W} />;
    case "rock":
      return <path d="M-8 -12 Q2 -17 10 -10 Q2 -13 -8 -12 Z" fill={W} />;
    default:
      return null;
  }
}

function PropArt({ p, accent, look }: { p: Prop; accent: string; look: Look }) {
  const L = look.autumn ? LEAVES_AUTUMN : LEAVES;
  switch (p) {
    case "tree":
      return (
        <g className="sway">
          <rect x={-3} y={-22} width={6} height={22} rx={2} fill="#7a5134" />
          <circle cx={-9} cy={-28} r={12} fill={L.a} />
          <circle cx={9} cy={-30} r={12} fill={L.a} />
          <circle cx={0} cy={-41} r={14} fill={L.b} />
          <circle cx={-4} cy={-46} r={5} fill={L.c} />
        </g>
      );
    case "pine":
      return (
        <g className="sway">
          <rect x={-2.5} y={-10} width={5} height={10} fill="#6b4a30" />
          <path
            d="M0 -58 L14 -30 H6 L18 -10 H-18 L-6 -30 H-14 Z"
            fill="#3f7a4f"
          />
          <path d="M0 -58 L14 -30 H6 L18 -10 H2 Z" fill="#336a43" />
        </g>
      );
    case "bush":
      return (
        <g>
          <circle cx={-8} cy={-8} r={9} fill="#5a9a52" />
          <circle cx={7} cy={-9} r={10} fill="#4e8f4a" />
          <circle cx={0} cy={-15} r={9} fill="#6aab5e" />
          <circle cx={-3} cy={-17} r={2} fill={accent} />
          <circle cx={8} cy={-12} r={2} fill={accent} />
        </g>
      );
    case "flowers":
      return (
        <g>
          {[-8, 0, 8].map((x, i) => (
            <g key={i}>
              <path
                d={`M${x} 0 V${-10 - i * 2}`}
                stroke="#4e8f4a"
                strokeWidth={1.6}
              />
              <circle
                cx={x}
                cy={-11 - i * 2}
                r={3.4}
                fill={i === 1 ? "#fff6e0" : accent}
              />
              <circle cx={x} cy={-11 - i * 2} r={1.2} fill="#f4b73c" />
            </g>
          ))}
        </g>
      );
    case "tuft":
      return (
        <path
          d="M-8 0 Q-7 -10 -10 -14 Q-4 -8 -2 0 Q0 -13 2 -17 Q3 -8 3 0 Q6 -9 10 -12 Q7 -5 8 0 Z"
          fill="#5c9b50"
        />
      );
    case "rock":
      return (
        <g>
          <path
            d="M-13 0 Q-14 -10 -5 -13 Q4 -16 11 -9 Q15 -4 13 0 Z"
            fill="#a19a8c"
          />
          <path
            d="M-6 -11 Q2 -14 8 -9"
            stroke="#c5bfb2"
            strokeWidth={2.4}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case "fence":
      return (
        <g>
          {[-16, 0, 16].map((x) => (
            <rect
              key={x}
              x={x - 2.5}
              y={-22}
              width={5}
              height={22}
              rx={1.5}
              fill="#9a6a43"
            />
          ))}
          <rect x={-20} y={-18} width={40} height={4} rx={1.5} fill="#b07c50" />
          <rect x={-20} y={-9} width={40} height={4} rx={1.5} fill="#b07c50" />
        </g>
      );
    case "hay":
      return (
        <g>
          <rect x={-15} y={-20} width={30} height={20} rx={4} fill="#e3b54e" />
          <path
            d="M-15 -13 H15 M-15 -6 H15"
            stroke="#c4922e"
            strokeWidth={1.6}
          />
          <path d="M-8 -20 V0 M8 -20 V0" stroke="#a8742a" strokeWidth={2.2} />
          <path
            d="M-12 -20 l2 -4 M-2 -20 l1 -5 M6 -20 l-1 -4"
            stroke="#e3b54e"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </g>
      );
    case "lamp":
      return (
        <g>
          <circle
            cx={0}
            cy={-50}
            r={look.night ? 22 : 13}
            fill="#f6c453"
            opacity={look.night ? 0.45 : 0.25}
            className="glow"
          />
          <rect x={-5} y={-3} width={10} height={3} rx={1} fill="#2f3640" />
          <rect x={-1.6} y={-44} width={3.2} height={41} fill="#2f3640" />
          <path
            d="M-6 -44 H6 L4 -56 H-4 Z"
            fill="#f8d57a"
            stroke="#2f3640"
            strokeWidth={1.6}
          />
          <path d="M-7 -56 H7 L0 -61 Z" fill="#2f3640" />
        </g>
      );
    case "crate":
      return (
        <g>
          <rect x={-12} y={-22} width={24} height={22} rx={2} fill="#b98552" />
          <path
            d="M-12 -22 L12 0 M12 -22 L-12 0"
            stroke="#946336"
            strokeWidth={2}
          />
          <rect
            x={-12}
            y={-22}
            width={24}
            height={22}
            rx={2}
            fill="none"
            stroke="#7d522c"
            strokeWidth={2}
          />
        </g>
      );
    case "thistle":
      return (
        <g>
          <path d="M0 0 V-16" stroke="#4f7d4a" strokeWidth={2} />
          <path
            d="M0 -6 L-8 -10 L-3 -8 M0 -9 L8 -13 L3 -10"
            stroke="#4f7d4a"
            strokeWidth={1.8}
            fill="none"
          />
          <ellipse cx={0} cy={-19} rx={5} ry={4.5} fill="#6c8f55" />
          <path
            d="M-5 -22 L-3 -30 L-1 -23 L1 -31 L2 -23 L4 -30 L5 -22 Z"
            fill="#8a5fb5"
          />
        </g>
      );
    case "cairn":
      return (
        <g>
          <ellipse cx={0} cy={-5} rx={15} ry={6} fill="#9b958a" />
          <ellipse cx={1} cy={-15} rx={11} ry={5.5} fill="#aea89c" />
          <ellipse cx={-1} cy={-24} rx={8} ry={4.5} fill="#9b958a" />
          <ellipse cx={0} cy={-31} rx={5} ry={3.5} fill="#bdb7ab" />
        </g>
      );
    case "sheep":
      return (
        <g>
          <rect x={-9} y={-8} width={3} height={8} rx={1} fill="#3b3a3a" />
          <rect x={5} y={-8} width={3} height={8} rx={1} fill="#3b3a3a" />
          <circle cx={-8} cy={-14} r={7} fill="#fbf8f1" />
          <circle cx={2} cy={-16} r={8} fill="#fbf8f1" />
          <circle cx={9} cy={-12} r={6} fill="#fbf8f1" />
          <circle cx={-2} cy={-10} r={7} fill="#f2ede2" />
          <ellipse cx={15} cy={-16} rx={4.5} ry={5.5} fill="#3b3a3a" />
          <circle cx={16.5} cy={-17} r={1} fill="#fff" />
        </g>
      );
    case "daffodil":
      return (
        <g>
          <path d="M0 0 V-18" stroke="#4e8f4a" strokeWidth={2} />
          <path
            d="M0 -2 Q-7 -10 -6 -16"
            stroke="#5c9b50"
            strokeWidth={2.4}
            fill="none"
          />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx={0}
              cy={-25}
              rx={3}
              ry={6}
              fill="#ffe27a"
              transform={`rotate(${a} 0 -20)`}
            />
          ))}
          <circle cx={0} cy={-20} r={3.6} fill="#f4a233" />
        </g>
      );
    case "wall":
      return (
        <g>
          <path
            d="M-24 0 V-12 Q-20 -16 -12 -15 Q-4 -18 4 -15 Q14 -17 24 -13 V0 Z"
            fill="#a8a294"
          />
          <path
            d="M-24 -6 H24 M-14 -12 V-6 M-2 -15 V-6 M10 -14 V-6 M-8 -6 V0 M6 -6 V0 M18 -6 V0"
            stroke="#8a8477"
            strokeWidth={1.4}
          />
        </g>
      );
    case "cottage":
      return (
        <g>
          <rect x={-18} y={-20} width={36} height={20} fill="#fbf6ea" />
          <path d="M-22 -18 Q-20 -32 0 -34 Q20 -32 22 -18 Z" fill="#c9a25b" />
          <rect x={-4} y={-11} width={8} height={11} rx={1} fill={accent} />
          <rect x={-14} y={-13} width={6} height={5} fill={look.night ? "#ffd56b" : "#7fa7bf"} />
          <rect x={8} y={-13} width={6} height={5} fill={look.night ? "#ffd56b" : "#7fa7bf"} />
        </g>
      );
    case "boat":
      return (
        <g className="bobbing">
          <path d="M-16 -8 H16 L11 0 H-11 Z" fill={accent} />
          <path d="M-16 -8 H16" stroke="#fff" strokeWidth={2} />
          <path d="M0 -8 V-34" stroke="#6b4a30" strokeWidth={2} />
          <path d="M1 -33 L14 -12 H1 Z" fill="#fbf8f1" />
        </g>
      );
    case "lighthouse":
      return (
        <g>
          <path d="M-8 0 L-5 -40 H5 L8 0 Z" fill="#fbf8f1" />
          <path
            d="M-7.2 -10 H7.2 L6.6 -18 H-6.6 Z M-5.9 -26 H5.9 L5.4 -33 H-5.4 Z"
            fill={accent}
          />
          <rect
            x={-5}
            y={-48}
            width={10}
            height={8}
            fill="#f8d57a"
            stroke="#3a3f47"
            strokeWidth={1.4}
          />
          <path d="M-7 -48 H7 L0 -55 Z" fill="#3a3f47" />
        </g>
      );
    case "postbox":
      return (
        <g>
          <rect x={-8} y={-30} width={16} height={30} rx={2} fill="#c8352c" />
          <path d="M-9 -30 Q0 -40 9 -30 Z" fill="#c8352c" />
          <rect x={-5} y={-22} width={10} height={2.4} rx={1} fill="#3a1f1c" />
          <rect x={-9} y={-3} width={18} height={3} fill="#8e231d" />
        </g>
      );
    case "cypress":
      return (
        <g className="sway">
          <path d="M-6 0 L-3 -26 H3 L6 0 Z" fill="#6b4a30" />
          <ellipse cx={0} cy={-38} rx={16} ry={14} fill="#4b7f55" />
          <path
            d="M-10 -32 V-18 M-3 -28 V-14 M7 -31 V-20"
            stroke="#9fb592"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>
      );
    case "lily":
      return (
        <g>
          <ellipse cx={0} cy={-3} rx={18} ry={5} fill="#7fb8c4" />
          <path d="M-9 -4 a5 2.6 0 1 0 8 0 L-5 -4 Z" fill="#4e8f4a" />
          <path d="M3 -3 a5 2.6 0 1 0 8 0 L7 -3 Z" fill="#5c9b50" />
          <circle cx={6} cy={-6} r={2.4} fill="#f6c6d6" />
        </g>
      );
    case "palm":
      return (
        <g className="sway">
          <path
            d="M-2 0 Q2 -24 6 -46"
            stroke="#93693f"
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
          />
          {[-150, -110, -60, -20, 20].map((a) => (
            <path
              key={a}
              d="M6 -46 q14 -4 24 6 q-12 -2 -24 -6"
              fill="#4e8f4a"
              transform={`rotate(${a + 90} 6 -46)`}
            />
          ))}
        </g>
      );
    case "cactus":
      return (
        <g>
          <rect
            x={-4.5}
            y={-34}
            width={9}
            height={34}
            rx={4.5}
            fill="#5c9b50"
          />
          <path
            d="M-4 -16 H-11 V-26"
            stroke="#5c9b50"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 -20 H10 V-28"
            stroke="#5c9b50"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={0} cy={-36} r={2.4} fill={accent} />
        </g>
      );
  }
}
