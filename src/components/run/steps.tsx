"use client";

import { useState } from "react";
import { LESSON_BY_ID } from "@/content";
import { LEVEL_NAMES, POS_LABELS, TOPIC_LABELS, type LessonText } from "@/content/schema";
import { getWord } from "@/content/vocab";
import { stripSpeaker } from "@/lib/audio/speech";
import { masteryOf, MASTERY_LABELS } from "@/lib/engine/srs";
import { update, useAppState } from "@/lib/state/store";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, cx, Pill } from "@/components/ui/primitives";
import { AudioButton, SpeakInline, useDialoguePlayer, useTts } from "./audio";

export function Rich({ text, className }: { text: string; className?: string }) {
  // tiny formatter: **bold** and « quotes » kept as is
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return <span className={className}>{parts.map((p, i) => (p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p))}</span>;
}

export function IntroStep({ lessonId }: { lessonId: string }) {
  const ref = LESSON_BY_ID[lessonId];
  if (!ref) return null;
  const L = ref.lesson;
  return (
    <div className="animate-pop">
      <p className="text-[13px] font-semibold text-orange-ink">
        {ref.world.region}, {ref.chapter.place}
      </p>
      <h1 className="mt-1 text-[34px] font-semibold leading-[1.1]">{L.title}</h1>
      <p className="mt-1 text-[17px] text-muted">{L.titleFr}</p>
      <dl className="mt-6 grid grid-cols-3 divide-x divide-line-soft overflow-hidden rounded-[var(--radius-card)] border border-line/80 bg-paper text-center">
        {(
          [
            [L.vocab.length, "mots"],
            [L.exercises.length + L.text.questions.length + 10, "exercices"],
            ["~20", "minutes"],
          ] as const
        ).map(([v, l]) => (
          <div key={l} className="py-3.5">
            <dd className="tabular font-display text-[22px] font-semibold leading-none">{v}</dd>
            <dt className="mt-1 text-[12px] text-muted">{l}</dt>
          </div>
        ))}
      </dl>
      <h2 className="mt-7 text-[20px] font-semibold">Ce que tu vas savoir faire</h2>
      <ul className="mt-3 space-y-3">
        {L.objectives.map((o) => (
          <li key={o} className="flex gap-3 text-[15px] leading-snug">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-good-soft text-good">
              <Icon name="check" size={13} strokeWidth={2.6} />
            </span>
            {o}
          </li>
        ))}
      </ul>
      <p className="mt-7 flex gap-2 text-[13px] text-muted">
        <Icon name="info" size={16} className="mt-px shrink-0" />Tu peux quitter à tout moment : la leçon reprendra exactement là où tu en es.</p>
    </div>
  );
}

export function SectionStep({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center text-center animate-pop">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-forest/10 text-forest">
        <Icon name="flag" size={28} />
      </span>
      <h1 className="mt-5 text-[32px] font-semibold leading-tight">{title}</h1>
      <p className="mt-2 max-w-xs text-[15px] text-muted">{subtitle}</p>
    </div>
  );
}

