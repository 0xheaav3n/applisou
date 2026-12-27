"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";
import { Companion } from "@/components/Companion";
import { EventSparkles, countdown } from "@/components/EventBanner";
import { RunHost } from "@/components/run/RunHost";
import { Mistakes, ResultScreen } from "@/components/run/ResultScreen";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, EmptyState, LinkButton } from "@/components/ui/primitives";
import { ITEMS, ITEM_BY_ID, companionStage, isSeasonActive, levelInfo } from "@/lib/engine/gamification";
import { runScore } from "@/lib/engine/runs";
import { EVENT_BY_ID, PASS_PERCENT, buildEventRun, completeEvent, daysUntil, editionKey, eventRecord, isOpen, type EventId, type SeasonEvent } from "@/lib/seasons";
import { addXp, equipItem } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";
import type { AppState, Run } from "@/lib/state/types";

export default function EventPageRoute() {
  return (
    <Suspense>
      <EventPage />
    </Suspense>
  );
}

function EventPage() {
  const id = useSearchParams().get("id") as EventId | null;
  const s = useAppState();
  const e = id ? EVENT_BY_ID[id] : undefined;
  if (!s) return null;
  if (!e || !isOpen(e)) {
    return (
      <div className="relative z-10 mx-auto max-w-md px-5 pt-safe">
        <h1 className="sr-only">Événement de saison</h1>
        <EmptyState level={2} icon="gift" title="Cet événement n'est pas ouvert" action={<LinkButton href="/">Retour à l&apos;accueil</LinkButton>}>
          Les défis de saison s&apos;ouvrent quelques semaines par an : Halloween fin octobre, Noël en décembre, la Saint-Patrick en mars.
        </EmptyState>
      </div>
    );
  }
  return <Challenge e={e} />;
}

function Challenge({ e }: { e: SeasonEvent }) {
  const key = `event:${editionKey(e)}`;
  const [attempt, setAttempt] = useState(0);
  const build = useCallback(() => buildEventRun(e), [e]);
  const complete = useCallback(
    (st: AppState, run: Run) => {
      const sc = runScore(run);
      addXp(st, 10);
      const out = completeEvent(st, e, sc.percent);
      delete st.runs[run.key];
      return { ...sc, ...out };
    },
    [e],
  );
  return (
    <RunHost
      key={attempt}
      runKey={key}
      build={build}
      exitHref="/"
      complete={complete}
      preface={(start) => <Preface e={e} onStart={start} />}
      renderResult={(r, run) => {
        const item = r.item ? ITEM_BY_ID[r.item] : null;
        return (
          <ResultScreen
            title={r.passed ? (r.firstPass ? "Défi réussi !" : "Encore réussi !") : "Presque !"}
            subtitle={`${r.correct} bonne${r.correct > 1 ? "s" : ""} réponse${r.correct > 1 ? "s" : ""} sur ${r.total}. ${r.passed ? "" : `Il en faut ${PASS_PERCENT} % pour gagner la récompense : tu peux réessayer.`}`}
            score={r.percent}
            xp={10}
            coins={r.coins || undefined}
            good={r.passed}
            actions={
              <>
                {item && (
                  <Button size="lg" full icon="hat" onClick={() => update((st) => equipItem(st, item.id, item.slot))}>
                    Le mettre à Come Back
                  </Button>
                )}
                {!r.passed && (
                  <Button size="lg" full icon="repeat" onClick={() => setAttempt((a) => a + 1)}>
                    Réessayer
                  </Button>
                )}
                <LinkButton href="/" variant={item || !r.passed ? "secondary" : "primary"} full>
                  Retour à l&apos;accueil
                </LinkButton>
              </>
            }
          >
            {item && (
              <Card className="flex items-center gap-3 p-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bad-soft text-bad">
                  <Icon name="gift" size={22} />
                </span>
                <span className="text-left">
                  <span className="block text-[15px] font-semibold">Nouveau : {item.name}</span>
                  <span className="block text-[13px] text-muted">{item.description}</span>
                </span>
              </Card>
            )}
            <Mistakes run={run} />
          </ResultScreen>
        );
      }}
    />
  );
}

