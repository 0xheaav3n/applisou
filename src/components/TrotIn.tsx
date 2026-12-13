"use client";

import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Come Back waits beside the next lesson. When that lesson changed since the last visit
 * (the learner finished one), he starts at the previous node and trots along to the new one.
 */
export function TrotIn({ worldId, lessonId, children }: { worldId: string; lessonId: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const [trotting, setTrotting] = useState(false);

  useLayoutEffect(() => {
    const key = `eo-trot-${worldId}`;
    const prev = localStorage.getItem(key);
    localStorage.setItem(key, lessonId);
    if (!prev || prev === lessonId || reduce) return;
    const from = document.querySelector(`[data-lesson="${prev}"] [data-node]`);
    const to = ref.current?.closest("li")?.querySelector("[data-node]");
    if (!from || !to) return;
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    controls.set({ x: a.left - b.left, y: a.top - b.top });
    to.scrollIntoView({ block: "center", behavior: "smooth" });
    setTrotting(true);
    void controls.start({ x: 0, y: 0, transition: { duration: 1.6, ease: "easeInOut", delay: 0.7 } }).then(() => setTrotting(false));
  }, [controls, lessonId, reduce, worldId]);

  return (
    <motion.div ref={ref} animate={controls}>
      <motion.div animate={trotting ? { y: [0, -7, 0] } : { y: 0 }} transition={trotting ? { duration: 0.28, repeat: Infinity } : { duration: 0.2 }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
