"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Companion, type Mood } from "./Companion";

/**
 * The opening of the app: the front of a stable box with a half-door. The top shutters swing open,
 * the lantern lights up and Come Back leans over the bottom door to say hello.
 * Three layers share one viewBox (280 × 240): the wall and the dark inside, Come Back, then the doors.
 */
const DOOR = { x: 70, y: 70, w: 140, top: 90, bottom: 70 }; // the doorway, its top and bottom halves
const EASE = [0.3, 0.7, 0.2, 1] as const;

export function StableDoors({ name = "Come Back", mood = "happy", open = true, className }: { name?: string; mood?: Mood; open?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const ajar = open || reduce;
  const mid = DOOR.y + DOOR.top;
  return (
    <div className={"relative aspect-[280/240] w-full " + (className ?? "")} aria-hidden>
      {/* back: the timber front of the box and the dark inside */}
      <svg viewBox="0 0 280 240" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="sd-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9A6A40" />
            <stop offset="1" stopColor="#7A5030" />
          </linearGradient>
          <linearGradient id="sd-inside" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2E2018" />
            <stop offset="1" stopColor="#4A3322" />
          </linearGradient>
          <radialGradient id="sd-glow">
            <stop offset="0" stopColor="#FFD98A" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFD98A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="14" y="40" width="252" height="200" rx="6" fill="url(#sd-wall)" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${14 + i * 21} 40V240`} stroke="#6A4426" strokeWidth="1.2" opacity="0.55" />
        ))}
        {/* the roof edge */}
        <path d="M0 44L20 20H260L280 44Z" fill="#3E4650" />
        <path d="M0 44H280" stroke="#2A3038" strokeWidth="4" />
        {/* the doorway */}
        <rect x={DOOR.x - 8} y={DOOR.y - 8} width={DOOR.w + 16} height="178" rx="3" fill="#5A3A22" />
        <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.top + DOOR.bottom} fill="url(#sd-inside)" />
        {/* straw inside, and the hay net */}
        <path d={`M${DOOR.x} 222C110 214 170 216 ${DOOR.x + DOOR.w} 222V240H${DOOR.x}Z`} fill="#C9A25A" opacity="0.8" />
        <path d="M184 92c-8 8-8 22 0 30 8-8 8-22 0-30Z" fill="#A88A4A" opacity="0.7" />
        {/* the lantern's light on the wall */}
        <circle cx="236" cy="96" r="44" fill="url(#sd-glow)" className={reduce ? undefined : "lantern-glow"} />
      </svg>

      {/* Come Back, leaning over the bottom door */}
      <motion.div
        className="absolute left-[25%] w-[50%]"
        style={{ top: "15%" }}
        initial={reduce ? false : { y: "34%", opacity: 0 }}
        animate={ajar ? { y: "0%", opacity: 1 } : { y: "34%", opacity: 0 }}
        transition={{ duration: 0.7, delay: reduce ? 0 : 0.75, ease: EASE }}
      >
        <Companion size={300} mood={mood} float={false} className="h-auto w-full" label="" />
      </motion.div>

      {/* front: the bottom door, the shutters, the lantern and the name plate */}
      <svg viewBox="0 0 280 240" className="absolute inset-0 h-full w-full">
        <g>
          <rect x={DOOR.x} y={mid} width={DOOR.w} height={DOOR.bottom} fill="#B07A46" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${DOOR.x + i * 20} ${mid}V${mid + DOOR.bottom}`} stroke="#8A5A32" strokeWidth="1.4" />
          ))}
          <path d={`M${DOOR.x + 6} ${mid + DOOR.bottom - 6}L${DOOR.x + DOOR.w - 6} ${mid + 6}`} stroke="#8A5A32" strokeWidth="7" strokeLinecap="round" />
          <rect x={DOOR.x - 4} y={mid - 5} width={DOOR.w + 8} height="9" rx="2" fill="#C48A52" />
          <circle cx={DOOR.x + DOOR.w - 14} cy={mid + 30} r="3.2" fill="#3A3330" />
        </g>
        {/* the two top shutters, hinged on the outside */}
        {[0, 1].map((side) => {
          const x = side ? DOOR.x + DOOR.w / 2 : DOOR.x;
          return (
            <motion.g
              key={side}
              style={{ originX: side ? 1 : 0, originY: 0.5 }}
              initial={reduce ? false : { scaleX: 1 }}
              animate={{ scaleX: ajar ? 0.14 : 1 }}
              transition={{ duration: 0.8, delay: reduce ? 0 : 0.25, ease: EASE }}
            >
              <rect x={x} y={DOOR.y} width={DOOR.w / 2} height={DOOR.top - 4} fill={side ? "#A87244" : "#B98450"} />
              {[1, 2, 3].map((k) => (
                <path key={k} d={`M${x + k * 17.5} ${DOOR.y}V${mid - 4}`} stroke="#8A5A32" strokeWidth="1.3" />
              ))}
              <path d={`M${x + 6} ${mid - 10}L${x + DOOR.w / 2 - 6} ${DOOR.y + 8}`} stroke="#8A5A32" strokeWidth="6" strokeLinecap="round" />
              <rect x={side ? x + DOOR.w / 2 - 16 : x + 2} y={DOOR.y + 12} width="14" height="4" rx="1" fill="#3A3330" />
              <rect x={side ? x + DOOR.w / 2 - 16 : x + 2} y={mid - 22} width="14" height="4" rx="1" fill="#3A3330" />
            </motion.g>
          );
        })}
        {/* the name plate and a horseshoe above the door */}
        <rect x="100" y="48" width="80" height="16" rx="3" fill="#F3E6C8" stroke="#8A5A32" strokeWidth="1.5" />
        <text x="140" y="59.6" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#4A3322" fontFamily="var(--font-display), Georgia, serif" letterSpacing="0.06em">
          {name.toUpperCase().slice(0, 14)}
        </text>
        {/* the lantern on its bracket */}
        <path d="M236 60V72M226 60H246" stroke="#3A3330" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M229 74H243L241 96H231Z" fill="#2F2A26" />
        <rect x="231.5" y="77" width="9" height="16" rx="2" fill="#FFD98A" />
        <path d="M228 96H244" stroke="#2F2A26" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
