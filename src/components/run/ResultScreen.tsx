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
import { expectedAnswer } from "./exercises";

export function Stars({ n, size = 34 }: { n: number; size?: number }) {
  return (
    <div className="flex justify-center gap-1.5" aria-label={`${n} étoile${n > 1 ? "s" : ""} sur 3`}>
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
    <div className="relative z-10 mx-auto min-h-dvh max-w-md px-5 pt-safe pb-safe">
      <div className="animate-rise pt-10 text-center">
        <Companion size={140} mood={good ? "cheer" : "think"} stage={stage} equipped={s?.inventory.equipped} className="mx-auto" />
        {stars !== undefined && (
          <div className="mt-2">
            <Stars n={stars} />
          </div>
        )}
        <h1 className="mt-4 text-[34px] font-semibold leading-tight">{title}</h1>
        {subtitle && <p className="mx-auto mt-2 max-w-sm text-[15px] text-muted">{subtitle}</p>}
        <div className="mt-7 flex justify-center overflow-hidden rounded-[var(--radius-card)] border border-line/80 bg-paper [&>*+*]:border-l [&>*+*]:border-line-soft">
          {score !== undefined && <Box label="Score" value={`${score} %`} tone={score >= 70 ? "text-good" : "text-orange-ink"} />}
          {xp !== undefined && <Box label="XP" value={`+${xp}`} tone="text-forest" />}
          {coins !== undefined && <Box label="Pièces" value={`+${coins}`} tone="text-sun-ink" />}
        </div>
      </div>
      {children}
      <div className="mt-8 flex flex-col gap-3 pb-8">{actions}</div>
    </div>
  );
}

function Box({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="flex-1 basis-0 px-2 py-4">
      <p className={cx("tabular font-display text-[26px] font-semibold leading-none", tone)}>{value}</p>
      <p className="mt-1.5 text-[12px] text-muted">{label}</p>
    </div>
  );
}
