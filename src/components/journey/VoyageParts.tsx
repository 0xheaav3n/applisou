"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Pieces shared by the three legs of the journey (ferry, train, plane). Every moving piece is
 * its own layer and only its transform or opacity changes, so the phone's compositor does the
 * work; blurs are static CSS filters on layers that only translate.
 */

/** A plane of the landscape that scrolls forever: two copies of an 800-wide tile, moved by half. */
export function Strip({ bottom, height, dur, opacity = 1, blur, children }: { bottom: number; height: number; dur: number; opacity?: number; blur?: number; children: ReactNode }) {
  const tile = (
    <svg viewBox="0 0 800 80" preserveAspectRatio="none" className="h-full w-[250vw] max-w-none shrink-0">
      {children}
    </svg>
  );
  return (
    <div className="absolute inset-x-0 overflow-hidden" style={{ bottom: `${bottom}%`, height: `${height}%`, opacity, filter: blur ? `blur(${blur}px)` : undefined }}>
      <div className="fv-scroll flex h-full w-max" style={{ animationDuration: `${dur}s` }}>
        {tile}
        {tile}
      </div>
    </div>
  );
}

/** The low sun: a halo that breathes (opacity) and a bright disc. Position in % of the stage. */
export function LowSunDisc({ x, y, size = 50 }: { x: number; y: number; size?: number }) {
  return (
    <>
      <div className="fv-pulse absolute rounded-full" style={{ left: `${x}%`, top: `${y}%`, width: size * 8.4, height: size * 8.4, transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(255,226,160,0.85) 0%, rgba(255,170,100,0.35) 22%, rgba(255,140,90,0.1) 48%, rgba(255,140,90,0) 70%)" }} />
      <div className="absolute rounded-full" style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, transform: "translate(-50%,-50%)", background: "radial-gradient(circle, #fffef6 0%, #fff0c2 55%, #ffc97a 100%)", boxShadow: "0 0 30px 8px rgba(255,214,140,0.7)" }} />
    </>
  );
}

/** Streaks of light drifting across the haze at the sun's height. */
export function LightTrails({ y }: { y: number }) {
  return (
    <>
      {[
        [y - 3.5, 0.5, 7, 0],
        [y - 0.6, 0.35, 5.5, -2],
        [y + 1.6, 0.6, 8.5, -4],
      ].map(([top, op, dur, delay], i) => (
        <div key={i} className="fv-trail absolute h-[2px] w-[70%] rounded-full" style={{ top: `${top}%`, left: "-10%", opacity: op, animationDuration: `${dur}s`, animationDelay: `${delay}s`, background: "linear-gradient(90deg, rgba(255,240,200,0), rgba(255,240,200,0.95), rgba(255,240,200,0))" }} />
      ))}
    </>
  );
}

/** At the end of the leg, the picture dissolves into the sun (`at`, in seconds). */
export function SunFlash({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ background: `radial-gradient(circle at ${x}% ${y}%, #fffdf4 0%, #fff4dc 35%, rgba(255,240,210,0.92) 70%, rgba(255,240,210,0.85) 100%)` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: at, duration: 0.85, ease: [0.5, 0, 0.9, 0.6] }}
    />
  );
}

/** Two gulls (or swifts) crossing the sky. */
export function Birds({ top, color = "#2f2440" }: { top: string; color?: string }) {
  return (
    <div className="fv-gull absolute left-0" style={{ top }}>
      <svg width="44" height="18" viewBox="0 0 44 18">
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path d="M2 10q5-6 10 0q5-6 10 0" />
          <path d="M26 4q4-4 8 0q4-4 8 0" />
        </g>
      </svg>
    </div>
  );
}
