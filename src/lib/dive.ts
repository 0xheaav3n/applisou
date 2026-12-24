"use client";

import { useSyncExternalStore } from "react";

/**
 * "Dive into a stage": when Lisa opens a stop from the map, a circle of its landscape opens from
 * where she touched and fills the screen, then the stop's page takes over underneath.
 * The state lives outside React so the layer survives the change of page.
 */
export interface Dive {
  worldId: string;
  x: number;
  y: number;
  key: number;
}

let current: Dive | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function startDive(worldId: string, x: number, y: number) {
  current = { worldId, x, y, key: Date.now() };
  emit();
}

export function endDive() {
  current = null;
  emit();
}

export function useDive(): Dive | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => null,
  );
}

/** Whether the motion settings allow the dive (otherwise the page simply opens). */
export function diveAllowed() {
  if (typeof window === "undefined") return false;
  const rm = document.documentElement.dataset.reducedMotion;
  return !(rm === "true" || (rm !== "false" && window.matchMedia("(prefers-reduced-motion: reduce)").matches));
}
