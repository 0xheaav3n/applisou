"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { RosetteDef } from "@/lib/engine/rosettes";

export { ROSETTES } from "@/lib/engine/rosettes";

export function Rosette({ r, won, size = 56, label }: { r: RosetteDef; won: boolean; size?: number; label?: string }) {
  const [a, b, c] = won ? r.colors : (["#d7cfbd", "#c4bba7", "#e4ddcd"] as const);
  const champion = r.days === 30;
  return (
    <svg viewBox="0 0 60 84" width={size} height={(size * 84) / 60} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {/* the two tails */}
      <path d="M22 40l-8 40 8-6 6 7 2-41Z" fill={won ? b : b} />
      <path d="M38 40l8 40-8-6-6 7-2-41Z" fill={won ? (champion ? c : a) : a} />
      {/* pleated ribbon ring */}
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i / 16) * Math.PI * 2;
        const col = champion ? [a, b, c][i % 3] : i % 2 ? a : c;
        return <ellipse key={i} cx={30 + Math.cos(t) * 17} cy={30 + Math.sin(t) * 17} rx="7" ry="9.5" transform={`rotate(${(t * 180) / Math.PI + 90} ${30 + Math.cos(t) * 17} ${30 + Math.sin(t) * 17})`} fill={col} />;
      })}
      <circle cx="30" cy="30" r="15" fill={won ? "#fffaf0" : "#f1ece0"} stroke={won ? b : "#c4bba7"} strokeWidth="2" />
      {/* a horseshoe in the middle */}
      <path d="M23.5 36c-2-3-2.5-6-2-9 1-5 5-8 8.5-8s7.5 3 8.5 8c.5 3 0 6-2 9" fill="none" stroke={won ? "#7a6a52" : "#c4bba7"} strokeWidth="3.4" strokeLinecap="round" />
      {won && [22.6, 37.4].map((x) => <circle key={x} cx={x} cy={29} r="0.9" fill="#fffaf0" />)}
    </svg>
  );
}

/** A rosette that swings on its pin. */
export function HangingRosette({ r, delay = 0, size = 34 }: { r: RosetteDef; delay?: number; size?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="block"
      style={{ transformOrigin: "50% 0%" }}
      initial={reduce ? { opacity: 0 } : { rotate: -24, opacity: 0, y: -8 }}
      animate={reduce ? { opacity: 1 } : { rotate: [-24, 14, -8, 4, 0], opacity: 1, y: 0 }}
      transition={{ duration: 1.4, delay, ease: "easeOut" }}
    >
      <Rosette r={r} won size={size} />
    </motion.span>
  );
}
