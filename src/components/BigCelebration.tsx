"use client";

import { motion } from "framer-motion";
import { companionStage, levelInfo, type CompanionStage } from "@/lib/engine/gamification";
import type { AppState } from "@/lib/state/types";
import { Companion } from "./Companion";
import { StreakFlame } from "./StreakFlame";
import { Confetti } from "./ui/Confetti";
import { Icon } from "./ui/Icon";
import { Button } from "./ui/primitives";

type Celebration = AppState["celebrations"][number];

const TONE: Record<string, { bg: string; ray: string; kicker: string }> = {
  level: { bg: "radial-gradient(circle at 50% 34%, #3d9a62 0%, #22603b 70%)", ray: "rgba(255, 226, 140, 0.35)", kicker: "Niveau supérieur" },
  evolution: { bg: "radial-gradient(circle at 50% 34%, #8a80e6 0%, #3d3787 72%)", ray: "rgba(255, 236, 180, 0.4)", kicker: "Évolution" },
  streak: { bg: "radial-gradient(circle at 50% 34%, #f39a5b 0%, #b8572a 72%)", ray: "rgba(255, 232, 150, 0.4)", kicker: "Série" },
  boss: { bg: "radial-gradient(circle at 50% 34%, #3b4870 0%, #171d33 72%)", ray: "rgba(244, 183, 60, 0.35)", kicker: "Examen réussi" },
  achievement: { bg: "radial-gradient(circle at 50% 34%, #39aaa1 0%, #1d6a64 72%)", ray: "rgba(255, 236, 170, 0.35)", kicker: "Succès débloqué" },
};

/** Full-screen moment for the big milestones: level, evolution, streak, exam, achievement. */
export function BigCelebration({ c, state, onClose }: { c: Celebration; state: AppState; onClose: () => void }) {
  const tone = TONE[c.kind] ?? TONE.achievement;
  const level = levelInfo(state.xp).level;
  const stage = companionStage(level);
  const eq = state.inventory.equipped;
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center text-paper"
      style={{ background: tone.bg }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div
        className="celebration-rays pointer-events-none absolute left-1/2 top-[34%] h-[760px] w-[760px] -ml-[380px] -mt-[380px] rounded-full"
        style={{ background: `repeating-conic-gradient(from 0deg, ${tone.ray} 0deg 9deg, transparent 9deg 22deg)` }}
        aria-hidden
      />
      <Confetti count={60} />

      <motion.div className="relative" initial={{ scale: 0.4, y: 40 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}>
        {c.kind === "evolution" ? <Evolution stage={stage} equipped={eq} /> : c.kind === "streak" ? <StreakHero days={state.streak.current} /> : <Hero kind={c.kind} level={level} stage={stage} equipped={eq} />}
      </motion.div>

      <motion.p className="relative mt-6 text-[13px] font-black uppercase tracking-[0.18em] text-paper/80" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        {tone.kicker}
      </motion.p>
      <motion.h2 id="celebration-title" className="relative mt-1 text-[36px] font-bold leading-[1.05] text-paper" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
        {c.title}
      </motion.h2>
      {c.detail && (
        <motion.p className="relative mt-3 max-w-xs text-[16px] font-semibold text-paper/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          {c.detail}
        </motion.p>
      )}
      <motion.div className="relative mt-9 w-full max-w-xs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
        <Button size="lg" variant="sun" full onClick={onClose}>
          Merci !
        </Button>
      </motion.div>
    </motion.div>
  );
}

function Pedestal() {
  return <div className="mx-auto -mt-3 h-6 w-44 rounded-[50%] bg-black/20" aria-hidden />;
}

function Hero({ kind, level, stage, equipped }: { kind: string; level: number; stage: CompanionStage; equipped: Record<string, string> }) {
  return (
    <div className="relative">
      <Companion size={190} mood="cheer" stage={stage} equipped={equipped} className="relative mx-auto" />
      <Pedestal />
      {kind === "level" && (
        <motion.span
          className="absolute -right-6 top-2 grid h-[76px] w-[76px] place-items-center rounded-full border-4 border-paper bg-sun text-[34px] font-black text-sun-ink shadow-[0_5px_0_var(--color-sun-edge)]"
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.5 }}
        >
          {level}
        </motion.span>
      )}
      {(kind === "boss" || kind === "achievement") && (
        <motion.span
          className="absolute -right-4 top-4 grid h-[70px] w-[70px] place-items-center rounded-full border-4 border-paper bg-sun text-sun-ink shadow-[0_5px_0_var(--color-sun-edge)]"
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.5 }}
        >
          <Icon name={kind === "boss" ? "flag" : "trophy"} size={34} strokeWidth={2.4} />
        </motion.span>
      )}
    </div>
  );
}

function Evolution({ stage, equipped }: { stage: CompanionStage; equipped: Record<string, string> }) {
  const before = Math.max(1, stage - 1) as CompanionStage;
  return (
    <div className="relative h-[230px] w-[260px]">
      {/* the old look shrinks into a flash of light, the new one springs out of it */}
      <motion.div className="absolute inset-x-0 top-0" initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: 0.6, filter: "brightness(3)" }} transition={{ duration: 0.9, delay: 0.5 }}>
        <Companion size={190} mood="happy" stage={before} equipped={equipped} float={false} className="mx-auto" />
      </motion.div>
      <motion.span className="absolute left-1/2 top-[90px] h-40 w-40 -ml-20 -mt-20 rounded-full bg-white" initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: [0, 1, 0], scale: [0.2, 1.6, 2.2] }} transition={{ duration: 1, delay: 1.1 }} aria-hidden />
      <motion.div className="absolute inset-x-0 top-0" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 240, damping: 12, delay: 1.4 }}>
        <Companion size={190} mood="cheer" stage={stage} equipped={equipped} className="mx-auto" />
        <Pedestal />
      </motion.div>
    </div>
  );
}

function StreakHero({ days }: { days: number }) {
  return (
    <div className="relative grid place-items-center">
      <StreakFlame days={days} size={170} />
      <motion.span
        className="absolute bottom-3 rounded-full border-4 border-paper bg-paper px-4 py-0.5 text-[30px] font-black text-orange-ink shadow-[0_5px_0_rgba(0,0,0,0.2)]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.5 }}
      >
        {days}
      </motion.span>
    </div>
  );
}
