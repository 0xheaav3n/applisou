"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { SimpleRunPage } from "@/components/run/SimpleRunPage";
import { EmptyState, LinkButton } from "@/components/ui/primitives";
import { buildReviewRun } from "@/lib/engine/runs";
import { getState, useAppState } from "@/lib/state/store";

export default function ReviewPage() {
  return (
    <Suspense>
      <Review />
    </Suspense>
  );
}

function Review() {
  const fromSession = useSearchParams().get("from") === "session";
  const s = useAppState();
  const build = useCallback(() => {
    const st = getState();
    return st ? buildReviewRun(st, Date.now(), fromSession ? 15 : 20) : null;
  }, [fromSession]);
  if (!s) return null;
  return (
    <SimpleRunPage
      runKey="review"
      build={build}
      exitHref={fromSession ? "/session" : "/vocabulary"}
      title="Révision terminée"
      sessionBlock={fromSession ? "review" : null}
      empty={
        <div className="pt-safe px-5">
          <EmptyState
            icon="check"
            title="Rien à réviser pour l'instant"
            action={
              <div className="flex flex-col gap-3">
                <LinkButton href={fromSession ? "/vocabulary/discover?from=session" : "/vocabulary/discover"}>Découvrir de nouveaux mots</LinkButton>
                <LinkButton href={fromSession ? "/session" : "/vocabulary"} variant="secondary">
                  Retour
                </LinkButton>
              </div>
            }
          >
            Tous tes mots sont à jour. Les prochaines révisions arriveront au bon moment — c&apos;est ce qui les fixe en mémoire.
          </EmptyState>
        </div>
      }
    />
  );
}
