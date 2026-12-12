"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { CEFR_LEVELS, type Cefr } from "@/content/schema";
import { SimpleRunPage } from "@/components/run/SimpleRunPage";
import { EmptyState, LinkButton } from "@/components/ui/primitives";
import { currentWorld } from "@/lib/engine/progression";
import { buildDiscoverRun } from "@/lib/engine/runs";
import { getState, useAppState } from "@/lib/state/store";

export default function DiscoverPage() {
  return (
    <Suspense>
      <Discover />
    </Suspense>
  );
}

function Discover() {
  const fromSession = useSearchParams().get("from") === "session";
  const s = useAppState();
  const build = useCallback(() => {
    const st = getState();
    if (!st) return null;
    // words of the learner's current level first, then the next levels
    const start = CEFR_LEVELS.indexOf(currentWorld(st).level as Cefr);
    for (const level of [...CEFR_LEVELS.slice(Math.max(0, start)), ...CEFR_LEVELS.slice(0, Math.max(0, start))]) {
      const r = buildDiscoverRun(st, { level, count: 8 });
      if (r) return r;
    }
    return null;
  }, []);
  if (!s) return null;
  return (
    <SimpleRunPage
      runKey="discover"
      build={build}
      exitHref={fromSession ? "/session" : "/vocabulary"}
      title="Nouveaux mots appris"
      sessionBlock={fromSession ? "review" : null}
      empty={
        <div className="pt-safe px-5">
          <EmptyState icon="sparkle" title="Tu as découvert tous les mots !" action={<LinkButton href="/vocabulary">Retour</LinkButton>}>
            Continue les révisions pour les maîtriser.
          </EmptyState>
        </div>
      }
    />
  );
}
