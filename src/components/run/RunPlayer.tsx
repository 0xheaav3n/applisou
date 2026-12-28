"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ALL_LESSONS, LESSON_BY_ID } from "@/content";
import { currentWorld } from "@/lib/engine/progression";
import { RunCoach, RunSceneBand, TrailProgress } from "./RunDecor";
import type { Exercise, Skill } from "@/content/schema";
import { stopSpeaking } from "@/lib/audio/speech";
import { getText, isGraded, type Step } from "@/lib/engine/runs";
import type { ReviewKind } from "@/lib/engine/srs";
import { askAi, useAiStatus } from "@/lib/professor";
import { introduceWords, recordAnswer, recordSpeaking, recordWriting, saveRun } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";
import type { Run } from "@/lib/state/types";
import { Companion } from "@/components/Companion";
import { Icon } from "@/components/ui/Icon";
import { companionStage, levelInfo, type CompanionStage } from "@/lib/engine/gamification";
import { Button, cx, Spinner } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { SpeakInline } from "./audio";
import { ActionBar, ExerciseView, setQuietFeedback, type Outcome } from "./exercises";
import { SpeakStep } from "./SpeakStep";
import { GrammarCard, GrammarStep, IntroStep, Rich, SectionStep, TextView, WordCard } from "./steps";
import { AiAnswer, WriteStep } from "./WriteStep";

const REVIEW_KINDS: ReviewKind[] = ["recognition", "recall", "listening", "cloze"];

function reviewKindOf(e: Exercise): ReviewKind | undefined {
  if (!e.wordId) return undefined;
  const k = e.id.split(":")[2];
  if (REVIEW_KINDS.includes(k as ReviewKind)) return k as ReviewKind;
  if (k === "syn" || k === "ant") return "recognition";
  // authored exercises linked to a word: production counts as recall
  return e.type === "mcq" ? "recognition" : "recall";
}

function defaultSkill(step: Step): Skill {
  if (step.kind === "speak") return "speaking";
  if (step.kind === "write") return "writing";
  if (step.kind === "exercise") return step.exercise.skill ?? (step.exercise.type === "dictation" ? "listening" : "grammar");
  return "grammar";
}

export interface RunPlayerProps {
  runKey: string;
  exitHref: string;
  /** exam mode: no immediate feedback, no retries */
  exam?: boolean;
  level?: string;
  onComplete: (run: Run) => void;
}

