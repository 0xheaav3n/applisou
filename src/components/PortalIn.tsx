"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const KEY = "eo-portal";

/** Remembers where a lesson or exam was opened from, so the next screen can grow out of that spot. */
export function usePortalTaps() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="/lesson"], a[href^="/boss"]');
      if (!a) return;
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ x: Math.round(e.clientX), y: Math.round(e.clientY), t: Date.now() }));
      } catch {
        /* private mode: no transition, nothing else changes */
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

function takeOrigin(): { x: number; y: number } | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as { x: number; y: number; t: number };
    return Date.now() - o.t < 4000 ? o : null;
  } catch {
    return null;
  }
}

/** The lesson opens like a window growing from the node that was tapped. */
export function PortalIn({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [origin] = useState(takeOrigin);
  if (!origin || reduce) return <>{children}</>;
  const at = `${origin.x}px ${origin.y}px`;
  const r = Math.ceil(Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y))) + 40;
  return (
    <motion.div
      initial={{ clipPath: `circle(28px at ${at})` }}
      animate={{ clipPath: `circle(${r}px at ${at})`, transitionEnd: { clipPath: "none" } }}
      transition={{ duration: 0.6, ease: [0.45, 0, 0.2, 1] }}
      className="relative min-h-dvh"
    >
      {children}
    </motion.div>
  );
}
