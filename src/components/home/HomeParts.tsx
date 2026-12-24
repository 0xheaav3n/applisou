"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useTouch } from "@/components/ScrollFx";
import Link from "next/link";
import type { ReactNode } from "react";
import type { World } from "@/content/schema";
import { SkyTint } from "@/components/Ambience";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/components/ui/primitives";
import { WorldScene } from "@/components/WorldScene";
import { useAmbience, type DayPhase } from "@/lib/ambience";
import { update } from "@/lib/state/store";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** The home diorama: the current stop, in depth, with the weather of the day. It sinks and fades as you scroll. */
export function HomeHero({ worldId, children }: { worldId: string; children: ReactNode }) {
  const ambience = useAmbience();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 90]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.08]);
  const fade = useTransform(scrollY, [0, 260], [1, 0]);
  // on touch screens the picture scrolls with the page: scaling it at every frame makes iPhone redraw it
  const touch = useTouch();
  return (
    <section className="relative h-[min(62vh,480px)] min-h-[400px] overflow-hidden" aria-label="Étape en cours">
      <motion.div style={touch ? undefined : { y, scale }} className="absolute inset-0 origin-bottom">
        <WorldScene worldId={worldId} enter depth parallax clock className="absolute inset-0 h-full w-full" />
        <SkyTint ambience={ambience} worldId={worldId} />
        <HourLayer phase={ambience.phase} />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(24,22,30,0.3)] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[rgba(22,24,30,0.82)] via-[rgba(22,24,30,0.55)] to-transparent" />
      <motion.div style={{ opacity: fade }} className="absolute inset-0">
        {children}
      </motion.div>
    </section>
  );
}

/**
 * The hour on the home picture: morning mist that lifts off the land and a cool dawn light;
 * at night a deeper blue. (Stars, fireflies and the sun's colour come from the scene and SkyTint.)
 */
function HourLayer({ phase }: { phase: DayPhase }) {
  if (phase === "dawn")
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(214,226,255,0.30),rgba(255,214,222,0.16)_45%,rgba(255,255,255,0)_70%)]" />
        <div className="hour-mist absolute -left-1/4 top-[44%] h-[18%] w-[150%] bg-[radial-gradient(closest-side,rgba(250,248,255,0.72),rgba(250,248,255,0))]" />
        <div className="hour-mist hour-mist-2 absolute -left-1/3 top-[56%] h-[16%] w-[160%] bg-[radial-gradient(closest-side,rgba(250,248,255,0.6),rgba(250,248,255,0))]" />
      </div>
    );
  if (phase === "night") return <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,16,48,0.28),rgba(10,16,48,0.08)_60%,rgba(10,16,48,0))]" aria-hidden />;
  return null;
}

/** Greeting, then the name written letter by letter. */
export function HeroTitle({ greeting, name }: { greeting: string; name: string }) {
  return (
    <div className="pointer-events-none absolute bottom-[124px] left-5 right-40 isolate text-paper">
      {/* a soft shade behind the words, so they stay readable whatever the light of the hour */}
      <div aria-hidden className="absolute -bottom-4 -left-12 -right-20 -top-16 -z-10 bg-[radial-gradient(closest-side,rgba(22,24,30,0.8),rgba(22,24,30,0.6)_55%,rgba(22,24,30,0)_100%)]" />
      <motion.p className="text-[15px] font-semibold text-paper" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.55, ease: EASE }}>
        {greeting},
      </motion.p>
      <h1 className="relative truncate text-[44px] font-bold leading-[1.02] text-paper drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]" aria-label={name}>
        {Array.from(name).map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block"
            initial={{ opacity: 0, y: 22, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 22, delay: 0.65 + i * 0.045 }}
          >
            {ch === " " ? "\u00a0" : ch}
          </motion.span>
        ))}
        {/* a warm highlight sweeping across the name, drawn on a still copy laid over the letters */}
        <span aria-hidden className="text-sweep pointer-events-none absolute inset-0 truncate">
          {name}
        </span>
      </h1>
    </div>
  );
}

/** Streak, coins and level: they drop in one after the other. */
/** Music and nature sounds on or off, right from the poster. */
export function SoundToggle({ on }: { on: boolean }) {
  return (
    <motion.button
      type="button"
      aria-pressed={on}
      aria-label={on ? "Couper la musique et l'ambiance" : "Activer la musique et l'ambiance"}
      onClick={() => update((s) => void (s.settings.music = !on), { skipAchievements: true })}
      className="glass grid h-10 w-10 place-items-center rounded-full text-ink transition-transform active:scale-90"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 }}
    >
      <Icon name={on ? "volume" : "volumeOff"} size={19} />
    </motion.button>
  );
}

export function HudPill({ i, href, label, className, coin, children }: { i: number; href: string; label: string; className?: string; coin?: boolean; children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 24, delay: 0.25 + i * 0.08 }}>
      <Link data-coin-target={coin ? "" : undefined} href={href} aria-label={label} className={cx("glass tabular flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[16px] font-extrabold transition-transform active:scale-95", className)}>
        {children}
      </Link>
    </motion.div>
  );
}

