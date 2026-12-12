"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** A number that counts up to its value once, when it first appears. */
export function CountUp({ value, duration = 0.9, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce || value === 0) {
      el.textContent = String(value);
      return;
    }
    const c = animate(0, value, { duration, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [value, duration, reduce]);
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
