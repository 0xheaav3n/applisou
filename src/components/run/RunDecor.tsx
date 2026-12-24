"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
    </div>
  );
}

/** Come Back leaning over the bottom bar, watching the question while Lisa answers. */
export function RunCoach({ stage, equipped, show }: { stage: CompanionStage; equipped: Record<string, string>; show: boolean }) {
  const reduce = useReducedMotion();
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
          <Companion size={66} stage={stage} equipped={equipped} mood="think" float={false} label="" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
