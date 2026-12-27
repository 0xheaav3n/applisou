"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { WORLD_BY_ID } from "@/content";
import { usePauseOffscreen } from "@/lib/hooks";
import { BACKLIGHT, Bloom, Grade, LightCtx, LightDefs, makeLight, mix, useLight, useLightPhase } from "./SceneLight";
import { DepthCtx, RG, seeded, type SceneProps } from "./scenes/kit";
import { Belfast } from "./scenes/Belfast";
import { PictureLife } from "./scenes/PictureLife";
import { useAmbience } from "@/lib/ambience";
import { Brittany } from "./scenes/Brittany";
import { Gilford } from "./scenes/Gilford";
import { Ireland } from "./scenes/Ireland";
import { Cork } from "./scenes/Cork";
import { Wales } from "./scenes/Wales";
import { Cornwall } from "./scenes/Cornwall";
import { London } from "./scenes/London";
import { Scotland } from "./scenes/Scotland";
import { Louisiana } from "./scenes/Louisiana";
import { California } from "./scenes/California";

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
type ArtProps = Parameters<typeof SceneArt>[0];

/**
 * With `lazy`, the scene is only drawn when it comes near the screen (a plain sky stands in
 * until then): long lists of stops open at once instead of drawing eleven landscapes.
 */
export function WorldScene({ lazy, ...props }: ArtProps & { lazy?: boolean }) {
  if (!lazy) return <SceneArt {...props} />;
  return <LazyScene {...props} />;
}

function LazyScene(props: ArtProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (near) return <SceneArt {...props} />;
  const sky = WORLD_BY_ID[props.worldId]?.palette.sky ?? "#E8EBD5";
  return (
    <svg ref={ref} viewBox="0 0 320 160" className={props.className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="160" fill={sky} opacity={props.locked ? 0.5 : 1} />
    </svg>
  );
}

function SceneArt({
  worldId,
  className,
  locked,
  animated = true,
  enter = false,
  depth = false,
  parallax = false,
  clock = false,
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
  /** light of the real hour (home): no evening light forced on the stops that usually have it */
  clock?: boolean;
}) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (k: string) => `${k}-${raw}`;
  const ref = useRef<SVGSVGElement>(null);
  useParallax(ref, parallax && !locked);
  usePauseOffscreen(ref);
  const Scene = SCENES[worldId];
  const picture = SCENE_PICTURES[worldId];
  const hour = useAmbience().phase;
  const tint = !picture || locked ? null : hour === "night" ? "night" : clock && hour !== "day" ? hour : null;
  const rich = depth && !locked;
  const cls = [className, animated && !locked ? "scene-live" : "", enter && !locked ? "scene-enter" : "", rich ? "scene-deep" : ""].filter(Boolean).join(" ");
  const haze = WORLD_BY_ID[worldId]?.palette.sky ?? "#E8EBD5";
  const phase = useLightPhase(rich);
  const light = locked ? null : makeLight(worldId, phase, rich, g, clock);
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
        {picture ? (
          <>
            <image href={picture} x="0" y="0" width="320" height="160" preserveAspectRatio="xMidYMid slice" />
            {/* the painted picture follows the real hour: night everywhere, dawn and dusk on the home screen */}
            {/* at night the colours fade first, so the golden sunlight on the water turns to silver moonlight */}
            {tint === "night" && <rect width="320" height="160" fill="#808080" opacity="0.5" style={{ mixBlendMode: "saturation" }} />}
            {tint && <rect width="320" height="160" fill={PICTURE_TINT[tint].fill} opacity={PICTURE_TINT[tint].opacity} style={{ mixBlendMode: "multiply" }} />}
            {!locked && <PictureLife worldId={worldId} g={g} night={tint === "night"} />}
          </>
        ) : (
          <DepthCtx.Provider value={{ on: rich, cut: `url(#${g("cut")})`, far: rich && light ? `url(#${g("far")})` : undefined, air: light ? `url(#${g("air")})` : undefined, haze }}>
            {Scene && <Scene g={g} />}
          </DepthCtx.Provider>
        )}
        {/* Gilford places its own grade and bloom around the river glints */}
        {worldId !== "gilford" && !picture && (
          <>
            <Grade />
            <Bloom />
          </>
        )}
        {rich && <Motes worldId={worldId} />}
        {rich && !picture && <Foreground worldId={worldId} />}
      </LightCtx.Provider>
      <Grain g={g} />
    </svg>
  );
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
    // On phones and tablets the planes stay still while scrolling: moving them redraws the whole
    // scene (with its shadows and haze) at every frame, which makes the scenery lag behind on iPhone.
    const touch = window.matchMedia("(hover: none)").matches;
    if (touch) return;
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

/** Stops whose landscape is a painted picture (public/scenes) rather than drawn shapes. */
const SCENE_PICTURES: Record<string, string> = {
  bretagne: "/scenes/bretagne.webp",
  gilford: "/scenes/gilford.webp",
  belfast: "/scenes/belfast.webp",
  w1: "/scenes/w1.webp",
  cork: "/scenes/cork.webp",
  wales: "/scenes/wales.webp",
  w2: "/scenes/w2.webp",
  w3: "/scenes/w3.webp",
  scotland: "/scenes/scotland.webp",
  w4: "/scenes/w4.webp",
  w5: "/scenes/w5.webp",
};

const PICTURE_TINT: Record<string, { fill: string; opacity: number }> = {
  dawn: { fill: "#F2B48E", opacity: 0.35 },
  dusk: { fill: "#B0608A", opacity: 0.4 },
  night: { fill: "#1B2650", opacity: 0.62 },
};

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
