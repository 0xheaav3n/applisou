"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Companion } from "@/components/Companion";
import { WorldScene } from "@/components/WorldScene";
import { cx } from "@/components/ui/primitives";
import type { CompanionStage } from "@/lib/engine/gamification";

/**
 * The progress of a lesson as a little country lane: the part already travelled is green,
 * Come Back trots along it at each answer and gallops when the right answers follow each other.
 */
export function TrailProgress({ value, hot, exam, stage, equipped, label = "Progression" }: { value: number; hot: boolean; exam?: boolean; stage: CompanionStage; equipped: Record<string, string>; label?: string }) {
  const reduce = useReducedMotion();
  const v = Math.max(0, Math.min(1, value));
  const pct = Math.round(v * 100);
  return (
    <div className="relative h-11 flex-1" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      {/* the lane */}
      <div className={cx("absolute inset-x-0 bottom-1.5 h-4 overflow-hidden rounded-full border-2", exam ? "border-[#2b3550] bg-[#3a4562]" : "border-[#d9c49b] bg-[#eadbb9]")}>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 10" aria-hidden>
          <path d="M0 5H100" stroke={exam ? "#56617f" : "#cdb68a"} strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </svg>
        <motion.div
          className={cx("absolute inset-y-0 left-0 w-full origin-left rounded-full", exam ? "bg-[#8fa2d6]" : hot ? "bg-[linear-gradient(90deg,#f0a04b,#f2c14e)]" : "bg-[linear-gradient(90deg,#4f9a5a,#7cc26e)]")}
          initial={false}
          animate={{ scaleX: v }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
        {!exam && <span aria-hidden className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/35" />}
      </div>
      {/* the finish: a little flag */}
      <svg className="absolute -top-0.5 right-0 h-7 w-5" viewBox="0 0 20 28" aria-hidden>
        <rect x="3" y="2" width="2" height="24" rx="1" fill={exam ? "#8fa2d6" : "#7a5232"} />
        <path d="M5 3h12l-3 4 3 4H5Z" fill={exam ? "#c9d3f0" : "#e0533d"} />
      </svg>
      {/* Come Back on the lane */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-5">
        <motion.div className="absolute -top-2 left-0 w-full" initial={false} animate={{ x: `${v * 100}%` }} transition={{ type: "spring", stiffness: 110, damping: 18 }} aria-hidden>
          <div className="-ml-[17px] w-[34px]">
            <div className={cx(!reduce && (hot ? "run-gallop" : "run-trot"))}>
              <Companion size={34} stage={stage} equipped={equipped} mood={hot ? "cheer" : "happy"} float={false} layers="all" label="" />
            </div>
            <AnimatePresence>
              {hot && !reduce && (
                <motion.span className="absolute -left-2 bottom-0 flex gap-0.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="run-dust h-1.5 w-1.5 rounded-full bg-[#cdb68a]" style={{ animationDelay: `${i * 0.12}s` }} />
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/** A soft view of the stop behind the top of the lesson screen. */
export function RunSceneBand({ worldId, exam }: { worldId: string; exam?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[112px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_30%,transparent)]">
      <WorldScene worldId={worldId} className={cx("absolute inset-0 h-full w-full", exam ? "opacity-25 grayscale" : "opacity-45")} />
      {!exam && <RunDrifters worldId={worldId} />}
    </div>
  );
}

/** Come Back leaning over the bottom bar, watching the question while Lisa answers. */
export function RunCoach({ stage, equipped, show }: { stage: CompanionStage; equipped: Record<string, string>; show: boolean }) {
  const reduce = useReducedMotion();
  // left alone on a question for a while, he starts to doze (a new question wakes him up)
  const [drowsy, setDrowsy] = useState(false);
  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setDrowsy(true), 25000);
    return () => window.clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none fixed bottom-[calc(env(safe-area-inset-bottom)+74px)] right-[max(8px,calc(50vw-272px))] z-[25] md:right-[max(8px,calc(50vw-332px))]"
          initial={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          aria-hidden
        >
          <Companion size={66} stage={stage} equipped={equipped} mood={drowsy ? "sleepy" : "think"} float={false} label="" />
          {drowsy && !reduce && (
            <span className="absolute -top-1 left-1 font-display font-bold text-faint">
              {[0, 1].map((i) => (
                <span key={i} className="zzz absolute" style={{ animationDelay: `${i * 1.2}s`, fontSize: 13 + i * 4, left: -i * 7, top: -i * 9 }}>
                  z
                </span>
              ))}
            </span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Things of the place that pass slowly behind the lesson.            */

type Drifter = "gulls" | "swallows" | "sheep" | "swan" | "sailboat" | "ferry" | "bus" | "train" | "steamer" | "cablecar" | "tractor";

/** What crosses the view at each stop: only real, everyday sights of the place. */
const DRIFT: Record<string, { kind: Drifter; top: number; dur: number; delay: number }[]> = {
  bretagne: [{ kind: "swallows", top: 4, dur: 46, delay: -10 }, { kind: "tractor", top: 30, dur: 70, delay: -30 }],
  gilford: [{ kind: "swallows", top: 4, dur: 44, delay: -20 }, { kind: "swan", top: 30, dur: 80, delay: -12 }],
  belfast: [{ kind: "gulls", top: 4, dur: 40, delay: -6 }, { kind: "ferry", top: 30, dur: 90, delay: -40 }],
  w1: [{ kind: "gulls", top: 4, dur: 42, delay: -18 }, { kind: "sheep", top: 30, dur: 85, delay: -25 }],
  cork: [{ kind: "gulls", top: 4, dur: 38, delay: -4 }, { kind: "sailboat", top: 30, dur: 75, delay: -35 }],
  wales: [{ kind: "gulls", top: 4, dur: 44, delay: -22 }, { kind: "sheep", top: 30, dur: 80, delay: -10 }],
  w2: [{ kind: "gulls", top: 4, dur: 40, delay: -14 }, { kind: "sailboat", top: 30, dur: 70, delay: -20 }],
  w3: [{ kind: "swallows", top: 4, dur: 46, delay: -8 }, { kind: "bus", top: 30, dur: 55, delay: -18 }],
  scotland: [{ kind: "swallows", top: 4, dur: 48, delay: -30 }, { kind: "train", top: 30, dur: 70, delay: -26 }],
  w4: [{ kind: "swallows", top: 4, dur: 44, delay: -12 }, { kind: "steamer", top: 30, dur: 95, delay: -45 }],
  w5: [{ kind: "gulls", top: 4, dur: 40, delay: -26 }, { kind: "cablecar", top: 30, dur: 60, delay: -15 }],
};

function DrifterArt({ kind }: { kind: Drifter }) {
  const ink = "#3c3a40";
  switch (kind) {
    case "gulls":
    case "swallows":
      return (
        <svg viewBox="0 0 60 24" width="54" height="22">
          {[
            [8, 14],
            [30, 6],
            [48, 16],
          ].map(([x, y], i) => (
            <path key={i} d={kind === "gulls" ? `M${x - 7} ${y}q4-5 7 0q3-5 7 0` : `M${x - 6} ${y - 2}l6 4 6-4-6 1.5Z`} fill={kind === "gulls" ? "none" : ink} stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
          ))}
        </svg>
      );
    case "sheep":
      return (
        <svg viewBox="0 0 40 26" width="40" height="26">
          <path d="M10 18v6M16 18v6M24 18v6M29 18v6" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <rect x="6" y="6" width="26" height="14" rx="7" fill="#f6f2e8" stroke="#bdb6a6" />
          <ellipse cx="34" cy="10" rx="4.5" ry="5" fill={ink} />
        </svg>
      );
    case "swan":
      return (
        <svg viewBox="0 0 40 26" width="40" height="26">
          <path d="M4 20c0-5 6-7 12-7 3 0 5 1 6 2 2-4 1-9-1-11-1-2 0-4 2-4 3 0 4 3 3 6-1 4-1 8 1 11 1 2 0 4-3 4H7Z" fill="#fbfaf5" stroke="#c9c3b4" />
          <path d="M23 4l5 1-4 1.5Z" fill="#e8742a" />
          <path d="M2 23h34" stroke="#7fb6c9" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sailboat":
      return (
        <svg viewBox="0 0 40 34" width="40" height="34">
          <path d="M20 3v22" stroke={ink} strokeWidth="1.4" />
          <path d="M21 4l13 19H21Z" fill="#fbfaf5" stroke="#c9c3b4" />
          <path d="M19 8L9 23h10Z" fill="#e8c56a" />
          <path d="M5 25h30l-4 6H9Z" fill="#b5523a" />
        </svg>
      );
    case "ferry":
      return (
        <svg viewBox="0 0 90 34" width="90" height="34">
          <path d="M4 20h82l-7 10H12Z" fill="#2f4c7a" />
          <rect x="14" y="10" width="58" height="10" rx="2" fill="#f6f2e8" />
          <rect x="28" y="3" width="30" height="8" rx="2" fill="#f6f2e8" />
          {[18, 26, 34, 42, 50, 58, 66].map((x) => (
            <rect key={x} x={x} y="13" width="4" height="3" rx="1" fill="#7a8fb0" />
          ))}
          <rect x="60" y="0" width="6" height="6" fill="#c8362e" />
        </svg>
      );
    case "bus":
      return (
        <svg viewBox="0 0 70 40" width="62" height="36">
          <rect x="4" y="4" width="62" height="28" rx="4" fill="#c8362e" />
          {[9, 21, 33, 45, 57].map((x) => (
            <g key={x}>
              <rect x={x} y="8" width="8" height="7" rx="1" fill="#f6efe0" />
              <rect x={x} y="19" width="8" height="7" rx="1" fill="#f6efe0" />
            </g>
          ))}
          <circle cx="16" cy="33" r="4.5" fill={ink} />
          <circle cx="54" cy="33" r="4.5" fill={ink} />
        </svg>
      );
    case "train":
      return (
        <svg viewBox="0 0 110 34" width="104" height="32">
          <path d="M6 12h26v16H6Z" fill="#1f1f24" />
          <rect x="10" y="4" width="6" height="9" fill="#1f1f24" />
          <rect x="22" y="6" width="10" height="7" fill="#7a1f1f" />
          {[38, 62, 86].map((x) => (
            <g key={x}>
              <rect x={x} y="10" width="22" height="18" rx="2" fill="#7a1f1f" />
              <rect x={x + 3} y="13" width="7" height="5" rx="1" fill="#f6e3b0" />
              <rect x={x + 12} y="13" width="7" height="5" rx="1" fill="#f6e3b0" />
            </g>
          ))}
          {[12, 26, 44, 56, 68, 80, 92, 104].map((x) => (
            <circle key={x} cx={x} cy="29" r="3.2" fill={ink} />
          ))}
          <circle cx="13" cy="0" r="3" fill="#e8e4dc" opacity="0.8" />
        </svg>
      );
    case "steamer":
      return (
        <svg viewBox="0 0 90 44" width="84" height="40">
          <path d="M4 30h82l-6 10H10Z" fill="#f6f2e8" stroke="#bdb6a6" />
          <rect x="16" y="20" width="56" height="10" fill="#f6f2e8" stroke="#bdb6a6" />
          <rect x="26" y="12" width="36" height="8" fill="#f6f2e8" stroke="#bdb6a6" />
          <rect x="36" y="0" width="5" height="12" fill="#1f1f24" />
          <rect x="46" y="0" width="5" height="12" fill="#1f1f24" />
          <circle cx="78" cy="30" r="9" fill="#c8362e" />
          <path d="M70 30h16M78 22v16" stroke="#f6f2e8" strokeWidth="1.4" />
        </svg>
      );
    case "cablecar":
      return (
        <svg viewBox="0 0 60 36" width="56" height="34">
          <rect x="4" y="8" width="52" height="20" rx="3" fill="#c8362e" />
          <rect x="4" y="5" width="52" height="5" rx="2" fill="#f6efe0" />
          {[9, 19, 29, 39].map((x) => (
            <rect key={x} x={x} y="12" width="8" height="8" rx="1" fill="#f6efe0" />
          ))}
          <path d="M30 5V0" stroke={ink} strokeWidth="1.6" />
          <circle cx="14" cy="30" r="3.5" fill={ink} />
          <circle cx="46" cy="30" r="3.5" fill={ink} />
        </svg>
      );
    case "tractor":
      return (
        <svg viewBox="0 0 50 36" width="48" height="34">
          <rect x="18" y="6" width="14" height="14" rx="2" fill="#4f8a3c" />
          <rect x="21" y="9" width="8" height="7" fill="#d9ecf2" />
          <rect x="6" y="16" width="30" height="8" rx="2" fill="#4f8a3c" />
          <circle cx="30" cy="26" r="8" fill={ink} />
          <circle cx="30" cy="26" r="3" fill="#e0b84a" />
          <circle cx="10" cy="29" r="5" fill={ink} />
        </svg>
      );
  }
}

/** Birds, boats, a bus or a train crossing the landscape at walking pace, very softly. */
export function RunDrifters({ worldId }: { worldId: string }) {
  const reduce = useReducedMotion();
  const list = DRIFT[worldId];
  if (!list || reduce) return null;
  return (
    <div className="absolute inset-0" aria-hidden>
      {list.map((d) => (
        <div key={d.kind} className="drift-across absolute left-0 opacity-70" style={{ top: `${d.top}%`, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}>
          <DrifterArt kind={d.kind} />
        </div>
      ))}
    </div>
  );
}