/** The lessons of the stop as stepping stones; the next one glows. */
export function LessonTrail({ done, total, label }: { done: number; total: number; label: string }) {
  const n = Math.min(total, 12);
  const lit = Math.round((done / Math.max(1, total)) * n);
  return (
    <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="mt-1.5 flex items-center gap-[5px]">
      {Array.from({ length: n }, (_, i) => (
        <motion.span
          key={i}
          className={cx("relative block h-2 rounded-full", i < lit ? "w-3.5 bg-sun" : i === lit ? "w-2 bg-paper" : "w-2 bg-paper/35")}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 22, delay: 1.2 + i * 0.04 }}
        >
          {i === lit && <span className="ping-soft absolute inset-0 rounded-full bg-paper" aria-hidden />}
        </motion.span>
      ))}
    </span>
  );
}

/** Today's minutes as a ring that fills up. */
export function MinuteRing({ minutes, goal }: { minutes: number; goal: number }) {
  const p = Math.min(1, minutes / Math.max(1, goal));
  return (
    <span className="relative grid h-[70px] w-[70px] place-items-center">
      <svg viewBox="0 0 70 70" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="35" cy="35" r="30" fill="none" stroke="rgba(255,253,248,0.18)" strokeWidth="6" />
        <motion.circle
          cx="35"
          cy="35"
          r="30"
          fill="none"
          stroke="var(--color-sun)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: p }}
          transition={{ duration: 1.1, delay: 0.8, ease: [0.3, 0.7, 0.2, 1] }}
        />
      </svg>
      <CountUp value={minutes} className="tabular text-[26px] font-black leading-none" />
    </span>
  );
}

/** A faint guilloche, like the security print of a real ticket. */
export function TicketTexture() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]" preserveAspectRatio="none" viewBox="0 0 300 200">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M-10 ${30 + i * 18} C 40 ${10 + i * 18}, 80 ${50 + i * 18}, 130 ${30 + i * 18} S 220 ${10 + i * 18}, 310 ${30 + i * 18}`} fill="none" stroke="#fffdf8" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

/** Fades and rises into place the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.5, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/** A glimpse of the next stop: a postcard still in its envelope. */
export function NextStop({ world, requirement }: { world: World; requirement: string | null }) {
  return (
    <Link href="/adventure" className="edge edge-line press mt-4 flex items-stretch overflow-hidden rounded-[var(--radius-card)] border-2 border-line bg-paper" aria-label={`Prochaine escale : ${world.region}. Voir la carte du voyage`}>
      <span className="relative w-[112px] shrink-0 overflow-hidden">
        <WorldScene worldId={world.id} animated={false} className="absolute inset-0 h-full w-full" />
        <span className="absolute inset-0 bg-[linear-gradient(90deg,transparent_60%,rgba(255,253,248,0.9))]" />
        {requirement && (
          <span className="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-paper/90 text-muted shadow-sm">
            <Icon name="lock" size={14} strokeWidth={2.4} />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1 p-3.5 pl-2">
        <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">Prochaine escale</span>
        <span className="mt-0.5 block truncate font-display text-[19px] font-bold leading-tight">{world.region}</span>
        <span className="mt-1 line-clamp-2 block text-[12.5px] leading-snug text-muted">{requirement ?? `${world.country}, niveau ${world.cefr} : c'est ouvert, en route !`}</span>
      </span>
      <span className="grid w-9 shrink-0 place-items-center text-faint">
        <Icon name="right" size={18} />
      </span>
    </Link>
  );
}

/** The game's mark: a compass rose whose needle swings to the next stop, and the name. */
export function Wordmark() {
  return (
    <motion.div className="pointer-events-none flex items-center gap-1.5 text-paper" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2, ease: EASE }} aria-hidden>
      <svg viewBox="0 0 32 32" width="30" height="30" className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]">
        <circle cx="16" cy="16" r="14" fill="rgba(255,253,248,0.16)" stroke="#FFF8EC" strokeWidth="1.6" />
        <path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3" stroke="#FFF8EC" strokeWidth="1.6" strokeLinecap="round" />
        <motion.g style={{ originX: "16px", originY: "16px" }} initial={{ rotate: -140 }} animate={{ rotate: 35 }} transition={{ type: "spring", stiffness: 60, damping: 7, delay: 0.5 }}>
          <path d="M16 6.5 19 16h-6Z" fill="#F4B73C" />
          <path d="M16 25.5 13 16h6Z" fill="#FFF8EC" />
          <circle cx="16" cy="16" r="1.8" fill="#2A2925" />
        </motion.g>
      </svg>
      <span className="leading-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]">
        <span className="block text-[8.5px] font-extrabold uppercase tracking-[0.24em] opacity-85">Le voyage de</span>
        <span className="block font-display text-[17px] font-bold italic">Lisa</span>
      </span>
    </motion.div>
  );
}
