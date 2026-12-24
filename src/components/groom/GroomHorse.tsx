"use client";

import { useContext } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LookCtx } from "@/components/Companion";
import { paints } from "@/lib/look";
import { PARTS, type Effect, type PartId } from "@/content/grooming";

const WHITE = "#FFFAF2";
const HOOF = "#3E3631";
const MUD = "#6E4E32";

/* The horse, side on, facing left (viewBox 300 × 220). Shapes are shared by the drawing and the hit zones. */
const BODY = "M98 104C100 86 114 76 134 74C156 78 186 80 210 77C230 75 246 84 250 102C253 118 248 132 240 140C228 146 214 148 200 146C170 150 140 150 120 146C106 142 98 126 98 104Z";
const NECK = "M86 30C108 38 128 56 142 78L100 114C96 98 92 80 90 64Z";
const HEAD = "M90 28C80 28 72 34 66 44L46 78C40 86 40 96 50 99C58 101 64 96 68 90L78 80C90 76 98 66 96 52C95 40 94 30 90 28Z";
const MANE = "M88 27C110 34 130 52 145 75L137 80C124 62 106 48 86 40Z";
const TAIL = "M248 92C264 104 268 140 260 178C256 186 248 184 250 174C254 148 248 120 240 102Z";
const BACK = "M128 74C156 78 186 80 210 77C230 75 246 84 248 96L232 98C200 94 160 94 130 92Z";
const FRONT = (x: number) => `M${x - 7} 128L${x + 7} 128L${x + 5} 168L${x + 4} 191L${x - 4} 191L${x - 5} 168Z`;
const HIND = (x: number) => `M${x - 10} 122C${x + 2} 120 ${x + 14} 132 ${x + 14} 148L${x + 13} 166L${x + 10} 191L${x + 2} 191L${x + 3} 168C${x} 160 ${x - 8} 150 ${x - 12} 138Z`;
const HOOF_AT = (x: number) => `M${x - 6} 190h12l2 10h-16Z`;

const LEGS = { farFront: 126, front: 108, farHind: 210, hind: 226 };
const HOOVES = [LEGS.farFront, LEGS.front, LEGS.farHind + 6, LEGS.hind + 6];

