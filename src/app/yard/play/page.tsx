"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { YARD_THEME_BY_ID } from "@/content/yard";
import { SimpleRunPage } from "@/components/run/SimpleRunPage";
import { EmptyState, LinkButton } from "@/components/ui/primitives";
import { buildYardRun } from "@/lib/engine/yardRun";
import { getState, useAppState } from "@/lib/state/store";

/** A short session on one theme of stable English. */
export default function YardPlayPage() {
  return (
    <Suspense>
      <YardPlay />
    </Suspense>
  );
}

function YardPlay() {
  const theme = YARD_THEME_BY_ID[useSearchParams().get("t") ?? ""];
  const s = useAppState();
  const build = useCallback(() => {
    const st = getState();
    return st && theme ? buildYardRun(st, theme.id) : null;
  }, [theme]);
  if (!s) return null;
  return (
    <SimpleRunPage
      key={theme?.id ?? "none"}
      runKey={`yard:${theme?.id ?? "none"}`}
      build={build}
      exitHref={theme ? `/yard?t=${theme.id}` : "/yard"}
      title={theme ? `Écurie : ${theme.title}` : "Anglais de l'écurie"}
      empty={
        <div className="pt-safe px-5">
          <EmptyState icon="leaf" title="Ce thème n'existe pas" action={<LinkButton href="/yard">Voir les thèmes</LinkButton>} />
        </div>
      }
    />
  );
}