export function WordCard({ wordId, compact }: { wordId: string; compact?: boolean }) {
  const w = getWord(wordId);
  const s = useAppState();
  if (!w) return <p className="text-muted">Mot introuvable.</p>;
  const card = s?.srs[w.id];
  const flags = s?.wordFlags[w.id];
  const mastery = masteryOf(card);
  return (
    <div className={compact ? "" : "animate-pop"}>
      {!compact && <p className="text-[13px] font-semibold text-teal-ink">Nouveau mot</p>}
      <div className="mt-2 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[38px] font-semibold leading-[1.1] break-words">{w.en}</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Pill tone="teal">{POS_LABELS[w.pos]}</Pill>
            <Pill>{TOPIC_LABELS[w.topic]}</Pill>
            <Pill>{LEVEL_NAMES[w.level]}</Pill>
          </div>
        </div>
        <button
          type="button"
          aria-label={flags?.fav ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={!!flags?.fav}
          onClick={() => update((st) => void (st.wordFlags[w.id] = { ...st.wordFlags[w.id], fav: !st.wordFlags[w.id]?.fav }), { skipAchievements: true })}
          className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper", flags?.fav ? "text-orange-ink" : "text-faint")}
        >
          <Icon name="heart" size={20} fill={flags?.fav ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="mt-4">
        <AudioButton text={w.en} autoPlay={!compact} />
      </div>
      <Card className="mt-5 p-5">
        <p className="font-display text-[22px] font-semibold text-forest">{w.fr}</p>
        <div className="mt-4 border-t border-line-soft pt-4">
          <p className="flex items-start gap-1 text-[15px] leading-relaxed">
            <span className="flex-1">« {w.ex} »</span>
            <SpeakInline text={w.ex} className="-mt-1" />
          </p>
          <p className="mt-1 text-sm text-muted">{w.exFr}</p>
        </div>
        {(w.syn?.length || w.ant?.length || w.col?.length) && (
          <dl className="mt-4 space-y-2 border-t border-line-soft pt-4 text-sm">
            {w.syn?.length ? (
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Synonymes</dt>
                <dd>{w.syn.join(", ")}</dd>
              </div>
            ) : null}
            {w.ant?.length ? (
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Contraires</dt>
                <dd>{w.ant.join(", ")}</dd>
              </div>
            ) : null}
            {w.col?.length ? (
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-muted">Avec</dt>
                <dd>{w.col.join(", ")}</dd>
              </div>
            ) : null}
          </dl>
        )}
        {w.tip && (
          <p className="mt-4 flex gap-2 rounded-xl bg-sun-soft p-3 text-sm">
            <Icon name="bulb" size={18} className="shrink-0 text-sun-ink" />
            {w.tip}
          </p>
        )}
      </Card>
      {compact && (
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill tone={mastery === "mastered" ? "good" : mastery === "new" ? "neutral" : "teal"}>{MASTERY_LABELS[mastery]}</Pill>
          {card && <Pill>Reconnaissance {card.recog.c}/{card.recog.n}</Pill>}
          {card && <Pill>Rappel {card.recall.c}/{card.recall.n}</Pill>}
          {flags?.difficult && <Pill tone="bad">Difficile</Pill>}
        </div>
      )}
    </div>
  );
}

export function GrammarStep({ lessonId }: { lessonId: string }) {
  const ref = LESSON_BY_ID[lessonId];
  if (!ref) return null;
  return (
    <div className="animate-pop">
      <p className="text-[13px] font-semibold text-orange-ink">Grammaire</p>
      <GrammarCard lessonId={lessonId} />
    </div>
  );
}

export function GrammarCard({ lessonId }: { lessonId: string }) {
  const G = LESSON_BY_ID[lessonId]?.lesson.grammar;
  if (!G) return null;
  return (
    <div>
      <h2 className="mt-1 text-[26px] font-semibold leading-tight">{G.title}</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
        <Rich text={G.explanation} />
      </p>
      <div className="mt-5 space-y-3">
        {G.rules.map((r) => (
          <Card key={r.rule} className="border-l-4 border-l-forest/60 p-4">
            <p className="text-sm font-semibold text-forest">{r.rule}</p>
            <p className="mt-2 flex items-start gap-1 text-[15px]">
              <span className="flex-1 font-medium">{r.example}</span>
              <SpeakInline text={r.example} className="-mt-1" />
            </p>
            <p className="text-sm text-muted">{r.fr}</p>
          </Card>
        ))}
      </div>
      {G.pitfall && (
        <p className="mt-4 flex gap-2.5 rounded-[var(--radius-card)] bg-orange-soft p-4 text-sm leading-relaxed">
          <Icon name="info" size={18} className="mt-0.5 shrink-0 text-orange-ink" />
          <span>
            <Rich text={G.pitfall} />
          </span>
        </p>
      )}
    </div>
  );
}

export function TextView({ text, compact }: { text: LessonText; compact?: boolean }) {
  const s = useAppState();
  const [showFr, setShowFr] = useState(false);
  const isListening = text.kind === "listening";
  const [showTranscript, setShowTranscript] = useState(!isListening);
  const player = useDialoguePlayer(text.lines);
  const tts = useTts();
  const canTranslate = !!text.translation?.length && (s?.settings.showTranslations ?? true);
  return (
    <div className={compact ? "" : "animate-pop"}>
      {!compact && <p className="text-[13px] font-semibold text-teal-ink">{isListening ? "Écoute" : "Lecture"}</p>}
      <h2 className="mt-1 text-[26px] font-semibold leading-tight">{text.title}</h2>
      {isListening && (
        <Card className="mt-4 flex items-center gap-3 p-4">
          {tts ? (
            <>
              <Button icon={player.playing ? "pause" : "play"} onClick={() => (player.playing ? player.stop() : void player.play())}>
                {player.playing ? "Stop" : "Écouter"}
              </Button>
              <Button variant="secondary" icon="turtle" onClick={() => void player.play(true)} disabled={player.playing} aria-label="Écouter lentement">
                Lent
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted">La synthèse vocale n&apos;est pas disponible ici : lis la transcription.</p>
          )}
        </Card>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {isListening && tts && (
          <Button size="sm" variant="secondary" icon="eye" onClick={() => setShowTranscript((v) => !v)}>
            {showTranscript ? "Masquer la transcription" : "Afficher la transcription"}
          </Button>
        )}
        {canTranslate && (showTranscript || !tts) && (
          <Button size="sm" variant="secondary" icon="translate" onClick={() => setShowFr((v) => !v)}>
            {showFr ? "Masquer la traduction" : "Traduction"}
          </Button>
        )}
      </div>
      {(showTranscript || !tts) && (
        <div className="mt-4 space-y-3">
          {text.lines.map((line, i) => {
            const { speaker, text: t } = stripSpeaker(line);
            return (
              <div key={i} className={cx("rounded-[var(--radius-control)] border px-4 py-3 transition-colors", player.active === i ? "border-teal/30 bg-teal-soft" : "border-line/70 bg-paper")}>
                <p className="text-[15.5px] leading-relaxed">
                  {speaker && <span className="mr-1.5 font-semibold text-forest">{speaker}:</span>}
                  {t}
                </p>
                {showFr && text.translation?.[i] && <p className="mt-1.5 text-sm text-muted">{text.translation[i]}</p>}
              </div>
            );
          })}
        </div>
      )}
      {isListening && !showTranscript && tts && <p className="mt-6 text-center text-sm text-muted">Écoute le dialogue une ou deux fois, puis réponds aux questions. Tu peux réécouter pendant les questions.</p>}
    </div>
  );
}
