"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const SEEN_KEY = "eo-stamps-seen";

/**
 * Stops whose stamp Lisa has not seen yet. They get the full "coup de tampon" once,
 * then are remembered on this device (display only, nothing about progress is stored here).
 */
export function useFreshStamps(passed: string[]): Set<string> {
  const [fresh] = useState(() => {
    try {
      const seen = new Set<string>(JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]"));
      return new Set(passed.filter((id) => !seen.has(id)));
    } catch {
      return new Set<string>();
    }
  });
  const key = passed.join(",");
  useEffect(() => {
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(key ? key.split(",") : []));
    } catch {
      /* private mode: the stamps simply animate again next time */
    }
  }, [key]);
  return fresh;
}

/** A rubber stamp comes down, presses the ink onto the page and lifts away. */
export function StampPress({ fresh, delay = 0, color, children }: { fresh: boolean; delay?: number; color: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  if (!fresh || reduce) return <>{children}</>;
  const t = delay + 0.42;
  return (
    <motion.span className="relative inline-grid place-items-center" animate={{ y: [0, 0, 2, 0], rotate: [0, 0, -1.5, 0] }} transition={{ duration: 0.3, delay: t, times: [0, 0.01, 0.4, 1] }}>
      <motion.span className="inline-grid" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: t, duration: 0.14 }}>
        {children}
      </motion.span>
      {/* splashes of ink around the print */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 + 0.4;
        return (
          <motion.span
            key={i}
            aria-hidden
            className="absolute h-1.5 w-1.5 rounded-full"
            style={{ background: color }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 0.8, 0], x: Math.cos(a) * 54, y: Math.sin(a) * 54, scale: [1, 0.6] }}
            transition={{ delay: t, duration: 0.55, ease: "easeOut" }}
          />
        );
      })}
      {/* the rubber stamp itself */}
      <motion.svg
        viewBox="0 0 60 80"
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 w-[58px] -translate-x-1/2"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: [-90, -12, 6, 6, -110], opacity: [0, 1, 1, 1, 0] }}
        transition={{ delay, duration: 1.15, times: [0, 0.32, 0.4, 0.55, 1], ease: "easeInOut" }}
      >
        <ellipse cx="30" cy="14" rx="13" ry="12" fill="#8a5a2b" />
        <ellipse cx="26" cy="10" rx="5" ry="4" fill="#b07a44" />
        <rect x="25" y="22" width="10" height="26" rx="3" fill="#7a4e24" />
        <rect x="6" y="46" width="48" height="12" rx="3" fill="#5e3a1c" />
        <rect x="9" y="58" width="42" height="8" rx="2" fill={color} />
      </motion.svg>
    </motion.span>
  );
}