export function RunPlayer({ runKey, exitHref, exam, level, onComplete }: RunPlayerProps) {
  const s = useAppState();
  const run = s?.runs[runKey];
  const [pending, setPending] = useState<{ step: Step; outcome: Outcome; index: number } | null>(null);
  const [explain, setExplain] = useState<Step | null>(null);
  const [textOpenFor, setTextOpenFor] = useState<string | null>(null);
  const completed = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuietFeedback(!!exam);
    return () => {
      setQuietFeedback(false);
      stopSpeaking();
    };
  }, [exam]);

  const finished = !!run && run.index >= run.steps.length && !pending;
  useEffect(() => {
    if (finished && run && !completed.current) {
      completed.current = true;
      onComplete(run);
    }
  }, [finished, run, onComplete]);

  const currentId = pending ? pending.step.id : run?.steps[run.index]?.id;
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
    stopSpeaking();
  }, [currentId]);

  if (!run) return null;
  if (finished) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Spinner className="text-forest" />
      </div>
    );
  }

  const index = pending ? pending.index : run.index;
  // consecutive right answers, shown as a little streak while practising (never during exams)
  let combo = 0;
  for (let i = run.results.length - 1; i >= 0 && run.results[i].correct && !run.results[i].skipped; i--) combo++;
  const hot = !exam && combo >= 3;
  const step = pending ? pending.step : run.steps[run.index];
  const total = run.steps.length;
  const stage = s ? companionStage(levelInfo(s.xp).level) : 1;
  const equipped = s?.inventory.equipped ?? {};
  // the stop the lesson belongs to (or where Lisa is, for reviews and practice)
  const lessonId = runKey.startsWith("lesson:") ? runKey.slice(7) : null;
  const worldId = (lessonId && LESSON_BY_ID[lessonId]?.world.id) || (s ? currentWorld(s).id : null);

  const advance = () => {
    update((st) => {
      const r = st.runs[runKey];
      if (!r) return;
      if (step.kind === "word") introduceWords(st, [step.wordId]);
      r.index = Math.min(r.index + 1, r.steps.length);
      saveRun(st, r);
    });
  };

  const answer = (o: Outcome) => {
    const isRetry = step.id.endsWith("~retry");
    const skill = defaultSkill(step);
    const ex = step.kind === "exercise" || step.kind === "speak" || step.kind === "write" ? step.exercise : null;
    update((st) => {
      const r = st.runs[runKey];
      if (!r) return;
      if (!o.skipped || step.kind === "speak") {
        r.results.push({ stepId: step.id, correct: o.correct, skill, tag: ex?.tag, wordId: ex?.wordId, score: o.score, skipped: o.skipped || undefined });
      }
      if (step.kind === "exercise") {
        recordAnswer(st, {
          correct: o.correct,
          skill,
          tag: ex?.tag,
          wordId: isRetry ? undefined : ex?.wordId,
          reviewKind: isRetry ? undefined : reviewKindOf(step.exercise),
          typo: o.typo,
          isReview: run.kind === "review",
          xp: isRetry ? 1 : 2,
        });
        if (!o.correct && !exam && !isRetry && run.kind !== "boss") {
          r.steps.push({ ...step, id: `${step.id}~retry`, retry: true });
        }
      } else if (step.kind === "speak") {
        if (!o.skipped) recordAnswer(st, { correct: o.correct, skill: "speaking", xp: 3 });
        if (o.given) recordSpeaking(st);
      } else if (step.kind === "write") {
        recordAnswer(st, { correct: o.correct, skill: "writing", tag: ex?.tag, xp: Math.round((o.score ?? 0) * 15) });
        recordWriting(st, (o.score ?? 0) >= 1);
      }
      r.index = Math.min(r.index + 1, r.steps.length);
      saveRun(st, r);
    });
    // exams and speaking/writing move on directly; other exercises show feedback first
    if (exam || step.kind === "speak") return;
    setPending({ step, outcome: o, index: run.index });
  };

  // a reading/listening question can reopen its text
  const textStep = (() => {
    if (step.kind !== "exercise" || step.exercise.type !== "mcq" || step.exercise.audio) return null;
    if (step.exercise.skill !== "reading" && step.exercise.skill !== "listening" && !step.exercise.id.includes("-t-q")) return null;
    const pos = run.steps.findIndex((x) => x.id === step.id.replace("~retry", ""));
    for (let i = pos - 1; i >= Math.max(0, pos - 8); i--) {
      const st = run.steps[i];
      if (st.kind === "text") return st;
    }
    return null;
  })();

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-[560px] md:max-w-[680px] flex-col">
      <header className="pt-safe sticky top-0 z-30 overflow-hidden bg-cream/90 px-3 pb-2 backdrop-blur-xl">
        <h1 className="sr-only">{exam ? "Examen" : "Exercices"}, question {Math.min(index + 1, total)} sur {total}</h1>
        {worldId && <RunSceneBand worldId={worldId} exam={exam} />}
        <div className="relative flex items-center gap-2 pt-1">
          <Link href={exitHref} aria-label="Quitter (la progression est enregistrée)" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-faint transition-colors hover:bg-ink/5 active:bg-ink/10" onClick={() => stopSpeaking()}>
            <Icon name="x" size={26} strokeWidth={2.6} />
          </Link>
          <TrailProgress value={index / total} hot={hot} exam={exam} stage={stage} equipped={equipped} />
          <AnimatePresence mode="popLayout">
            {hot ? (
              <motion.span
                key={`combo-${combo}`}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 16 }}
                className="flex w-14 items-center justify-end gap-0.5 pr-1 text-[16px] font-black tabular-nums text-orange"
                aria-label={`${combo} bonnes réponses d'affilée`}
              >
                <Icon name="flame" size={20} fill="currentColor" className="flame" />
                {combo}
              </motion.span>
            ) : (
              <span key="count" className="w-14 pr-2 text-right text-[13.5px] font-extrabold tabular-nums text-muted">
                {Math.min(index + 1, total)}/{total}
              </span>
            )}
          </AnimatePresence>
        </div>
        {step.kind === "exercise" && step.retry && !pending && (
          <p className="relative mx-auto mt-2 flex w-fit items-center gap-1.5 rounded-full bg-orange-soft px-3 py-1 text-[12px] font-semibold text-orange-ink">
            <Icon name="repeat" size={13} /> On y revient : deuxième chance
          </p>
        )}
      </header>

      <div ref={scroller} className="flex-1 px-5 pb-48 pt-4">
        <AnimatePresence mode="wait">
          <motion.div key={step.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}>
            <StepBody step={step} pending={pending?.outcome ?? null} onAnswer={answer} exam={exam} level={level} />
            {textStep && (
              <button type="button" onClick={() => setTextOpenFor(step.id)} className="mt-5 inline-flex h-11 items-center gap-1.5 rounded-full border border-line/80 bg-paper px-4 text-sm font-semibold text-teal-ink transition-colors active:bg-cream-2">
                <Icon name={textStep.kind === "text" && getText(textStep.ref)?.kind === "listening" ? "ear" : "book"} size={17} />
                {textStep.kind === "text" && getText(textStep.ref)?.kind === "listening" ? "Réécouter le dialogue" : "Revoir le texte"}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {!isGraded(step) && !pending && (
        <ActionBar>
          <Button full size="lg" onClick={advance}>
            {step.kind === "intro" ? "Commencer" : step.kind === "section" ? "C'est parti" : step.kind === "text" ? "Aux questions" : "Continuer"}
          </Button>
        </ActionBar>
      )}

      <RunCoach key={step.id} stage={stage} equipped={equipped} show={!exam && !pending && step.kind === "exercise"} />

      {pending && <FeedbackBar outcome={pending.outcome} step={pending.step} combo={combo} onExplain={() => setExplain(pending.step)} onContinue={() => setPending(null)} />}

      <Sheet open={!!explain} onClose={() => setExplain(null)} title="Explication">
        {explain && <Explain step={explain} outcome={pending?.outcome ?? null} level={level} />}
      </Sheet>
      <Sheet open={textOpenFor === step.id} onClose={() => setTextOpenFor(null)} title="Le texte">
        {textStep?.kind === "text" && getText(textStep.ref) && <TextView text={getText(textStep.ref)!} compact />}
      </Sheet>
    </div>
  );
}

