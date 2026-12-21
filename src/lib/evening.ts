"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useAmbience } from "@/lib/ambience";

/**
 * Evening light: after dusk the interface switches to warmer, softer paper tones so it is
 * gentler on the eyes. A device-only preference (no sync), on by default.
 */
const KEY = "eo-evening";
const EVT = "eo:evening";

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useEveningPref(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, read, () => true);
  const set = (v: boolean) => {
    try {
      localStorage.setItem(KEY, v ? "on" : "off");
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
    window.dispatchEvent(new Event(EVT));
  };
  return [on, set];
}

/** Applies the evening palette to the document while it is dusk or night (and the learner wants it). */
export function useEveningTheme() {
  const { phase } = useAmbience();
  const [on] = useEveningPref();
  const evening = on && (phase === "dusk" || phase === "night");
  useEffect(() => {
    document.documentElement.dataset.evening = evening ? "on" : "off";
    const paint = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#1b1a17" : evening ? "#f1e2c6" : "#fbf5ea");
    };
    paint();
    document.documentElement.addEventListener("eo:theme-light", paint);
    return () => document.documentElement.removeEventListener("eo:theme-light", paint);
  }, [evening]);
}
