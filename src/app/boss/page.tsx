"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { JourneyCutscene } from "@/components/JourneyCutscene";
import { useOpenStage } from "@/components/StageDive";
import { diveAllowed } from "@/lib/dive";
import { JOURNEY, TAG_LABELS, WORLD_BY_ID, WORLDS } from "@/content";
import { SKILL_LABELS, type Skill } from "@/content/schema";
import { getWord } from "@/content/vocab";
import { Companion } from "@/components/Companion";
import { RunHost } from "@/components/run/RunHost";
import { PortalIn } from "@/components/PortalIn";
import { ResultScreen } from "@/components/run/ResultScreen";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, EmptyState, LinkButton, ProgressBar, cx } from "@/components/ui/primitives";
import { sttSupported } from "@/lib/audio/speech";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN, bossAccess, fastTrack, provisionalLevel, worldProgress } from "@/lib/engine/progression";
import { buildBossRun } from "@/lib/engine/runs";
import { completeBoss, markSessionBlock } from "@/lib/state/actions";
import { getState, useAppState } from "@/lib/state/store";
import type { AppState, BossResult, Run } from "@/lib/state/types";

export default function BossPage() {
  return (
    <Suspense>
      <Boss />
    </Suspense>
  );
}

function Boss() {
  const params = useSearchParams();
  const id = params.get("world") ?? WORLDS[0].id;
  const fromSession = params.get("from") === "session";
  const s = useAppState();
  const w = WORLD_BY_ID[id];
  const build = useCallback(() => buildBossRun(id), [id]);
  const complete = useCallback(
    (st: AppState, run: Run) => {
      const r = completeBoss(st, run, sttSupported());
      // a passage exam taken from the daily session fills its lesson stop, pass or fail: the time was spent learning
      if (fromSession) markSessionBlock(st, "lesson");
      return r;
    },
    [fromSession],
  );
  if (!s) return null;
  if (!w)
    return (
      <div className="pt-safe">
        <EmptyState icon="flag" title="Examen introuvable" action={<LinkButton href="/adventure">Retour à la carte</LinkButton>} />
      </div>
    );
  const access = bossAccess(s, id);
  if (access === "locked")
    return (
      <div className="pt-safe">
        <EmptyState icon="lock" title="Examen verrouillé" action={<LinkButton href="/adventure">Retour à la carte</LinkButton>}>
          Ce monde n&apos;est pas encore ouvert.
        </EmptyState>
      </div>
    );

  return (
    <PortalIn>
    <RunHost
      key={id}
      runKey={`boss:${id}`}
      build={build}
      exam
      level={w.cefr}
      exitHref={fromSession ? "/session" : `/world?id=${id}`}
      complete={complete}
      preface={(start) => <Preface worldId={id} onStart={start} />}
      renderResult={(r) => <BossResultView worldId={id} result={r} />}
    />
    </PortalIn>
  );
}

