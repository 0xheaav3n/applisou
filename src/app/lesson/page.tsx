"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { isBonusLesson, LESSON_BY_ID } from "@/content";
import { EVERYDAY_SCENE } from "@/content/everyday";
import { RunHost } from "@/components/run/RunHost";
import { LessonBackdrop } from "@/components/LessonBackdrop";
import { PortalIn } from "@/components/PortalIn";
import { Mistakes, ResultScreen } from "@/components/run/ResultScreen";
import { Button, EmptyState, LinkButton } from "@/components/ui/primitives";
import { isLessonUnlocked, LESSON_PASS, nextLesson } from "@/lib/engine/progression";
import { buildLessonRun } from "@/lib/engine/runs";
import { completeLesson, markSessionBlock } from "@/lib/state/actions";
import { getState, useAppState } from "@/lib/state/store";
import type { AppState, Run } from "@/lib/state/types";

export default function LessonPage() {
  return (
    <Suspense>
      <Lesson />
    </Suspense>
  );
}

function Lesson() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const fromSession = params.get("from") === "session";
  const s = useAppState();
  const ref = LESSON_BY_ID[id];
  const bonus = isBonusLesson(ref);
  const exitHref = fromSession ? "/session" : bonus ? "/everyday" : ref ? `/world?id=${ref.world.id}` : "/adventure";

  const build = useCallback(() => buildLessonRun(id), [id]);
  const complete = useCallback(
    (st: AppState, run: Run) => {
      const r = completeLesson(st, run);
      if (fromSession && r.passed) markSessionBlock(st, "lesson");
      return r;
    },
    [fromSession],
  );

  if (!s) return null;
  if (!ref)
    return (
      <div className="pt-safe">
        <EmptyState icon="book" title="Leçon introuvable" action={<LinkButton href="/adventure">Retour à la carte</LinkButton>}>
          Ce lien ne correspond à aucune leçon.
        </EmptyState>
      </div>
    );
  if (!isLessonUnlocked(s, id))
    return (
      <div className="pt-safe">
        <EmptyState icon="lock" title="Leçon verrouillée" action={<LinkButton href={`/world?id=${ref.world.id}`}>Voir le monde</LinkButton>}>
          Termine la leçon précédente (au moins {LESSON_PASS} %) pour débloquer celle-ci.
        </EmptyState>
      </div>
    );

  return (
    <PortalIn>
    <LessonBackdrop worldId={bonus ? EVERYDAY_SCENE : ref.world.id} />
    <RunHost
      key={id}
      runKey={`lesson:${id}`}
      build={build}
      exitHref={exitHref}
      level={ref.world.cefr}
      complete={complete}
      renderResult={(r, run) => {
        const after = getState();
        const next = after ? nextLesson(after) : null;
        return (
          <ResultScreen
            title={r.passed ? "Leçon réussie !" : "Presque !"}
            subtitle={r.passed ? ref.lesson.title : `Il faut ${LESSON_PASS} % pour valider la leçon. Tes mots sont quand même entrés en révision.`}
            score={r.score}
            stars={r.stars}
            xp={r.xp}
            coins={r.coins}
            good={r.passed}
            actions={
              <>
                {fromSession ? (
                  <LinkButton href="/session" size="lg" full iconRight="right">
                    Continuer la séance
                  </LinkButton>
                ) : r.passed && next && next.lesson.id !== id ? (
                  <LinkButton href={`/lesson?id=${next.lesson.id}`} size="lg" full iconRight="right">
                    Leçon suivante : {next.lesson.title}
                  </LinkButton>
                ) : null}
                {!r.passed && (
                  <Button size="lg" full icon="refresh" onClick={() => window.location.reload()}>
                    Recommencer la leçon
                  </Button>
                )}
                <LinkButton href={`/world?id=${ref.world.id}`} variant="secondary" full>
                  Retour au monde
                </LinkButton>
              </>
            }
          >
            <Mistakes run={run} />
          </ResultScreen>
        );
      }}
    />
    </PortalIn>
  );
}
