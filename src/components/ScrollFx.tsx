"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

/**
 * Scroll-linked effects are kept for computers. On touch screens the cards and pictures stay still:
 * iPhone scrolls on its own thread and scroll-driven redraws of large drawings lag behind it.
 */
export function useTouch() {
  const [touch] = useState(() => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches);
  return touch;
}

/** A card that settles into place as it scrolls into view: it grows from 94 % and comes into focus. */
export function ScrollCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const touch = useTouch();
  const reduce = reduceMotion || touch;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 62%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [26, 0]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { scale, opacity, y, transformOrigin: "50% 0%" }}>
      {children}
    </motion.div>
  );
}

/** The picture drifts inside its frame while the page scrolls: a window onto a deeper landscape. */
export function ParallaxMedia({ children, className, amount = 18 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const touch = useTouch();
  const reduce = reduceMotion || touch;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? "relative"}`}>
      <motion.div className="absolute -inset-y-6 inset-x-0" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