function Preface({ worldId, onStart }: { worldId: string; onStart: () => void }) {
  const s = useAppState()!;
  const w = WORLD_BY_ID[worldId];
  const p = worldProgress(s, worldId);
  const early = !p.allDone;
  const passage = fastTrack(s, worldId);
  const stt = sttSupported();
  return (
    <div className="relative z-10 mx-auto min-h-dvh max-w-md md:max-w-xl px-5 pt-safe pb-safe">
      <Link href={`/world?id=${worldId}`} aria-label="Retour" className="-ml-2.5 mt-1 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 active:bg-ink/10">
        <Icon name="left" />
      </Link>
      <div className="text-center">
        <Companion size={110} mood="think" stage={1} equipped={s.inventory.equipped} className="mx-auto" />
        <p className="mt-3 text-[13px] font-semibold text-orange-ink">{passage ? "Examen de passage" : "Examen final"} de l&apos;étape {w.index}</p>
        <h1 className="mt-1 text-[32px] font-semibold leading-tight">{w.boss.name}</h1>
        <p className="mt-2 text-[15px] text-muted">{w.boss.intro}</p>
      </div>
      <h2 className="mt-8 flex items-baseline justify-between text-[20px] font-semibold">
        Déroulement <span className="font-sans text-[13px] font-semibold text-muted">environ 25 min</span>
      </h2>
      <Card className="mt-3 px-4 py-1">
        <ul className="divide-y divide-line-soft text-[14.5px]">
          {[
            ["book", "Vocabulaire : 10 questions"],
            ["pen", "Grammaire : 12 questions sur toutes les leçons"],
            ["eye", "Lecture : un texte inédit + 4 questions"],
            ["ear", "Écoute : un dialogue inédit + 4 questions + 2 dictées"],
            ["pen", "Écriture : un texte court analysé automatiquement"],
            ["mic", stt ? "Oral : 2 phrases (reconnaissance vocale)" : "Oral : non noté sur cet appareil (pas de reconnaissance vocale)"],
          ].map(([i, t]) => (
            <li key={t} className="flex items-center gap-3 py-3">
              <Icon name={i} size={19} className="shrink-0 text-forest" />
              {t}
            </li>
          ))}
        </ul>
      </Card>
      <h2 className="mt-7 text-[20px] font-semibold">Pour réussir</h2>
      <Card className="mt-3 p-5 text-[14.5px]">
        <ul className="space-y-2.5 text-ink/85 [&>li]:flex [&>li]:gap-2.5 [&>li]:before:mt-[9px] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:shrink-0 [&>li]:before:rounded-full [&>li]:before:bg-orange [&>li]:before:content-['']">
          <li>
            <span>
              Score global d&apos;au moins <strong className="text-ink">{early ? BOSS_EARLY_PASS : BOSS_PASS} %</strong>
              {early && (passage ? " (examen de passage : ton niveau B1 déclaré te dispense des leçons)" : ` (examen anticipé : ${p.done}/${p.total} leçons terminées)`)}
            </span>
          </li>
          <li>Au moins {BOSS_SKILL_MIN} % dans chaque compétence évaluée</li>
          <li>Pas de correction pendant l&apos;examen : tout le détail s&apos;affiche à la fin</li>
          <li>Tu peux quitter et reprendre plus tard ; les tentatives sont illimitées</li>
        </ul>
        <p className="mt-4 border-t border-line-soft pt-3 text-[12.5px] text-muted">Cet examen mesure ta progression dans l&apos;application. Ce n&apos;est pas une certification officielle du CECRL.</p>
      </Card>
      <div className="mt-6 pb-8">
        <Button size="lg" full onClick={onStart}>
          Commencer l&apos;examen
        </Button>
      </div>
    </div>
  );
}

