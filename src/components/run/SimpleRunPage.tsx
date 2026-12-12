"use client";

import { useCallback, type ReactNode } from "react";
import { runScore } from "@/lib/engine/runs";
import { addXp, markSessionBlock } from "@/lib/state/actions";
import type { AppState, Run } from "@/lib/state/types";
import { LinkButton } from "@/components/ui/primitives";
import { RunHost } from "./RunHost";
import { Mistakes, ResultScreen } from "./ResultScreen";

/** Review / discover / practice pages share the same flow: play, small bonus, results. */
export function SimpleRunPage({
  runKey,
  build,
  exitHref,
  title,
  empty,
  sessionBlock,
  bonusXp = 5,
  extraActions,
}: {
  runKey: string;
  build: () => Run | null;
  exitHref: string;
  title: string;
  empty: ReactNode;
  sessionBlock?: string | null;
  bonusXp?: number;
  extraActions?: ReactNode;
}) {
  const complete = useCallback(
    (st: AppState, run: Run) => {
      const sc = runScore(run);
      addXp(st, bonusXp);
      if (sessionBlock) markSessionBlock(st, sessionBlock);
      delete st.runs[run.key];
      return sc;
    },
    [bonusXp, sessionBlock],
  );
  return (
    <RunHost
      runKey={runKey}
      build={build}
      exitHref={exitHref}
      complete={complete}
      empty={empty}
      renderResult={(r, run) => (
        <ResultScreen
          title={title}
          subtitle={`${r.correct % 1 ? r.correct.toFixed(1) : r.correct} bonne${r.correct > 1 ? "s" : ""} réponse${r.correct > 1 ? "s" : ""} sur ${r.total} au premier essai`}
          score={r.percent}
          xp={bonusXp + Math.round(r.correct * 2)}
          good={r.percent >= 60}
          actions={
            <>
              {sessionBlock ? (
                <LinkButton href="/session" size="lg" full iconRight="right">
                  Continuer la séance
                </LinkButton>
              ) : null}
              {extraActions}
              <LinkButton href={exitHref} variant={sessionBlock ? "secondary" : "primary"} full>
                Terminer
              </LinkButton>
            </>
          }
        >
          <Mistakes run={run} />
        </ResultScreen>
      )}
    />
  );
}
