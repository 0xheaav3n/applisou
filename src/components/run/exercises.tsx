"use client";

import { motion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";
import type { Exercise } from "@/content/schema";
import { checkAnswer } from "@/lib/engine/answer";
import { hashString, rng, shuffle } from "@/lib/engine/random";
import { sfx } from "@/lib/audio/sfx";
import { haptic } from "@/lib/haptics";
import { useAppState } from "@/lib/state/store";
import { Icon } from "@/components/ui/Icon";
import { Button, cx } from "@/components/ui/primitives";
import { AudioButton } from "./audio";

export interface Outcome {
  correct: boolean;
  typo?: boolean;
  score?: number;
  skipped?: boolean;
  /** what the learner gave, for display */
  given?: string;
  /** the reference answer */
  expected?: string;
}

/** Fixed bottom action area (above the safe area). */
export function ActionBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[560px] md:max-w-[680px] border-t-2 border-line bg-cream/95 px-5 pt-3.5 backdrop-blur-xl pb-safe", className)}>
      <div className="flex gap-3 pb-3">{children}</div>
    </div>
  );
}

/** Fills the blank (and drops the "(hint)" that may follow it). */
export function fillBlank(sentence: string, answer: string): string {
  return sentence.replace(/___(\s*\([^)]*\))?/, answer);
}

export function expectedAnswer(e: Exercise): string {
  switch (e.type) {
    case "mcq":
      return e.options[e.answer];
    case "fill":
      return fillBlank(e.sentence, e.answers[0]);
    case "order":
      return e.words.join(" ");
    case "translate":
    case "correct":
    case "dictation":
      return e.answers[0];
    case "speak":
      return e.text;
    case "write":
      return e.model;
    case "match":
      return e.pairs.map((p) => `${p[0]} = ${p[1]}`).join(" · ");
  }
}

function Prompt({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-5">
      <h2 className="text-[25px] font-bold leading-[1.22]">{children}</h2>
      {sub && <p className="mt-1.5 text-[14px] text-muted">{sub}</p>}
    </div>
  );
}

const typeLabel: Partial<Record<Exercise["type"], string>> = {
  fill: "Complète la phrase",
  order: "Remets les mots dans l'ordre",
  translate: "Traduis",
  correct: "Corrige la phrase",
  dictation: "Dictée",
  match: "Associe les paires",
};