function BossResultView({ worldId, result }: { worldId: string; result: BossResult }) {
  const w = WORLD_BY_ID[worldId];
  const s = getState()!;
  const nextWorld = WORLDS.find((x) => x.index === w.index + 1);
  const openStage = useOpenStage();
  const skills = Object.entries(result.skills).filter(([, v]) => v.n > 0);
  const strengths = skills.filter(([, v]) => v.c / v.n >= 0.75).map(([k]) => SKILL_LABELS[k as Skill] ?? k);
  const weaknesses = skills.filter(([, v]) => v.c / v.n < 0.6).map(([k]) => SKILL_LABELS[k as Skill] ?? k);
  const threshold = result.early ? BOSS_EARLY_PASS : BOSS_PASS;
  const lvl = provisionalLevel(s);
  // the travel film plays once, right after a pass
  const [film, setFilm] = useState(() => result.passed && Date.now() - result.date < 10 * 60_000);
  return (
    <>
    <AnimatePresence>
      {film && (
        <JourneyCutscene
          from={w}
          to={nextWorld ?? WORLDS[0]}
          home={!nextWorld}
          text={nextWorld ? nextWorld.arrival.text : JOURNEY.epilogue}
          stage={companionStage(levelInfo(s.xp).level)}
          equipped={s.inventory.equipped}
          name={s.profile.companionName}
          onDone={() => setFilm(false)}
        />
      )}
    </AnimatePresence>
    <ResultScreen
      title={result.passed ? "Examen réussi !" : "Pas encore…"}
      subtitle={result.passed ? (nextWorld ? `Étape suivante ouverte : ${nextWorld.region}. ${nextWorld.arrival.text}` : `Tu as terminé le voyage ! ${JOURNEY.epilogue}`) : `Il fallait ${threshold} % et au moins ${BOSS_SKILL_MIN} % par compétence. Tu peux réessayer quand tu veux.`}
      score={result.score}
      good={result.passed}
      actions={
        <>
          {result.passed && nextWorld ? (
            <LinkButton
              href={`/world?id=${nextWorld.id}`}
              size="lg"
              full
              onClick={(e) => {
                if (!diveAllowed()) return;
                e.preventDefault();
                const r = e.currentTarget.getBoundingClientRect();
                openStage(nextWorld.id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
              }}
            >
              Voir l&apos;étape suivante
            </LinkButton>
          ) : result.passed ? (
            <LinkButton href="/finale" size="lg" full icon="flag">
              Voir la fin du voyage
            </LinkButton>
          ) : null}
          {!result.passed && result.missedWords.length > 0 && (
            <LinkButton href="/vocabulary/review" size="lg" full icon="repeat">
              Réviser les mots manqués
            </LinkButton>
          )}
          <LinkButton href={`/world?id=${worldId}`} variant="secondary" full>
            Retour au monde
          </LinkButton>
        </>
      }
    >
      <Card className="mt-6 p-5">
        <h2 className="text-[18px] font-semibold">Détail par compétence</h2>
        <div className="mt-4 space-y-3.5">
          {skills.map(([k, v]) => {
            const pct = Math.round((v.c / v.n) * 100);
            return (
              <div key={k}>
                <div className="flex justify-between text-[14px]">
                  <span>{SKILL_LABELS[k as Skill] ?? k}</span>
                  <span className={cx("tabular font-semibold", pct >= BOSS_SKILL_MIN ? "text-good" : "text-bad")}>{pct} %</span>
                </div>
                <ProgressBar value={pct / 100} color={pct >= 75 ? "bg-good" : pct >= BOSS_SKILL_MIN ? "bg-sun" : "bg-bad"} className="mt-1" />
              </div>
            );
          })}
        </div>
        {!result.speakingAssessed && <p className="mt-3 text-xs text-muted">L&apos;oral n&apos;a pas été noté (reconnaissance vocale indisponible ou passée).</p>}
        {result.writingScore !== undefined && <p className="mt-2 text-xs text-muted">Écriture : score indicatif {result.writingScore}/100 (analyse par règles).</p>}
      </Card>
      {(strengths.length > 0 || weaknesses.length > 0) && (
        <Card className="mt-4 p-5 text-sm">
          {strengths.length > 0 && (
            <p>
              <span className="font-semibold text-good">Points forts : </span>
              {strengths.join(", ")}
            </p>
          )}
          {weaknesses.length > 0 && (
            <p className="mt-1.5">
              <span className="font-semibold text-bad">À renforcer : </span>
              {weaknesses.join(", ")}
            </p>
          )}
        </Card>
      )}
      {result.missedTags.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-[18px] font-semibold">Grammaire à retravailler</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {result.missedTags.map((t) => (
              <Link key={t} href={`/practice?tag=${encodeURIComponent(t)}`} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-orange-soft px-3.5 text-sm font-semibold text-orange-ink">
                {TAG_LABELS[t] ?? t} <Icon name="right" size={14} />
              </Link>
            ))}
          </div>
        </Card>
      )}
      {result.missedWords.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-[18px] font-semibold">Mots manqués</h2>
          <p className="text-xs text-muted">Ils sont marqués « difficiles » et reviennent en révision dès maintenant.</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
            {result.missedWords.map((id) => {
              const wd = getWord(id);
              return wd ? (
                <li key={id}>
                  <span className="font-semibold">{wd.en}</span> <span className="text-muted">{wd.fr}</span>
                </li>
              ) : null;
            })}
          </ul>
        </Card>
      )}
      <p className="mt-4 rounded-[var(--radius-card)] bg-cream-2/70 p-4 text-[13px] text-muted">
        Niveau estimé : <strong className="text-ink">{lvl.label}</strong>. {lvl.detail}
      </p>
    </ResultScreen>
    </>
  );
}