function StepBody({ step, pending, onAnswer, exam, level }: { step: Step; pending: Outcome | null; onAnswer: (o: Outcome) => void; exam?: boolean; level?: string }) {
  switch (step.kind) {
    case "intro":
      return <IntroStep lessonId={step.lessonId} />;
    case "section":
      return <SectionStep title={step.title} subtitle={step.subtitle} />;
    case "word":
      return <WordCard wordId={step.wordId} />;
    case "grammar":
      return <GrammarStep lessonId={step.lessonId} />;
    case "text": {
      const t = getText(step.ref);
      return t ? <TextView text={t} /> : null;
    }
    case "exercise":
      return <ExerciseView key={step.id} e={step.exercise} tiles={step.order} answered={pending} onAnswer={onAnswer} stepId={step.id} />;
    case "speak":
      return <SpeakStep key={step.id} e={step.exercise} onAnswer={onAnswer} exam={exam} />;
    case "write":
      return pending ? <WriteDone outcome={pending} model={step.exercise.model} /> : <WriteStep key={step.id} e={step.exercise} onAnswer={onAnswer} exam={exam} level={level} />;
  }
}

function WriteDone({ outcome, model }: { outcome: Outcome; model: string }) {
  return (
    <div className="animate-pop">
      <p className="mb-2 text-[13px] font-semibold text-orange-ink">Écriture</p>
      <h2 className="text-[24px] font-semibold">Ton texte</h2>
      <p className="mt-3 whitespace-pre-wrap rounded-[var(--radius-card)] border border-line/80 bg-paper p-4 text-[15px] leading-relaxed">{outcome.given}</p>
      <h3 className="mt-6 text-[17px] font-semibold">Exemple de réponse</h3>
      <p className="mt-2 rounded-[var(--radius-card)] bg-teal-soft/60 p-4 font-display text-[15px] italic leading-relaxed">{model}</p>
    </div>
  );
}