export function ExerciseView({ e, tiles, answered, onAnswer, stepId }: { e: Exercise; tiles?: string[]; answered: Outcome | null; onAnswer: (o: Outcome) => void; stepId: string }) {
  const locked = !!answered;
  const label = typeLabel[e.type];
  return (
    <div className="animate-pop">
      {label && <p className="mb-2 text-[13px] font-semibold text-teal-ink">{label}</p>}
      {e.type === "mcq" && <Mcq e={e} locked={locked} answered={answered} onAnswer={onAnswer} />}
      {e.type === "fill" && <Fill e={e} locked={locked} answered={answered} onAnswer={onAnswer} />}
      {e.type === "order" && <Order e={e} tiles={tiles ?? e.words} locked={locked} onAnswer={onAnswer} />}
      {(e.type === "translate" || e.type === "correct" || e.type === "dictation") && <FreeText e={e} locked={locked} answered={answered} onAnswer={onAnswer} />}
      {e.type === "match" && <Match e={e} locked={locked} onAnswer={onAnswer} seed={stepId} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */

let quiet = false;
/** Exams give no correct/wrong signal while answering. */
export function setQuietFeedback(v: boolean) {
  quiet = v;
}

function feedbackFx(correct: boolean) {
  if (quiet) return sfx("tap");
  sfx(correct ? "correct" : "wrong");
  haptic(correct ? "success" : "error");
}

function Mcq({ e, locked, answered, onAnswer }: { e: Extract<Exercise, { type: "mcq" }>; locked: boolean; answered: Outcome | null; onAnswer: (o: Outcome) => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const submit = () => {
    if (sel === null) return;
    const correct = sel === e.answer;
    feedbackFx(correct);
    onAnswer({ correct, given: e.options[sel], expected: e.options[e.answer] });
  };
  return (
    <>
      {e.audio ? (
        <div className="mb-6">
          <Prompt>{e.prompt}</Prompt>
          <AudioButton text={e.audio} size="lg" autoPlay />
        </div>
      ) : (
        <Prompt sub={e.promptFr}>{e.prompt}</Prompt>
      )}
      <div className="space-y-2.5" role="radiogroup">
        {e.options.map((o, i) => {
          const isAnswer = locked && i === e.answer;
          const isWrongPick = locked && i === sel && i !== e.answer;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={sel === i}
              disabled={locked}
              onClick={() => {
                setSel(i);
                sfx("tap");
              }}
              className={cx(
                "edge flex min-h-[60px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[16.5px] font-semibold leading-snug transition-[border-color,background-color] duration-150",
                isAnswer
                  ? "border-good bg-good-soft text-good-edge [--edge-c:var(--color-good)]"
                  : isWrongPick
                    ? "animate-shake border-bad bg-bad-soft text-bad-edge [--edge-c:var(--color-bad)]"
                    : !locked && sel === i
                      ? "border-forest bg-forest/10 [--edge-c:var(--color-forest)]"
                      : "border-line bg-paper [--edge-c:var(--color-line)]",
              )}
            >
              <span className={cx("grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 text-[13px] font-extrabold transition-colors", isAnswer ? "border-good bg-paper" : isWrongPick ? "border-bad bg-paper" : sel === i && !locked ? "border-forest bg-forest text-paper" : "border-line text-muted")}>
                {isAnswer ? <Icon name="check" size={16} className="text-good" /> : isWrongPick ? <Icon name="x" size={16} className="text-bad" /> : String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{o}</span>
            </button>
          );
        })}
      </div>
      {!answered && (
        <ActionBar>
          <Button full size="lg" disabled={sel === null} onClick={submit}>
            Vérifier
          </Button>
        </ActionBar>
      )}
    </>
  );
}

function Fill({ e, locked, answered, onAnswer }: { e: Extract<Exercise, { type: "fill" }>; locked: boolean; answered: Outcome | null; onAnswer: (o: Outcome) => void }) {
  const [val, setVal] = useState("");
  const s = useAppState();
  const [before, after] = e.sentence.split("___");
  const submit = () => {
    if (!val.trim()) return;
    const r = checkAnswer(val, e.answers, { allowTypos: !e.bank });
    const correct = r.status !== "wrong";
    feedbackFx(correct);
    onAnswer({ correct, typo: r.status === "typo", given: val, expected: fillBlank(e.sentence, r.status === "wrong" ? e.answers[0] : r.matched) });
  };
  return (
    <>
      <div className="rounded-[var(--radius-card)] border border-line/80 bg-paper p-5 text-[1.2rem] leading-[2.4rem]">
        {before}
        {e.bank ? (
          <span className={cx("mx-1 inline-block min-w-20 rounded-lg border-b-2 px-2 text-center font-semibold", val ? "border-forest text-forest" : "border-faint text-transparent", locked && (answered?.correct ? "border-good text-good" : "border-bad text-bad"))}>{val || "…"}</span>
        ) : (
          <input
            aria-label="Réponse"
            value={val}
            disabled={locked}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onChange={(ev) => setVal(ev.target.value)}
            onKeyDown={(ev) => ev.key === "Enter" && submit()}
            className={cx("mx-1 inline-block w-36 rounded-lg border-b-2 bg-cream-2/60 px-2 py-0.5 text-center font-semibold outline-none focus:border-forest", locked ? (answered?.correct ? "border-good text-good" : "border-bad text-bad") : "border-faint")}
            style={{ width: `${Math.max(7, val.length + 2)}ch` }}
          />
        )}
        {after}
      </div>
      {e.hint && <p className="mt-3 text-sm text-muted">Indice : {e.hint}</p>}
      {e.translation && (s?.settings.showTranslations ?? true) && <p className="mt-2 text-sm italic text-muted">{e.translation}</p>}
      {e.bank && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {e.bank.map((w) => (
            <button
              key={w}
              type="button"
              disabled={locked}
              onClick={() => {
                setVal(val === w ? "" : w);
                sfx("tap");
              }}
              className={cx("edge edge-sm min-h-12 rounded-xl border-2 px-4 py-2 text-[16px] font-bold transition-[border-color,background-color]", val === w ? "border-forest bg-forest/10 text-forest [--edge-c:var(--color-forest)]" : "border-line bg-paper [--edge-c:var(--color-line)]")}
            >
              {w}
            </button>
          ))}
        </div>
      )}
      {!answered && (
        <ActionBar>
          <Button full size="lg" disabled={!val.trim()} onClick={submit}>
            Vérifier
          </Button>
        </ActionBar>
      )}
    </>
  );
}

function Order({ e, tiles, locked, onAnswer }: { e: Extract<Exercise, { type: "order" }>; tiles: string[]; locked: boolean; onAnswer: (o: Outcome) => void }) {
  // track tile indexes (words can repeat)
  const [picked, setPicked] = useState<number[]>([]);
  const sentence = picked.map((i) => tiles[i]).join(" ");
  const submit = () => {
    const accepted = [e.words.join(" "), ...(e.alternatives ?? [])];
    const r = checkAnswer(sentence, accepted, { allowTypos: false });
    const correct = r.status === "correct";
    feedbackFx(correct);
    onAnswer({ correct, given: sentence, expected: e.words.join(" ") });
  };
  return (
    <>
      <Prompt sub="Construis la phrase anglaise en touchant les mots.">{e.translation}</Prompt>
      <div className="flex min-h-[7.5rem] flex-wrap content-start gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-line bg-paper/50 p-3" aria-label="Ta phrase">
        {picked.map((ti, k) => (
          <motion.button
            layout
            key={ti}
            type="button"
            disabled={locked}
            onClick={() => setPicked(picked.filter((_, j) => j !== k))}
            className="edge edge-sm min-h-12 rounded-xl border-2 border-forest/40 bg-paper px-3.5 py-2 text-[16px] font-bold text-forest [--edge-c:rgba(43,122,75,0.4)]"
          >
            {tiles[ti]}
          </motion.button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {tiles.map((t, i) => {
          const used = picked.includes(i);
          return (
            <motion.button
              layout
              key={i}
              type="button"
              disabled={locked || used}
              onClick={() => {
                setPicked([...picked, i]);
                sfx("tap");
              }}
              className={cx("min-h-12 rounded-xl border-2 px-3.5 py-2 text-[16px] font-bold transition-[background-color,border-color]", used ? "border-transparent bg-cream-2 text-transparent" : "edge edge-sm border-line bg-paper [--edge-c:var(--color-line)]")}
            >
              {t}
            </motion.button>
          );
        })}
      </div>
      {e.distractors?.length ? <p className="mt-3 text-xs text-muted">Attention : certains mots sont en trop.</p> : null}
      {!locked && (
        <ActionBar>
          <Button variant="secondary" size="lg" icon="refresh" aria-label="Recommencer" onClick={() => setPicked([])} disabled={!picked.length} />
          <Button full size="lg" disabled={!picked.length} onClick={submit}>
            Vérifier
          </Button>
        </ActionBar>
      )}
    </>
  );
}

function FreeText({ e, locked, answered, onAnswer }: { e: Extract<Exercise, { type: "translate" | "correct" | "dictation" }>; locked: boolean; answered: Outcome | null; onAnswer: (o: Outcome) => void }) {
  const [val, setVal] = useState(e.type === "correct" ? e.incorrect : "");
  const s = useAppState();
  const submit = () => {
    if (!val.trim()) return;
    if (e.type === "correct" && val.trim() === e.incorrect.trim()) {
      // unchanged sentence = wrong (the sentence always contains a mistake)
      feedbackFx(false);
      return onAnswer({ correct: false, given: val, expected: e.answers[0] });
    }
    const r = checkAnswer(val, e.answers, { allowTypos: true });
    const correct = r.status !== "wrong";
    feedbackFx(correct);
    onAnswer({ correct, typo: r.status === "typo", given: val, expected: r.status === "wrong" ? r.closest : r.matched });
  };
  return (
    <>
      {e.type === "translate" && (
        <Prompt sub={e.direction === "fr-en" ? "Écris la phrase en anglais." : "Écris la phrase en français."}>
          <span className="flex items-start gap-2">
            <span className="mt-1.5 rounded-md bg-cream-2 px-1.5 py-0.5 text-[11px] font-bold text-muted">{e.direction === "fr-en" ? "FR" : "EN"}</span>
            <span>{e.source}</span>
          </span>
        </Prompt>
      )}
      {e.type === "correct" && (
        <Prompt sub="Cette phrase contient une erreur. Corrige-la directement dans le champ.">
          <span className="text-bad line-through decoration-bad/40">{e.incorrect}</span>
        </Prompt>
      )}
      {e.type === "dictation" && (
        <div className="mb-5">
          <Prompt sub="Écoute et écris exactement ce que tu entends.">Écris ce que tu entends</Prompt>
          <AudioButton text={e.audio} size="lg" autoPlay />
          {e.translation && (s?.settings.showTranslations ?? true) && locked && <p className="mt-3 text-sm italic text-muted">{e.translation}</p>}
        </div>
      )}
      <textarea
        aria-label="Ta réponse"
        value={val}
        disabled={locked}
        rows={3}
        autoCapitalize="sentences"
        autoCorrect="off"
        spellCheck={false}
        onChange={(ev) => setVal(ev.target.value)}
        onKeyDown={(ev) => {
          if (ev.key === "Enter" && !ev.shiftKey) {
            ev.preventDefault();
            submit();
          }
        }}
        placeholder={e.type === "translate" && e.direction === "en-fr" ? "Ta traduction…" : "Type in English…"}
        className={cx("w-full resize-none rounded-[var(--radius-card)] border-2 bg-paper p-4 text-[17px] leading-relaxed outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10", locked ? (answered?.correct ? "border-good" : "border-bad") : "border-line/90")}
      />
      {!answered && (
        <ActionBar>
          <Button full size="lg" disabled={!val.trim()} onClick={submit}>
            Vérifier
          </Button>
        </ActionBar>
      )}
    </>
  );
}

function Match({ e, locked, onAnswer, seed }: { e: Extract<Exercise, { type: "match" }>; locked: boolean; onAnswer: (o: Outcome) => void; seed: string }) {
  const rand = useMemo(() => rng(hashString(seed)), [seed]);
  const left = useMemo(() => shuffle(e.pairs.map((p, i) => ({ t: p[0], i })), rand), [e.pairs, rand]);
  const right = useMemo(() => shuffle(e.pairs.map((p, i) => ({ t: p[1], i })), rand), [e.pairs, rand]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<[number, number] | null>(null);

  const tryPair = (l: number | null, r: number | null) => {
    if (l === null || r === null) return;
    if (l === r) {
      const nd = [...done, l];
      setDone(nd);
      sfx("tap");
      setSelL(null);
      setSelR(null);
      if (nd.length === e.pairs.length) {
        const score = e.pairs.length / (e.pairs.length + mistakes);
        const correct = mistakes <= 1;
        feedbackFx(correct);
        setTimeout(() => onAnswer({ correct, score, given: `${mistakes} erreur${mistakes > 1 ? "s" : ""}` }), 350);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrong([l, r]);
      haptic("error");
      setTimeout(() => {
        setWrong(null);
        setSelL(null);
        setSelR(null);
      }, 500);
    }
  };

  const cell = (side: "l" | "r", item: { t: string; i: number }) => {
    const matched = done.includes(item.i);
    const selected = side === "l" ? selL === item.i : selR === item.i;
    const isWrong = wrong && (side === "l" ? wrong[0] === item.i : wrong[1] === item.i);
    return (
      <button
        key={side + item.i}
        type="button"
        disabled={locked || matched}
        onClick={() => {
          if (side === "l") {
            setSelL(item.i);
            tryPair(item.i, selR);
          } else {
            setSelR(item.i);
            tryPair(selL, item.i);
          }
        }}
        className={cx(
          "min-h-14 w-full rounded-2xl border-2 px-3 py-2 text-[15.5px] font-bold leading-tight transition-[border-color,background-color,opacity] duration-150",
          matched
            ? "border-good/25 bg-good-soft text-good opacity-70"
            : isWrong
              ? "edge edge-sm animate-shake border-bad bg-bad-soft [--edge-c:var(--color-bad)]"
              : selected
                ? "edge edge-sm border-forest bg-forest/10 [--edge-c:var(--color-forest)]"
                : "edge edge-sm border-line bg-paper [--edge-c:var(--color-line)]",
        )}
      >
        {item.t}
      </button>
    );
  };

  return (
    <>
      <Prompt sub="Touche un mot anglais, puis sa traduction.">Associe chaque mot à sa traduction</Prompt>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="space-y-2.5">{left.map((x) => cell("l", x))}</div>
        <div className="space-y-2.5">{right.map((x) => cell("r", x))}</div>
      </div>
      {mistakes > 0 && <p className="mt-4 text-center text-sm text-muted">{mistakes} erreur{mistakes > 1 ? "s" : ""}</p>}
    </>
  );
}
