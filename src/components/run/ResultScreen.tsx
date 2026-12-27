"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { Step } from "@/lib/engine/runs";
import { levelInfo, companionStage } from "@/lib/engine/gamification";
import { useAppState } from "@/lib/state/store";
import type { Run } from "@/lib/state/types";
import { Companion } from "@/components/Companion";
import { Icon } from "@/components/ui/Icon";
import { Card, cx } from "@/components/ui/primitives";
import { Confetti } from "@/components/ui/Confetti";
import { CountUp } from "@/components/ui/CountUp";
import { expectedAnswer } from "./exercises";

export function Stars({ n, size = 34 }: { n: number; size?: number }) {
  return (
    <div className="flex justify-center gap-1.5" role="img" aria-label={`${n} étoile${n > 1 ? "s" : ""} sur 3`}>
      {[0, 1, 2].map((i) => (
        <motion.span key={i} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.25 + i * 0.15, type: "spring" }}>
          <Icon name="star" size={size} className={i < n ? "text-sun" : "text-line"} fill="currentColor" strokeWidth={1.2} />
        </motion.span>
      ))}
    </div>
  );
}

export function promptOf(step: Step): string {
  if (step.kind !== "exercise") return "";
  const e = step.exercise;
  switch (e.type) {
    case "mcq":
      return e.audio ? `Écoute : « ${e.audio} »` : e.prompt;
    case "fill":
      return e.sentence;
    case "order":
      return e.translation;
    case "translate":
      return e.source;
    case "correct":
      return e.incorrect;
    case "dictation":
      return `Dictée`;
    case "match":
      return "Associations";
    default:
      return "";
  }
}

export function Mistakes({ run }: { run: Run }) {
  const byId = new Map(run.steps.map((s) => [s.id, s] as [string, Step]));
  const wrong = run.results.filter((r) => !r.correct && !r.skipped && !r.stepId.endsWith("~retry")).map((r) => byId.get(r.stepId)).filter((s): s is Extract<Step, { kind: "exercise" }> => !!s && s.kind === "exercise" && s.exercise.type !== "match");
  if (!wrong.length) return null;
  return (
    <Card className="mt-6 p-4 text-left">
      <h2 className="text-[18px] font-semibold">À revoir</h2>
      <ul className="mt-2 divide-y divide-line-soft">
        {wrong.slice(0, 12).map((s) => (
          <li key={s.id} className="py-2.5 text-sm">
            <p className="text-muted">{promptOf(s)}</p>
            <p className="mt-0.5 font-semibold text-forest">{expectedAnswer(s.exercise)}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function ResultScreen({ title, subtitle, score, stars, xp, coins, good = true, children, actions }: { title: string; subtitle?: string; score?: number; stars?: number; xp?: number; coins?: number; good?: boolean; children?: ReactNode; actions: ReactNode }) {
  const s = useAppState();
  const stage = s ? companionStage(levelInfo(s.xp).level) : 1;
  return (
    <div className="relative z-10 mx-auto min-h-dvh max-w-md md:max-w-xl px-5 pt-safe pb-safe">
      {good && <Confetti />}
      <div className="animate-rise pt-10 text-center">
        <div className="relative mx-auto w-fit">
          {good && <div className="reveal-rays absolute inset-[-50px] rounded-full" aria-hidden />}
          <Companion size={150} mood={good ? "cheer" : "think"} stage={stage} equipped={s?.inventory.equipped} className="relative mx-auto" />
        </div>
        {stars !== undefined && (
          <div className="mt-2">
            <Stars n={stars} />
          </div>
        )}
        <h1 className="mt-4 text-[36px] font-bold leading-tight">
          <span className={good ? "text-shine-gold" : undefined}>{title}</span>
        </h1>
        {subtitle && <p className="mx-auto mt-2 max-w-sm text-[15px] text-muted">{subtitle}</p>}
        <div className="mt-7 grid auto-cols-fr grid-flow-col gap-2.5">
          {score !== undefined && <Box i={0} label="Score" value={score} suffix=" %" icon="target" tone={score >= 70 ? "good" : "orange"} />}
          {xp !== undefined && <Box i={1} label="XP gagnée" value={xp} prefix="+" icon="bolt" tone="forest" />}
          {coins !== undefined && <Box i={2} label="Pièces" value={coins} prefix="+" icon="coin" tone="sun" />}
        </div>
      </div>
      {children}
      <div className="mt-8 flex flex-col gap-3 pb-8">{actions}</div>
    </div>
  );
}

const BOX = {
  good: { head: "bg-good", body: "text-good", edge: "border-good shadow-[0_4px_0_var(--color-good-edge)]" },
  orange: { head: "bg-orange", body: "text-orange-ink", edge: "border-orange shadow-[0_4px_0_var(--color-orange-edge)]" },
  forest: { head: "bg-forest", body: "text-forest", edge: "border-forest shadow-[0_4px_0_var(--color-forest-edge)]" },
  sun: { head: "bg-sun", body: "text-sun-ink", edge: "border-sun shadow-[0_4px_0_var(--color-sun-edge)]" },
} as const;

/** A reward card: coloured header with its label, the number counting up underneath. */
function Box({ i, label, value, prefix = "", suffix = "", icon, tone }: { i: number; label: string; value: number; prefix?: string; suffix?: string; icon: "target" | "bolt" | "coin"; tone: keyof typeof BOX }) {
  const c = BOX[tone];
  return (
    <motion.div
      className={cx("overflow-hidden rounded-2xl border-2 bg-paper", c.edge)}
      initial={{ y: 24, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.5 + i * 0.15 }}
    >
      <p className={cx("py-1 text-[12px] font-extrabold text-paper", c.head)}>{label}</p>
      <p className={cx("tabular flex items-center justify-center gap-1 py-3 text-[24px] font-black leading-none", c.body)}>
        <Icon name={icon} size={20} strokeWidth={2.6} />
        {prefix}
        <CountUp value={value} />
        {suffix}
      </p>
    </motion.div>
  );
}
