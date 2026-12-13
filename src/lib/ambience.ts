"use client";

import { useSyncExternalStore } from "react";

/**
 * The real time of day and season on the learner's device, so the journey looks different at
 * breakfast, after work and late at night, and changes with the months. Purely visual.
 * For previews, `?ambience=night-winter` (any phase and/or season) overrides the clock.
 */

export type DayPhase = "dawn" | "day" | "dusk" | "night";
export type Season = "winter" | "spring" | "summer" | "autumn";
export interface Ambience {
  phase: DayPhase;
  season: Season;
}

export function dayPhase(d: Date): DayPhase {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h >= 5.5 && h < 8.5) return "dawn";
  if (h >= 8.5 && h < 17) return "day";
  if (h >= 17 && h < 20.5) return "dusk";
  return "night";
}

export function seasonOf(d: Date): Season {
  const m = d.getMonth();
  return m <= 1 || m === 11 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
}

const PHASES: DayPhase[] = ["dawn", "day", "dusk", "night"];
const SEASONS: Season[] = ["winter", "spring", "summer", "autumn"];

function compute(): string {
  const now = new Date();
  let phase = dayPhase(now);
  let season = seasonOf(now);
  const o = new URLSearchParams(window.location.search).get("ambience");
  if (o)
    for (const part of o.split("-")) {
      if ((PHASES as string[]).includes(part)) phase = part as DayPhase;
      if ((SEASONS as string[]).includes(part)) season = part as Season;
    }
  return `${phase}|${season}`;
}

function subscribe(cb: () => void) {
  const t = window.setInterval(cb, 60_000);
  return () => window.clearInterval(t);
}

export function useAmbience(): Ambience {
  const key = useSyncExternalStore(subscribe, compute, () => "day|summer");
  const [phase, season] = key.split("|") as [DayPhase, Season];
  return { phase, season };
}

/** Stops where it never snows. */
export const NO_SNOW = new Set(["w4", "w5"]);
