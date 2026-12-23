"use client";

import { useReducedMotion } from "framer-motion";
import { Companion } from "@/components/Companion";
import type { CompanionStage } from "@/lib/engine/gamification";
import { Birds, LightTrails, LowSunDisc, Strip, SunFlash } from "./VoyageParts";

/**
 * The train at golden hour, seen from the side: far hills that barely move, hedgerows and trees
 * sliding past, the ballast racing under the wheels, and dark bushes rushing by in front, out of
 * focus. Come Back rides in a horse box, his head out of the half-door, mane in the wind. The
 * camera shakes a little with the rails. At the end the picture dissolves into the sun.
 */

const SUN = { x: 70, y: 45 }; // % of the stage, sun to the right: rims face right, shadows fall left
const HORIZON = 51;

export function TrainVoyage({ stage, equipped, flashAt }: { stage: CompanionStage; equipped?: Record<string, string>; flashAt: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#2a2a4a]" aria-hidden>
      <div className={reduce ? "absolute inset-[-4%]" : "fv-cam-train absolute inset-[-4%]"}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, #2f3b72 0%, #6b5a9a 22%, #d9806e 42%, #ffbf7a ${HORIZON - 3}%, #ffd99c ${HORIZON}%)` }} />
        <LowSunDisc x={SUN.x} y={SUN.y} />
        <LightTrails y={SUN.y} />
        <Birds top="20%" />
        {/* far hills: pale, close to the colour of the sky, almost still */}
        <Strip bottom={100 - HORIZON - 0.5} height={7} dur={90} opacity={0.9}>
          <path d="M0 80V46C70 30 130 26 200 38S320 54 400 40 520 22 600 34 720 50 800 46V80Z" fill="#c58a96" />
          <path d="M0 80V60C90 50 170 52 250 58S420 66 500 56 680 48 800 60V80Z" fill="#a97389" />
        </Strip>
        {/* the fields under the low sun */}
        <div className="absolute inset-x-0" style={{ top: `${HORIZON}%`, bottom: "28%", background: "linear-gradient(180deg, #c98a72 0%, #8f7a5a 30%, #5e6a46 70%, #3f4c34 100%)" }} />
        {/* trees and hedgerows, lit on the side facing the sun */}
        <Strip bottom={100 - HORIZON - 7} height={9} dur={22}>
          <Trees />
        </Strip>
        <Strip bottom={30} height={7} dur={7}>
          <path d="M0 80V50C40 42 80 44 120 50S220 58 260 48 360 40 420 50 540 58 600 48 720 42 800 50V80Z" fill="#3c4a30" />
          <path d="M120 50C160 44 210 46 260 48M420 50C470 42 520 46 560 52" stroke="#ffb06a" strokeWidth="2.5" fill="none" opacity="0.55" strokeLinecap="round" />
          {[40, 190, 330, 470, 610, 750].map((x) => (
            <g key={x}>
              <rect x={x} y="36" width="3" height="30" fill="#2c3426" />
              <path d={`M${x + 3} 36v30`} stroke="#ffb06a" strokeWidth="1.2" opacity="0.7" />
            </g>
          ))}
        </Strip>
        {/* the line: ballast and sleepers racing under the wheels */}
        <div className="absolute inset-x-0 bottom-0" style={{ top: "70.5%", background: "linear-gradient(180deg, #4a3c44 0%, #2a2434 40%, #1a1828 100%)" }} />
        <Strip bottom={27.6} height={2.6} dur={1.1} blur={0.6}>
          <rect y="0" width="800" height="80" fill="#5a4a52" />
          {Array.from({ length: 40 }, (_, i) => (
            <rect key={i} x={i * 20 + 4} y="30" width="9" height="50" fill="#2e2630" />
          ))}
          <rect y="14" width="800" height="12" fill="#c9a07e" />
          <rect y="14" width="800" height="4" fill="#ffe0b0" opacity="0.8" />
        </Strip>
        {/* the train, rattling on the rails, Come Back in the horse box */}
        <div className="absolute left-1/2 w-[330px] -translate-x-1/2" style={{ bottom: "29.4%" }}>
          <div className={reduce ? "relative" : "fv-rattle relative"}>
            <Wagon part="back" />
            <div className="absolute" style={{ left: 118, top: 10 }}>
              <Companion size={84} stage={stage} equipped={equipped} mood="happy" wind float={false} />
            </div>
            <Wagon part="front" />
          </div>
        </div>
        {/* bushes and posts rushing past in front, dark and out of focus */}
        <Strip bottom={27} height={10} dur={1.5} blur={2.6}>
          <path d="M20 80C26 52 48 42 66 52 76 40 96 42 104 58L112 80ZM300 80C306 58 326 50 342 58 352 50 368 54 372 80ZM520 80V10h7V80ZM640 80C648 54 672 46 692 56 702 48 720 52 726 80Z" fill="#141628" />
          <path d="M48 46C60 42 70 46 76 44M326 52C336 50 346 52 352 52" stroke="#ff9a62" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />
        </Strip>
      </div>
      {!reduce && <SunFlash x={SUN.x} y={SUN.y} at={flashAt} />}
    </div>
  );
}

