"use client";

import { useReducedMotion } from "framer-motion";
import { Companion } from "@/components/Companion";
import type { CompanionStage } from "@/lib/engine/gamification";
import { LightTrails, LowSunDisc, Strip, SunFlash } from "./VoyageParts";

/**
 * The flight, from the cabin: through the window, a sea of clouds at golden hour. The far cloud
 * layer barely moves, puffs slide past, wisps rush across the glass out of focus, and the plane's
 * own shadow runs on the cloud tops below. When the plane banks, the horizon tilts in the window.
 * Come Back sits by the window in the warm light, his shadow on the cabin wall. At the end the
 * picture dissolves into the sun.
 */

const SUN = { x: 34, y: 44 }; // % of the window

export function PlaneVoyage({ stage, equipped, flashAt }: { stage: CompanionStage; equipped?: Record<string, string>; flashAt: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden style={{ background: "linear-gradient(160deg, #5a4256 0%, #8a5f5c 45%, #3a2c3e 100%)" }}>
      <div className={reduce ? "absolute inset-0" : "fv-cabin absolute inset-0"}>
        {/* cabin wall, lit by the window */}
        <div className="absolute left-1/2 top-[8%] h-[62%] w-[95%] -translate-x-1/2 rounded-[44px]" style={{ background: "radial-gradient(ellipse at 45% 40%, #f2c9a2 0%, #c98d78 45%, #6e4c5a 100%)" }} />
        {/* the window */}
        <div className="absolute left-1/2 top-[12%] h-[46%] w-[66%] max-w-[300px] -translate-x-1/2 overflow-hidden rounded-[46%/32%]" style={{ boxShadow: "inset 0 0 0 7px #e9d6c4, inset 0 0 0 9px #b48e7e, inset 0 6px 18px 10px rgba(40,20,30,0.45)" }}>
          <div className={reduce ? "absolute inset-[-25%]" : "fv-bank absolute inset-[-25%]"}>
            {/* the sky above the clouds */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #33407c 0%, #7a63a4 26%, #e98e72 44%, #ffc884 52%, #ffe1aa 56%)" }} />
            <LowSunDisc x={SUN.x} y={SUN.y} size={40} />
            <LightTrails y={SUN.y} />
            {/* the far cloud sea, flat and pale, almost still */}
            <Strip bottom={36} height={10} dur={70} opacity={0.95}>
              <path d="M0 80V40C40 30 80 34 120 30S200 22 260 30 360 38 420 28 540 22 600 30 720 36 800 32V80Z" fill="#f4b49a" />
              <path d="M0 44C60 34 120 36 180 32" stroke="#ffe6bc" strokeWidth="3" fill="none" opacity="0.7" />
            </Strip>
            <div className="absolute inset-x-0 bottom-0" style={{ top: "62%", background: "linear-gradient(180deg, #f0a891 0%, #c87c8a 40%, #7d5a86 100%)" }} />
            {/* the plane's shadow running on the cloud tops, away from the sun */}
            <div className={reduce ? "absolute" : "fv-shadow absolute"} style={{ left: "58%", top: "70%" }}>
              <svg width="70" height="26" viewBox="0 0 70 26" style={{ filter: "blur(2px)" }}>
                <path d="M2 13 64 10Q70 13 64 16ZM28 12 40 0h6l-6 12ZM28 14l12 12h6l-6-12ZM6 13l-4-7h4l6 7Z" fill="#4a2c4a" opacity="0.45" />
              </svg>
            </div>
            {/* puffs of cloud sliding past */}
            <Strip bottom={24} height={14} dur={16}>
              {[60, 260, 470, 660].map((x, i) => (
                <g key={x}>
                  <path d={`M${x - 60} 80C${x - 56} 52 ${x - 30} 40 ${x - 8} 50 ${x + 4} 28 ${x + 40} 26 ${x + 52} 48 ${x + 70} 42 ${x + 86} 60 ${x + 90} 80Z`} fill={i % 2 ? "#e99a8c" : "#f3ae96"} />
                  <path d={`M${x - 8} 50C${x + 4} 28 ${x + 40} 26 ${x + 52} 48`} stroke="#ffe2b6" strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
                </g>
              ))}
            </Strip>
          </div>
          {/* the wing, part of the plane: it does not tilt with the horizon */}
          <svg viewBox="0 0 200 120" className="absolute bottom-[-2%] right-[-6%] w-[78%]">
            <path d="M200 70 40 104Q30 106 34 100L200 40Z" fill="#3a3046" />
            <path d="M200 40 34 100" stroke="#ffc58e" strokeWidth="2.6" opacity="0.9" />
            <path d="M200 58 70 98" stroke="#2a2236" strokeWidth="1.2" />
            <circle cx="46" cy="99" r="2.4" fill="#ff6b5a" className="fv-pulse" />
          </svg>
          {/* wisps rushing across the glass, out of focus */}
          <Strip bottom={30} height={26} dur={2.4} blur={4} opacity={0.75}>
            <path d="M80 50C140 30 220 34 280 46 220 58 150 62 80 50ZM520 34C580 20 660 22 720 32 660 44 580 46 520 34Z" fill="#fff0e2" />
          </Strip>
          {/* glare on the glass */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(125deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.08) 100%)" }} />
        </div>
        {/* Come Back by the window, his shadow on the wall away from the light */}
        <div className="absolute left-[8%] top-[44%]">
          <div className="absolute left-[46px] top-[30px] h-[110px] w-[120px] rounded-[50%]" style={{ background: "radial-gradient(closest-side, rgba(40,18,34,0.42), rgba(40,18,34,0))", transform: "skewX(-14deg)" }} />
          <Companion size={124} stage={stage} equipped={equipped} mood="happy" float={!reduce} />
        </div>
      </div>
      {!reduce && <SunFlash x={34} y={31} at={flashAt} />}
    </div>
  );
}