function FeedbackBar({ outcome, step, combo, onExplain, onContinue }: { outcome: Outcome; step: Step; combo: number; onExplain: () => void; onContinue: () => void }) {
  const s = useAppState();
  const ex = step.kind === "exercise" || step.kind === "write" ? step.exercise : null;
  const good = outcome.correct;
  const title = step.kind === "write" ? `Score indicatif : ${Math.round((outcome.score ?? 0) * 100)}/100` : good ? (outcome.typo ? "Correct — attention à l'orthographe" : combo >= 3 ? `${combo} d'affilée !` : pickPraise(step.id)) : "Pas tout à fait";
  const showExpected = step.kind === "exercise" && (!good || outcome.typo) && outcome.expected && step.exercise.type !== "match";
  const englishExpected = step.kind === "exercise" && step.exercise.type !== "mcq" && !(step.exercise.type === "translate" && step.exercise.direction === "en-fr");
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      className={cx("fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[560px] md:max-w-[680px] rounded-t-[var(--radius-sheet)] border-t-2 px-5 pt-4 pb-safe shadow-[var(--shadow-float)]", good ? "border-good/25 bg-good-soft" : "border-bad/25 bg-bad-soft")}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3">
        <motion.span initial={{ scale: 0.3, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-full text-paper", good ? "bg-good shadow-[0_3px_0_var(--color-good-edge)]" : "bg-bad shadow-[0_3px_0_var(--color-bad-edge)]")}>
          <Icon name={good ? "check" : "x"} size={24} strokeWidth={3} />
        </motion.span>
        <p className={cx("min-w-0 flex-1 text-[22px] font-black leading-tight", good ? "text-good" : "text-bad")}>{title}</p>
        {s && <ReactingPony good={good} combo={combo} stage={companionStage(levelInfo(s.xp).level)} equipped={s.inventory.equipped} />}
      </div>
      {showExpected && (
        <p className="mt-3 flex items-start gap-1 rounded-xl bg-paper/70 px-3 py-2.5 text-[15px]">
          <span className="flex-1">
            <span className="text-muted">Réponse : </span>
            <span className="font-semibold">{outcome.expected}</span>
          </span>
          {englishExpected && <SpeakInline text={outcome.expected!} className="-mt-1" />}
        </p>
      )}
      {ex?.explanation && (!good || step.kind === "write") && (
        <p className="mt-2.5 line-clamp-3 text-[14px] leading-snug text-ink/85">
          <Rich text={ex.explanation} />
        </p>
      )}
      <div className="flex gap-3 pb-3 pt-4">
        {(ex?.explanation || ex?.tag) && step.kind === "exercise" && (
          <Button variant="secondary" size="lg" icon="bulb" onClick={onExplain} className="shrink-0 whitespace-nowrap">
            Pourquoi ?
          </Button>
        )}
        <Button full size="lg" variant={good ? "primary" : "danger"} onClick={onContinue} autoFocus>
          Continuer
        </Button>
      </div>
    </motion.div>
  );
}

/**
 * Come Back reacts to the answer: a nod when it is right, a jump with sparkles on a streak,
 * a little shake of the head (never a scolding) when it is wrong.
 */
function ReactingPony({ good, combo, stage, equipped }: { good: boolean; combo: number; stage: CompanionStage; equipped: Record<string, string> }) {
  const reduce = useReducedMotion();
  const streak = good && combo >= 3;
  const move = reduce ? undefined : streak ? { y: [0, -18, 0, -7, 0], rotate: [0, -5, 4, 0, 0] } : good ? { rotate: [0, 7, -1, 7, 0], y: [0, 2, 0, 2, 0] } : { x: [0, -4, 4, -3, 2, 0] };
  return (
    <span className="relative -my-3 shrink-0">
      <motion.span className="block" animate={move} transition={{ duration: streak ? 0.9 : 0.75, ease: "easeOut", delay: 0.15 }} style={{ transformOrigin: "50% 90%" }}>
        <Companion size={64} stage={stage} equipped={equipped} mood={streak ? "cheer" : good ? "happy" : "sad"} float={false} label={good ? "Come Back est content" : "Come Back t'encourage"} />
      </motion.span>
      {streak && !reduce &&
        [0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute left-1/2 top-1/3 h-2 w-2 rotate-45 rounded-[2px] bg-sun"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
            animate={{ x: [-26, 26, -14, 18][i], y: [-30, -26, -40, -38][i], opacity: [0, 1, 0], scale: [0.4, 1, 0.6] }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: "easeOut" }}
          />
        ))}
    </span>
  );
}

