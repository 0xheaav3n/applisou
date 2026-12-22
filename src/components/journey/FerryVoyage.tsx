"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Companion } from "@/components/Companion";
import type { CompanionStage } from "@/lib/engine/gamification";

/**
 * The ferry crossing at golden hour, built as paper planes stacked in depth: the sky and the
 * low sun, a pale far coast that barely moves, darker headlands, the sea with a path of glints,
 * the ferry, and dark blurred waves rushing past in front. Each plane is its own layer and only
 * its transform moves, so the phone's compositor does the work. The camera rolls with the swell.
 * At the end the picture dissolves into the sun (`flashAt`, in seconds).
 */

const SUN = { x: 30, y: 50 }; // % of the stage
const HORIZON = 53;

export function FerryVoyage({ stage, equipped, flashAt }: { stage: CompanionStage; equipped?: Record<string, string>; flashAt: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#2a2a4a]" aria-hidden>
      <div className={reduce ? "absolute inset-[-4%]" : "fv-cam-ferry absolute inset-[-4%]"}>
        {/* sky of the golden hour */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, #34407a 0%, #7a5f9e 24%, #e0806a 46%, #ffbf7a ${HORIZON - 2}%, #ffd79a ${HORIZON}%)` }} />
        {/* the low sun and its halo */}
        <div className="fv-pulse absolute rounded-full" style={{ left: `${SUN.x}%`, top: `${SUN.y}%`, width: 420, height: 420, transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(255,226,160,0.85) 0%, rgba(255,170,100,0.35) 22%, rgba(255,140,90,0.1) 48%, rgba(255,140,90,0) 70%)" }} />
        <div className="absolute rounded-full" style={{ left: `${SUN.x}%`, top: `${SUN.y}%`, width: 50, height: 50, transform: "translate(-50%,-50%)", background: "radial-gradient(circle, #fffef6 0%, #fff0c2 55%, #ffc97a 100%)", boxShadow: "0 0 30px 8px rgba(255,214,140,0.7)" }} />
        {/* light trails across the haze */}
        {[
          [SUN.y - 3.5, 0.5, 7, 0],
          [SUN.y - 0.6, 0.35, 5.5, -2],
          [SUN.y + 1.6, 0.6, 8.5, -4],
        ].map(([top, op, dur, delay], i) => (
          <div key={i} className="fv-trail absolute h-[2px] w-[70%] rounded-full" style={{ top: `${top}%`, left: "-10%", opacity: op, animationDuration: `${dur}s`, animationDelay: `${delay}s`, background: "linear-gradient(90deg, rgba(255,240,200,0), rgba(255,240,200,0.95), rgba(255,240,200,0))" }} />
        ))}
        {/* far coast: pale, close to the sky, almost still */}
        <Strip bottom={100 - HORIZON - 0.2} height={6} dur={80} opacity={0.85}>
          <path d="M0 80V40C60 30 110 22 170 30S270 44 330 34C380 20 440 14 500 26S610 40 680 30C730 24 770 32 800 40V80Z" fill="#bf8094" />
          <rect x="516" y="10" width="5" height="18" fill="#b77b86" />
          <rect x="514" y="8" width="9" height="4" fill="#ffe2a8" opacity="0.9" />
        </Strip>
        {/* headlands, darker and nearer, lit on their sunward side */}
        <Strip bottom={100 - HORIZON - 1} height={6.5} dur={38}>
          <path d="M40 80C70 58 120 50 170 62C190 68 205 74 220 80Z" fill="#6e5276" />
          <path d="M62 64C92 54 125 52 150 58" stroke="#ffb37a" strokeWidth="3" fill="none" opacity="0.7" strokeLinecap="round" />
          <path d="M330 80C350 70 372 66 392 72C402 75 410 78 416 80Z" fill="#6a4e73" />
          <path d="M520 80C548 56 585 40 630 46C668 52 700 68 726 80Z" fill="#5f4769" />
          <path d="M538 64C566 50 596 44 624 46" stroke="#ffb37a" strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />
          <rect x="610" y="42" width="9" height="7" fill="#f3d2b6" />
          <path d="M608 43l6.5-5 6.5 5Z" fill="#4a3654" />
        </Strip>
        {/* the sea, mirroring the sky */}
        <div className="absolute inset-x-0 bottom-0" style={{ top: `${HORIZON}%`, background: "linear-gradient(180deg, #f6ac78 0%, #b8708a 18%, #5a4a7c 46%, #262a4c 78%, #171b33 100%)" }} />
        <Glitter />
        <Strip bottom={30} height={10} dur={11} opacity={0.5}>
          {[30, 150, 290, 420, 560, 700].map((x, i) => (
            <path key={x} d={`M${x} ${14 + (i % 3) * 10}q14-6 28 0`} stroke="#ffd5b0" strokeWidth="2" fill="none" strokeLinecap="round" />
          ))}
        </Strip>
        {/* gulls */}
        <div className="fv-gull absolute left-0 top-[22%]">
          <svg width="44" height="18" viewBox="0 0 44 18">
            <g stroke="#2f2440" strokeWidth="1.8" fill="none" strokeLinecap="round">
              <path d="M2 10q5-6 10 0q5-6 10 0" />
              <path d="M26 4q4-4 8 0q4-4 8 0" />
            </g>
          </svg>
        </div>
        {/* the ferry, rolling on the swell, Come Back on deck */}
        <div className="absolute left-1/2 w-[290px] -translate-x-1/2" style={{ bottom: "33%" }}>
          <div className={reduce ? "relative" : "fv-bob relative"}>
            <Wake />
            <Ferry />
            <div className="absolute" style={{ left: 66, bottom: 70 }}>
              {/* Come Back's shadow on the deck, away from the sun */}
              <div className="absolute bottom-[4px] left-1/2 h-[10px] w-[70px] rounded-[50%]" style={{ transform: "translateX(-22%) skewX(-35deg)", background: "radial-gradient(closest-side, rgba(30,18,40,0.45), rgba(30,18,40,0))" }} />
              <Companion size={78} stage={stage} equipped={equipped} mood="happy" wind float={false} />
            </div>
          </div>
        </div>
        {/* near waves rushing past, dark and out of focus */}
        <Strip bottom={25} height={11} dur={3.4} blur={2.2}>
          <path d="M0 30C50 18 100 18 150 28S250 40 300 28S400 16 450 26S550 40 600 28S700 16 750 26S790 32 800 30V70H0Z" fill="#14172c" />
          <path d="M0 30C50 18 100 18 150 28S250 40 300 28S400 16 450 26S550 40 600 28S700 16 750 26S790 32 800 30" stroke="#ff9a62" strokeWidth="2.2" fill="none" opacity="0.55" />
        </Strip>
      </div>
      {/* the picture dissolves into the sun */}
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(circle at ${SUN.x}% ${SUN.y}%, #fffdf4 0%, #fff4dc 35%, rgba(255,240,210,0.92) 70%, rgba(255,240,210,0.85) 100%)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: flashAt, duration: 0.85, ease: [0.5, 0, 0.9, 0.6] }}
        />
      )}
    </div>
  );
}

/** A plane of the landscape that scrolls forever: two copies of an 800-wide tile, moved by half. */
function Strip({ bottom, height, dur, opacity = 1, blur, children }: { bottom: number; height: number; dur: number; opacity?: number; blur?: number; children: ReactNode }) {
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

/** A path of glints on the water under the sun (opacity only). */
function Glitter() {
  const rows = 16;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="fv-path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${SUN.x - 2} ${HORIZON}L${SUN.x + 2} ${HORIZON}L${SUN.x + 12} 68L${SUN.x - 12} 68Z`} fill="url(#fv-path)" opacity="0.38" />
      {Array.from({ length: rows }, (_, i) => {
        const t = (i + 0.5) / rows;
        const half = 2 + 11 * t;
        const y = HORIZON + 0.6 + t * 12;
        const jitter = (n: number) => ((Math.sin(i * 91.7 + n * 37.3) * 43758.55) % 1 + 1) % 1;
        return [-0.7, -0.25, 0.2, 0.62].map((k0, j) => {
          const k = k0 + (jitter(j) - 0.5) * 0.3;
          return (
          <rect
            key={`${i}-${j}`}
            className="fv-glint"
            x={SUN.x + half * k}
            y={y}
            width={1.2 + ((i + j) % 3) * 0.8 + t * 1.5}
            height={0.3 + t * 0.25}
            rx="0.15"
            fill="#fff4d6"
            style={{ animationDelay: `${-((i * 7 + j * 5) % 11) * 0.21}s` }}
          />
          );
        });
      })}
    </svg>
  );
}

function Wake() {
  return (
    <svg viewBox="0 0 120 30" className="fv-wake absolute -left-[88px] bottom-[2px] h-[30px] w-[120px]">
      <path d="M120 14C90 12 60 16 0 22" stroke="#ffe2c6" strokeWidth="2.4" fill="none" opacity="0.7" strokeLinecap="round" />
      <path d="M120 22C80 22 50 26 10 29" stroke="#ffe2c6" strokeWidth="1.6" fill="none" opacity="0.45" strokeLinecap="round" />
    </svg>
  );
}

/** The ferry, back-lit: dark hull, a warm rim on the side facing the sun, glowing portholes. */
function Ferry() {
  return (
    <svg viewBox="0 0 220 90" className="relative block h-auto w-full">
      <path d="M6 58H214L198 84H24Z" fill="#2b2840" />
      <path d="M6 58H130" stroke="#ff9e66" strokeWidth="1.6" opacity="0.85" />
      <rect x="10" y="54" width="200" height="6" fill="#b8443a" />
      <rect x="10" y="54" width="90" height="1.4" fill="#ffc08a" opacity="0.8" />
      <rect x="40" y="30" width="130" height="26" rx="3" fill="#f0dccb" />
      <rect x="120" y="30" width="50" height="26" fill="#5a3f5e" opacity="0.18" />
      <rect x="70" y="16" width="70" height="16" rx="2" fill="#e8d0bf" />
      <path d="M40 56V33Q40 30 43 30H118" stroke="#ffd09a" strokeWidth="1.8" fill="none" />
      <path d="M70 32V18Q70 16 72 16H112" stroke="#ffd09a" strokeWidth="1.5" fill="none" />
      {[48, 62, 76, 90, 104, 118, 132, 146, 158].map((x) => (
        <rect key={x} x={x} y="38" width="8" height="6" rx="1.5" fill="#ffd38a" opacity="0.9" />
      ))}
      {[78, 92, 106, 120].map((x) => (
        <rect key={x} x={x} y="20" width="9" height="6" rx="1.5" fill="#ffd38a" opacity="0.85" />
      ))}
      <rect x="150" y="2" width="14" height="16" fill="#b8443a" />
      <rect x="150" y="2" width="14" height="4" fill="#2b2840" />
      <rect x="150" y="6" width="2" height="12" fill="#ffb07a" opacity="0.8" />
      <path d="M60 30V8M60 8L84 16" stroke="#3a3350" strokeWidth="1.2" />
      {[64, 68, 72, 76, 80].map((x, i) => (
        <rect key={x} x={x} y={9.5 + i * 1.3} width="3" height="3" fill={["#e05a4a", "#f4b73c", "#3f9c66", "#4c8cd0", "#f4f0e6"][i]} />
      ))}
    </svg>
  );
}
