"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";

const noopSubscribe = () => () => {};

/** Reads a browser-only value (feature detection…) without a setState-in-effect round trip. */
export function useClientValue<T extends string | number | boolean | null>(get: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, get, () => serverValue);
}

/* A shared clock that ticks every 30 s (due reviews, greetings…). */
let now = Date.now();
const subs = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
function subscribeNow(cb: () => void) {
  subs.add(cb);
  now = Date.now();
  if (!timer)
    timer = setInterval(() => {
      now = Date.now();
      subs.forEach((f) => f());
    }, 30_000);
  return () => {
    subs.delete(cb);
    if (!subs.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
export function useNow(): number {
  return useSyncExternalStore(subscribeNow, () => now, () => 0);
}

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}
export function useOnline(): boolean {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}

/**
 * Pauses the CSS animations inside an element while it is off screen (adds `anim-off`).
 * Scenes further down a list, or hidden behind another page, then cost nothing.
 */
export function usePauseOffscreen(ref: RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("anim-off", !e.isIntersecting), { rootMargin: "60px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