const PRAISE = ["Bravo !", "Excellent !", "Parfait !", "Bien joué !", "Exactement !", "Super !"];
function pickPraise(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return PRAISE[Math.abs(h) % PRAISE.length];
}

function Explain({ step, outcome, level }: { step: Step; outcome: Outcome | null; level?: string }) {
  const ai = useAiStatus();
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ reply?: string; error?: string } | null>(null);
  if (step.kind !== "exercise") return null;
  const ex = step.exercise;
  const lesson = ex.tag ? ALL_LESSONS.find((l) => l.lesson.tag === ex.tag) : undefined;
  return (
    <div>
      {ex.explanation && (
        <p className="rounded-[var(--radius-card)] border border-line/80 bg-paper p-4 text-[15px] leading-relaxed">
          <Rich text={ex.explanation} />
        </p>
      )}
      {outcome && !outcome.correct && outcome.given && (
        <p className="mt-3 text-sm text-muted">
          Ta réponse : <span className="font-medium text-bad">{outcome.given}</span>
        </p>
      )}
      {lesson && (
        <div className="mt-5">
          <p className="mb-1 text-[13px] font-semibold text-muted">Rappel de la leçon « {lesson.lesson.titleFr} »</p>
          <GrammarCard lessonId={lesson.lesson.id} />
        </div>
      )}
      {ai?.enabled && (
        <div className="mt-5">
          <Button
            variant="secondary"
            icon="sparkle"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              const q = describeExercise(ex);
              setRes(
                await askAi({
                  mode: "explain",
                  text: `${q}\nRéponse de l'élève : ${outcome?.given ?? "—"}\nRéponse attendue : ${outcome?.expected ?? "—"}`,
                  level,
                }),
              );
              setBusy(false);
            }}
          >
            {busy && <Spinner className="h-4 w-4" />}
            Demander au professeur IA
          </Button>
          {res?.reply && <AiAnswer text={res.reply} />}
          {res?.error && <p className="mt-2 text-sm text-bad">{res.error}</p>}
        </div>
      )}
    </div>
  );
}

function describeExercise(e: Exercise): string {
  switch (e.type) {
    case "mcq":
      return `QCM : ${e.prompt} Options : ${e.options.join(" / ")}`;
    case "fill":
      return `Phrase à compléter : ${e.sentence}`;
    case "order":
      return `Remettre dans l'ordre (sens : ${e.translation})`;
    case "translate":
      return `Traduire : ${e.source}`;
    case "correct":
      return `Corriger la phrase : ${e.incorrect}`;
    case "dictation":
      return `Dictée`;
    default:
      return e.type;
  }
}