/** A row of trees and hedges, back-lit: dark crowns with a warm rim on the right. */
function Trees() {
  const trees: [number, number][] = [[30, 22], [110, 30], [150, 18], [260, 26], [380, 34], [420, 20], [540, 28], [640, 24], [700, 32], [760, 20]];
  return (
    <>
      <path d="M0 80V64C100 58 200 60 300 64S500 70 600 62 740 58 800 64V80Z" fill="#4d5a3a" />
      {trees.map(([x, r]) => (
        <g key={x}>
          <rect x={x - 2} y={70 - r * 0.4} width="4" height={r * 0.6} fill="#3a3a2c" />
          <circle cx={x} cy={64 - r} r={r} fill="#556142" />
          <circle cx={x - r * 0.4} cy={64 - r * 0.6} r={r * 0.7} fill="#4a5638" />
          <path d={`M${x + r * 0.2} ${64 - r * 2}A${r} ${r} 0 0 1 ${x + r} ${64 - r}`} stroke="#ffb878" strokeWidth="3" fill="none" opacity="0.75" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

/**
 * The horse box, in two parts so Come Back can stand between them: the back (body, roof, the dark
 * opening of the half-door, his shadow on the inside wall) and the front (the lower door that hides
 * his legs, the frame, the wheels).
 */
function Wagon({ part }: { part: "back" | "front" }) {
  if (part === "back")
    return (
      <svg viewBox="0 0 260 110" className="relative block h-auto w-full">
        {/* the coach behind, half out of the picture */}
        <rect x="-40" y="26" width="52" height="58" rx="5" fill="#27324a" />
        {[-30, -12].map((x) => (
          <rect key={x} x={x} y="36" width="12" height="14" rx="2" fill="#ffd38a" opacity="0.9" />
        ))}
        <rect x="248" y="26" width="52" height="58" rx="5" fill="#27324a" />
        <rect x="256" y="36" width="12" height="14" rx="2" fill="#ffd38a" opacity="0.9" />
        {/* the horse box */}
        <path d="M18 30Q18 18 32 16H228Q242 18 242 30V86H18Z" fill="#2f5446" />
        <path d="M32 16H228Q242 18 242 30" stroke="#ffb878" strokeWidth="2" fill="none" />
        <path d="M242 30V84" stroke="#ff9e66" strokeWidth="1.6" opacity="0.8" />
        <rect x="18" y="12" width="224" height="6" rx="3" fill="#24302e" />
        <rect x="120" y="12" width="122" height="2" rx="1" fill="#ffc08a" opacity="0.7" />
        {/* the half-door, open: warm inside, and Come Back's shadow on the inside wall, away from the sun */}
        <rect x="88" y="26" width="84" height="40" rx="3" fill="#3a2630" />
        <rect x="88" y="26" width="84" height="40" rx="3" fill="url(#tv-in)" />
        <ellipse cx="114" cy="52" rx="20" ry="16" fill="#140c14" opacity="0.45" style={{ filter: "blur(4px)" }} />
        <defs>
          <linearGradient id="tv-in" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#c86a48" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c86a48" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* side windows of the box */}
        <rect x="34" y="30" width="34" height="14" rx="2" fill="#ffd38a" opacity="0.85" />
        <rect x="192" y="30" width="34" height="14" rx="2" fill="#ffd38a" opacity="0.85" />
      </svg>
    );
  return (
    <svg viewBox="0 0 260 110" className="absolute inset-0 block h-auto w-full">
      {/* the lower door, closed */}
      <rect x="84" y="62" width="92" height="24" fill="#2b4c40" />
      <path d="M84 62H176" stroke="#ffb878" strokeWidth="1.6" opacity="0.8" />
      <path d="M88 70h84M88 78h84" stroke="#244036" strokeWidth="1.2" />
      <rect x="84" y="22" width="4" height="64" fill="#24302e" />
      <rect x="172" y="22" width="4" height="64" fill="#24302e" />
      <rect x="18" y="84" width="224" height="5" fill="#1d2524" />
      <text x="54" y="77" fontSize="7" fontWeight="800" fill="#e8c88a" opacity="0.8" fontFamily="system-ui, sans-serif">
        HORSE BOX
      </text>
      {/* bogies and wheels */}
      {[50, 74, 186, 210].map((x) => (
        <g key={x}>
          <circle cx={x} cy="96" r="9" fill="#151520" />
          <circle cx={x} cy="96" r="3" fill="#3a3448" />
          <path d={`M${x + 4} 88A9 9 0 0 1 ${x + 9} 95`} stroke="#ff9e66" strokeWidth="1.4" fill="none" opacity="0.7" />
        </g>
      ))}
      <rect x="40" y="88" width="44" height="4" fill="#1d2524" />
      <rect x="176" y="88" width="44" height="4" fill="#1d2524" />
    </svg>
  );
}
