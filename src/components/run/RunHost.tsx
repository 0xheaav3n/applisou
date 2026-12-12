"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { saveRun } from "@/lib/state/actions";
import { getState, update, useAppState } from "@/lib/state/store";
import type { AppState, Run } from "@/lib/state/types";
import { Companion } from "@/components/Companion";
import { Button, LinkButton, ProgressBar } from "@/components/ui/primitives";
import { RunPlayer } from "./RunPlayer";

/**
 * Hosts a resumable activity:
 * - creates the run if none exists,
 * - offers to resume or restart when one is in progress,
 * - plays it, then calls `complete` once and renders the result screen.
 */
export function RunHost<R>({
  runKey,
  build,
  exitHref,
  exam,
  level,
  complete,
  renderResult,
  empty,
  preface,
}: {
  runKey: string;
  build: () => Run | null;
  exitHref: string;
  exam?: boolean;
  level?: string;
  /** applies the outcome to the state draft (called once) */
  complete: (draft: AppState, run: Run) => R;
  renderResult: (result: R, run: Run) => ReactNode;
  empty?: ReactNode;
  /** optional screen shown before a fresh run starts (e.g. exam rules) */
  preface?: (start: () => void) => ReactNode;
}) {
  const s = useAppState();
  const [phase, setPhase] = useState<"create" | "resume" | "preface" | "play" | "done" | "empty">(() => {
    const existing = getState()?.runs[runKey];
    if (existing && existing.index >= existing.steps.length) return "play";
    if (existing && existing.index > 0) return "resume";
    if (existing) return preface ? "preface" : "play";
    return preface ? "preface" : "create";
  });
  const [result, setResult] = useState<{ r: R; run: Run } | null>(null);

  /** Builds a fresh run and stores it; returns false when there is nothing to practise. */
  const create = useCallback(() => {
    const r = build();
    if (!r) return false;
    update((st) => saveRun(st, r), { skipAchievements: true });
    return true;
  }, [build]);

  useEffect(() => {
    if (phase !== "create") return;
    // one-shot initialisation of an external store; the phase follows from its result
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase(create() ? "play" : "empty");
  }, [phase, create]);

  const onComplete = useCallback(
    (run: Run) => {
      let out: R | undefined;
      update((st) => {
        out = complete(st, st.runs[runKey] ?? run);
      });
      setResult({ r: out as R, run });
      setPhase("done");
    },
    [complete, runKey],
  );

  if (!s || phase === "create") return null;

  if (phase === "empty") return <>{empty}</>;

  if (phase === "preface" && preface)
    return (
      <>
        {preface(() => {
          if (getState()?.runs[runKey]?.index === 0 || create()) setPhase("play");
          else setPhase("empty");
        })}
      </>
    );

  if (phase === "resume") {
    const r = s.runs[runKey]!;
    return (
      <div className="relative z-10 mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center pt-safe pb-safe">
        <Companion size={130} mood="happy" />
        <h1 className="mt-4 text-2xl font-semibold">On reprend là où tu en étais ?</h1>
        <p className="mt-2 text-sm text-muted">
          Étape {r.index + 1} sur {r.steps.length}. Tes réponses déjà données sont conservées.
        </p>
        <ProgressBar value={r.index / r.steps.length} className="mt-5 max-w-xs" />
        <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
          <Button size="lg" full onClick={() => setPhase("play")}>
            Reprendre
          </Button>
          <Button
            variant="secondary"
            full
            onClick={() => {
              update((st) => void delete st.runs[runKey], { skipAchievements: true });
              setPhase(preface ? "preface" : "create");
            }}
          >
            Recommencer depuis le début
          </Button>
          <LinkButton href={exitHref} variant="ghost" full>
            Plus tard
          </LinkButton>
        </div>
      </div>
    );
  }

  if (phase === "done" && result) return <>{renderResult(result.r, result.run)}</>;

  if (!s.runs[runKey]) return null;
  return <RunPlayer runKey={runKey} exitHref={exitHref} exam={exam} level={level} onComplete={onComplete} />;
}