function Preface({ e, onStart }: { e: SeasonEvent; onStart: () => void }) {
  const s = useAppState()!;
  const rec = eventRecord(s, e);
  const hat = ITEM_BY_ID[e.reward.item];
  const owned = s.inventory.owned.includes(hat.id);
  const d = daysUntil(e);
  const stage = companionStage(levelInfo(s.xp).level);
  const seasonal = ITEMS.filter((i) => isSeasonActive(i.unlock) && !s.inventory.owned.includes(i.id));
  return (
    <div className="relative z-10 mx-auto min-h-dvh max-w-md px-5 pt-safe pb-safe md:max-w-xl">
      <Link href="/" aria-label="Retour" className="-ml-2.5 mt-1 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 active:bg-ink/10">
        <Icon name="left" />
      </Link>
      <div className="relative mt-2 overflow-hidden rounded-[var(--radius-sheet)] px-5 pb-6 pt-5 text-center shadow-[var(--shadow-poster)]" style={{ background: `linear-gradient(160deg, ${e.colors.from}, ${e.colors.to})`, color: e.colors.ink }}>
        <EventSparkles e={e} />
        <p className="relative text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: e.colors.accent }}>
          Événement de saison
        </p>
        <h1 className="relative mt-1 text-[34px] font-bold leading-tight">{e.name}</h1>
        <p className="relative mt-1 text-[14.5px] opacity-85">{e.tagline}</p>
        <Companion size={130} mood="cheer" stage={stage} equipped={{ ...s.inventory.equipped, hat: hat.id }} className="relative mx-auto mt-3" />
        <p className="relative mt-2 text-[13px] font-semibold opacity-90">{countdown(e, d)}</p>
      </div>

      <h2 className="mt-7 text-[20px] font-semibold">Le défi</h2>
      <Card className="mt-3 px-4 py-1">
        <ul className="divide-y divide-line-soft text-[14.5px]">
          <li className="flex items-center gap-3 py-3">
            <Icon name="book" size={19} className="shrink-0 text-forest" />
            {e.questions.length} questions de vocabulaire et de culture
          </li>
          <li className="flex items-center gap-3 py-3">
            <Icon name="target" size={19} className="shrink-0 text-forest" />
            {PASS_PERCENT} % de bonnes réponses pour gagner
          </li>
          <li className="flex items-center gap-3 py-3">
            <Icon name="gift" size={19} className="shrink-0 text-forest" />
            {owned ? `${hat.name} déjà gagné` : `Récompense : ${hat.name} et ${e.reward.coins} pièces`}
          </li>
        </ul>
      </Card>
      {rec && (
        <p className="mt-2 text-center text-[13px] text-muted">
          {rec.passed ? "Déjà réussi cette année" : "Pas encore réussi"} · meilleur score {rec.best} %
        </p>
      )}

      {seasonal.length > 0 && (
        <Link href="/collection" className="mt-3 flex items-center gap-3 rounded-[var(--radius-card)] border-2 border-dashed border-line px-4 py-3 text-[14px]">
          <Icon name="hat" size={19} className="shrink-0 text-teal-ink" />
          <span className="min-w-0 flex-1">
            Tenues de saison à récupérer en ce moment : {seasonal.map((i) => i.name).join(", ")}.
          </span>
          <Icon name="right" size={18} className="text-faint" />
        </Link>
      )}

      <h2 className="mt-7 text-[20px] font-semibold">Le savais-tu ?</h2>
      <div className="mt-3 space-y-2.5">
        {e.facts.map((f) => (
          <Card key={f} className="flex gap-3 p-3.5 text-[14.5px] leading-snug">
            <Icon name="sparkle" size={18} className="mt-0.5 shrink-0 text-sun-ink" />
            {f}
          </Card>
        ))}
      </div>

      <div className="sticky bottom-0 mt-6 pb-4 pt-2">
        <Button size="lg" full onClick={onStart} iconRight="right">
          {rec?.passed ? "Rejouer le défi" : "Relever le défi"}
        </Button>
      </div>
    </div>
  );
}