export function GroomHorse({
  done,
  pending,
  onPart,
  armed,
  hintPart,
  pulse,
}: {
  /** effects already applied */
  done: Set<Effect>;
  /** effects that this session will apply (their "before" state is drawn) */
  pending: Set<Effect>;
  onPart: (p: PartId, at: { x: number; y: number }) => void;
  /** a tool is selected: parts become buttons */
  armed: boolean;
  hintPart?: PartId[];
  /** the part that has just been groomed, for a sparkle */
  pulse?: { part: PartId; key: number } | null;
}) {
  const look = useContext(LookCtx);
  const c = paints(look, 3);
  const reduce = useReducedMotion();
  const front = look.socks === "front" || look.socks === "four";
  const hind = look.socks === "hind" || look.socks === "four";
  const before = (e: Effect) => pending.has(e) && !done.has(e);
  const has = (e: Effect) => done.has(e);

  const zone = (part: PartId, d: string | string[], key?: string) => (
    <path
      key={key ?? part}
      data-part={part}
      d={Array.isArray(d) ? d.join("") : d}
      fill="#000"
      fillOpacity={0}
      stroke={hintPart?.includes(part) ? "#F2C14E" : "none"}
      strokeWidth={hintPart?.includes(part) ? 2.4 : 0}
      strokeDasharray="4 3"
      className={hintPart?.includes(part) && !reduce ? "groom-hint" : undefined}
      role={armed ? "button" : undefined}
      tabIndex={armed ? 0 : -1}
      aria-label={armed ? `${PARTS[part].en} (${PARTS[part].fr})` : undefined}
      style={{ cursor: armed ? "pointer" : "default", outline: "none" }}
      onClick={(e) => {
        const svg = (e.currentTarget as SVGPathElement).ownerSVGElement!;
        const r = svg.getBoundingClientRect();
        onPart(part, { x: ((e.clientX - r.left) / r.width) * 300, y: ((e.clientY - r.top) / r.height) * 220 });
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const b = (e.currentTarget as SVGPathElement).getBBox();
          onPart(part, { x: b.x + b.width / 2, y: b.y + b.height / 2 });
        }
      }}
    />
  );

  return (
    <svg viewBox="0 0 300 220" className="h-auto w-full touch-manipulation select-none" role="group" aria-label="Come Back, attaché dans la cour">
      <defs>
        <linearGradient id="gh-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.light} />
          <stop offset="0.45" stopColor={c.coat} />
          <stop offset="1" stopColor={c.shade} />
        </linearGradient>
        <linearGradient id="gh-rug" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3E5A8C" />
          <stop offset="1" stopColor="#24365C" />
        </linearGradient>
      </defs>
      {/* the ground of the yard and the horse's shadow */}
      <ellipse cx="170" cy="203" rx="110" ry="9" fill="#2A1608" opacity="0.14" />

      {/* far legs, in shade */}
      <path d={FRONT(LEGS.farFront)} fill={c.shade} />
      <path d={HIND(LEGS.farHind)} fill={c.shade} />
      {/* the tail */}
      <path d={TAIL} fill={c.mane} />
      {before("tail") ? (
        <g stroke={c.maneDark} strokeWidth="1.4" fill="none" strokeLinecap="round">
          <path d="M248 110c6 6-2 10 4 16s-4 8 2 14M252 130c-4 6 4 10-2 16M256 150c-6 4 2 8-2 14" />
          <path d="M250 120l6-2M254 150l5 2" stroke="#E2C176" strokeWidth="1.2" />
        </g>
      ) : (
        <g stroke={c.maneDark} strokeWidth="1.1" fill="none" opacity="0.8">
          <path d="M246 104C254 124 256 150 254 176M250 106C258 128 260 150 258 172" />
          {has("tail") && <path d="M248 112C254 128 255 148 253 166" stroke="#FFF6DE" strokeWidth="0.9" opacity="0.7" />}
        </g>
      )}
      {/* body, neck, head */}
      <path d={BODY} fill="url(#gh-coat)" />
      <path d="M118 140C150 146 190 146 222 140" stroke={c.shade} strokeWidth="5" opacity="0.5" fill="none" strokeLinecap="round" />
      <path d={NECK} fill="url(#gh-coat)" />
      <path d={HEAD} fill={c.coat} />
      <path d="M78 76c8-4 12-12 12-20" stroke={c.shade} strokeWidth="1.6" fill="none" />
      {/* near legs */}
      <path d={FRONT(LEGS.front)} fill={c.coat} />
      <path d={HIND(LEGS.hind)} fill={c.coat} />
      {front && [LEGS.farFront, LEGS.front].map((x) => <path key={x} d={`M${x - 5} 172h10l-1 19h-8Z`} fill={WHITE} />)}
      {hind && [LEGS.farHind + 6, LEGS.hind + 6].map((x) => <path key={x} d={`M${x - 3} 170h10l-1 21h-8Z`} fill={WHITE} />)}
      {HOOVES.map((x) => (
        <path key={x} d={HOOF_AT(x)} fill={HOOF} />
      ))}
      {/* face markings */}
      {look.face === "star" && <circle cx="74" cy="40" r="3" fill={WHITE} />}
      {look.face === "star-stripe" && (
        <g>
          <circle cx="74" cy="40" r="3" fill={WHITE} />
          <path d="M71 44L54 80" stroke={WHITE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {look.face === "blaze" && <path d="M76 34L50 86" stroke={WHITE} strokeWidth="6" strokeLinecap="round" />}
      {look.face === "bald" && <path d="M80 30C74 32 70 38 66 44L46 78C42 86 42 94 48 97L62 80 74 56Z" fill={WHITE} />}
      {/* ears, eye, nostril, mouth */}
      <path d="M79 32L76 15L87 27Z" fill={c.shade} />
      <path d="M85 30L88 12L95 27Z" fill={c.coat} />
      <path d="M87 27L89 17L92 26Z" fill={c.ear} />
      <ellipse cx="73" cy="51" rx="3.4" ry="2.4" fill="#1E140F" />
      <circle cx="72" cy="50" r="0.9" fill="#FFFFFF" />
      <ellipse cx="50" cy="88" rx="2.4" ry="1.4" transform="rotate(-50 50 88)" fill="#2A1A12" />
      <path d="M47 96q6 2 12-1" stroke="#2A1A12" strokeWidth="1" fill="none" />
      {/* forelock and mane: tangled until combed */}
      <path d={MANE} fill={c.mane} />
      {before("mane") ? (
        <g stroke={c.mane} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M96 40c-4 4 4 6 0 10M110 46c-5 3 3 7-2 11M122 56c-5 3 3 7-2 11M134 66c-5 2 2 6-2 10" />
          <path d="M84 30c-6 2-4 8-10 8 2 4-2 8-6 8" />
          <path d="M104 46l4-3M124 60l4-2" stroke="#E2C176" strokeWidth="1.2" />
        </g>
      ) : (
        <g stroke={c.mane} strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M96 40l-3 9M106 45l-3 10M116 51l-3 10M126 58l-3 10M136 66l-3 9" />
          <path d="M85 30c-4 4-7 10-8 16" />
          {has("mane") && <path d="M92 36C110 44 126 58 138 72" stroke="#FFF6DE" strokeWidth="0.9" opacity="0.55" />}
        </g>
      )}

      {/* mud and dust, before the brushes */}
      {before("curried") && (
        <g fill={MUD} opacity="0.78">
          {[[150, 112, 9, 6], [176, 98, 7, 5], [204, 118, 10, 6], [128, 124, 7, 5], [226, 104, 6, 4], [190, 132, 8, 4], [116, 96, 5, 4]].map(([x, y, rx, ry], i) => (
            <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${i * 23} ${x} ${y})`} />
          ))}
        </g>
      )}
      {!before("curried") && before("shine") && (
        <g fill="#E9DFC9" opacity="0.5">
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx={112 + ((i * 47) % 130)} cy={86 + ((i * 29) % 56)} r={0.9 + (i % 3) * 0.4} />
          ))}
        </g>
      )}
      {has("shine") && (
        <g stroke="#FFF6DE" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.65">
          <path d="M130 88C150 84 170 86 186 88M196 86C214 84 230 86 240 92M110 74C118 70 124 70 130 74" />
        </g>
      )}
      {before("legs") && (
        <g fill={MUD} opacity="0.85">
          {HOOVES.map((x, i) => (
            <path key={x} d={`M${x - 6} ${184 - (i % 2) * 6}c3-4 9-4 12 0v8h-12Z`} />
          ))}
          <ellipse cx={LEGS.front} cy="160" rx="4" ry="3" />
          <ellipse cx={LEGS.hind + 8} cy="172" rx="4" ry="3" />
        </g>
      )}
      {before("hooves") && (
        <g fill={MUD}>
          {HOOVES.map((x) => (
            <path key={x} d={`M${x - 7} 200c2-3 5-2 7 0 2-3 6-3 8 0 2 0 2 2 0 2h-15c-1 0-1-2 0-2Z`} />
          ))}
        </g>
      )}
      {before("eyes") && (
        <g fill="#C9B79A" opacity="0.8">
          <ellipse cx="70" cy="55" rx="2.4" ry="1.6" />
          <ellipse cx="53" cy="92" rx="2" ry="1.4" />
        </g>
      )}
      {before("face") && (
        <g fill="#C9B79A" opacity="0.55">
          {[[80, 40], [76, 64], [64, 66], [84, 54], [60, 76]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" />
          ))}
        </g>
      )}

      {/* the headcollar and the lead rope, once he is tied up */}
      <AnimatePresence>
        {has("collar") && (
          <motion.g initial={reduce ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <path d="M86 32C84 44 82 56 78 66M50 80C58 84 66 84 74 80M60 62L76 68" stroke="#C4372C" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="76" cy="70" r="2.2" fill="#E2C176" />
            <path d="M76 72C70 90 46 110 18 112" stroke="#D9C9A6" strokeWidth="1.8" fill="none" />
            <rect x="8" y="106" width="10" height="12" rx="2" fill="#7E8790" />
          </motion.g>
        )}
      </AnimatePresence>
      {/* the rug */}
      <AnimatePresence>
        {has("rug") && (
          <motion.g initial={reduce ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <path d="M126 76C156 80 186 82 210 79C230 77 246 86 248 104C250 120 244 132 236 138C200 142 160 142 120 138C112 128 110 112 114 96Z" fill="url(#gh-rug)" />
            <path d="M120 138C160 142 200 142 236 138" stroke="#F2C14E" strokeWidth="2" fill="none" />
            <path d="M150 140v10M200 140v10" stroke="#1A2740" strokeWidth="2.4" />
            <path d="M114 96C108 104 106 114 108 122" stroke="#1A2740" strokeWidth="2.4" fill="none" />
          </motion.g>
        )}
      </AnimatePresence>
      {/* fly spray: a fine mist that settles */}
      <AnimatePresence>
        {has("spray") && !reduce && (
          <motion.g initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 1.6, delay: 0.2 }} fill="#E6F4FA">
            {Array.from({ length: 22 }, (_, i) => (
              <circle key={i} cx={120 + ((i * 53) % 120)} cy={84 + ((i * 31) % 90)} r={1 + (i % 3) * 0.5} />
            ))}
          </motion.g>
        )}
      </AnimatePresence>

      {/* a sparkle where he has just been groomed */}
      <AnimatePresence>
        {pulse && !reduce && (
          <motion.g key={pulse.key} initial={{ opacity: 1, scale: 0.6 }} animate={{ opacity: 0, scale: 1.4 }} transition={{ duration: 0.9 }} style={{ transformOrigin: `${SPARK[pulse.part][0]}px ${SPARK[pulse.part][1]}px` }}>
            {[0, 1, 2, 3].map((k) => {
              const [x, y] = SPARK[pulse.part];
              const a = (k * Math.PI) / 2 + 0.4;
              return <path key={k} d={`M${x + Math.cos(a) * 14} ${y + Math.sin(a) * 14}l2 -5 2 5 5 2 -5 2 -2 5 -2 -5 -5 -2Z`} fill="#FFE9A0" />;
            })}
          </motion.g>
        )}
      </AnimatePresence>

      {/* hit zones, top-most last */}
      {zone("body", BODY)}
      {zone("back", BACK)}
      {zone("neck", NECK)}
      {zone("mane", MANE)}
      {zone("legs", [FRONT(LEGS.farFront), FRONT(LEGS.front), HIND(LEGS.farHind), HIND(LEGS.hind)])}
      {zone("hooves", HOOVES.map((x) => `M${x - 9} 186h18v18h-18Z`))}
      {zone("tail", TAIL)}
      {zone("head", HEAD)}
      {zone("forelock", "M78 28h14v14h-14Z")}
    </svg>
  );
}

const SPARK: Record<PartId, [number, number]> = {
  head: [66, 60],
  forelock: [84, 34],
  mane: [114, 52],
  neck: [112, 80],
  back: [186, 84],
  body: [176, 112],
  legs: [118, 170],
  hooves: [168, 196],
  tail: [256, 140],
};
