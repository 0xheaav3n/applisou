"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback } from "react";
import { LESSONS, TAG_LABELS } from "@/content";
import { SimpleRunPage } from "@/components/run/SimpleRunPage";
import { Icon } from "@/components/ui/Icon";
import { Card, EmptyState, LinkButton, PageHeader, cx } from "@/components/ui/primitives";
import { weakTags } from "@/lib/engine/progression";
import { buildPracticeRun } from "@/lib/engine/runs";
import { getState, useAppState } from "@/lib/state/store";

export default function PracticePage() {
  return (
    <Suspense>
      <Practice />
    </Suspense>
  );
}

function Practice() {
  const p = useSearchParams();
  const tag = p.get("tag");
  const mode = p.get("mode") as "listening" | "mixed" | null;
  const fromSession = p.get("from") === "session";
  const s = useAppState();
  const build = useCallback(() => {
    const st = getState();
    if (!st) return null;
    return buildPracticeRun(st, tag ? { tag } : { mode: mode ?? "mixed" });
  }, [tag, mode]);
  if (!s) return null;
  if (!tag && !mode) return <Hub />;

  const key = tag ? `practice:${tag}` : mode === "listening" ? "practice:listening" : "practice:mixed";
  const exit = fromSession ? "/session" : "/practice";
  return (
    <SimpleRunPage
      key={key}
      runKey={key}
      build={build}
      exitHref={exit}
      title={tag ? `Entraînement : ${TAG_LABELS[tag] ?? tag}` : mode === "listening" ? "Séance d'écoute terminée" : "Entraînement terminé"}
      sessionBlock={fromSession ? (mode === "listening" ? "listening" : "practice") : null}
      empty={
        <div className="pt-safe px-5">
          <EmptyState icon="book" title="Pas encore assez de matière" action={<LinkButton href={fromSession ? "/session" : "/adventure"}>{fromSession ? "Retour à la séance" : "Faire une leçon"}</LinkButton>}>
            {mode === "listening" ? "Termine au moins une leçon pour débloquer les séances d'écoute." : "Termine une leçon ou découvre quelques mots pour t'entraîner."}
          </EmptyState>
        </div>
      }
    />
  );
}

function Hub() {
  const s = useAppState()!;
  const weak = weakTags(s, 5);
  const doneLessons = LESSONS.filter((l) => s.lessons[l.lesson.id]?.completed);
  return (
    <div className="pb-nav">
      <PageHeader title="Entraînement" subtitle="Pratique libre, adaptée à tes difficultés" back="/" />
      <div className="space-y-3 px-5">
        <HubCard href="/practice?mode=mixed" icon="bolt" title="Entraînement adaptatif" detail="Tes points faibles en priorité, puis tes dernières leçons et ton vocabulaire." />
        <HubCard href="/practice?mode=listening" icon="ear" title="Écoute & oral" detail="Dialogues, dictées, mots entendus et phrases à prononcer." disabled={!doneLessons.length} />
        <HubCard href="/vocabulary/review" icon="repeat" title="Révision espacée" detail="Les mots qui arrivent à échéance." />
        <HubCard href="/sheets" icon="book" title="Fiches de révision" detail="Les règles de tes leçons, tes propres phrases et tes erreurs à reprendre." />
        {weak.length > 0 && (
          <>
            <h2 className="pt-4 text-lg font-semibold">Tes points faibles</h2>
            {weak.map((w) => (
              <HubCard key={w.tag} href={`/practice?tag=${encodeURIComponent(w.tag)}`} icon="target" title={w.label} detail={`${Math.round(w.accuracy * 100)} % de réussite sur ${w.attempts} essais`} />
            ))}
          </>
        )}
        {doneLessons.length > 0 && (
          <>
            <h2 className="pt-4 text-lg font-semibold">Par point de grammaire</h2>
            <Card className="divide-y divide-line">
              {doneLessons.map((l) => (
                <Link key={l.lesson.id} href={`/practice?tag=${encodeURIComponent(l.lesson.tag)}`} className="flex items-center gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{l.lesson.grammar.title}</span>
                    <span className="block text-xs text-muted">{l.lesson.title}</span>
                  </span>
                  <Icon name="right" size={18} className="text-faint" />
                </Link>
              ))}
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

function HubCard({ href, icon, title, detail, disabled }: { href: string; icon: string; title: string; detail: string; disabled?: boolean }) {
  const inner = (
    <div className={cx("flex min-h-[72px] items-center gap-3.5 rounded-[var(--radius-card)] border border-line/80 bg-paper p-4 transition-colors", disabled ? "opacity-50" : "active:bg-cream-2/60")}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
        <Icon name={icon} size={21} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold">{title}</span>
        <span className="block text-[13px] leading-snug text-muted">{disabled ? "Termine une leçon pour débloquer." : detail}</span>
      </span>
      {!disabled && <Icon name="right" size={18} className="text-faint" />}
    </div>
  );
  return disabled ? <div aria-disabled="true">{inner}</div> : <Link href={href}>{inner}</Link>;
}
