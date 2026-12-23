import type { Exercise } from "@/content/schema";
import { YARD_THEME_BY_ID, type YardPhrase } from "@/content/yard";
import type { AppState, Run } from "@/lib/state/types";
import { hashString, rng, sample, shuffle } from "./random";
import { exerciseStep, type Step } from "./runs";
import { makeMatch, makeVocabExercise } from "./vocabExercises";

/** Word tiles of a phrase (final punctuation stays on the last tile, as in authored order exercises). */
const tiles = (en: string) => en.split(" ");

function phraseListening(p: YardPhrase, others: YardPhrase[], rand: () => number, i: number): Exercise {
  const wrong = sample(
    others.filter((o) => o.fr !== p.fr),
    3,
    rand,
  ).map((o) => o.fr);
  return {
    id: `yard:l:${hashString(p.en)}:${i}`,
    type: "mcq",
    prompt: "Écoute la consigne et choisis ce qu'elle veut dire.",
    audio: p.en,
    options: [p.fr, ...wrong],
    answer: 0,
    explanation: `« ${p.en} » — ${p.fr}${p.note ? ` ${p.note}` : ""}`,
    skill: "listening",
  };
}

function phraseOrder(p: YardPhrase, i: number): Exercise {
  return {
    id: `yard:o:${hashString(p.en)}:${i}`,
    type: "order",
    words: tiles(p.en),
    translation: p.fr,
    explanation: p.note ?? `« ${p.en} » — ${p.fr}`,
    skill: "grammar",
  };
}

/**
 * A short session on one theme of stable English: new words first, then words and instructions mixed
 * (recognition, listening, cloze, recall, word order) and two phrases to say aloud.
 */
export function buildYardRun(state: AppState, themeId: string, seed = Date.now()): Run | null {
  const theme = YARD_THEME_BY_ID[themeId];
  if (!theme) return null;
  const rand = rng((hashString(themeId) ^ seed) >>> 0);
  const steps: Step[] = [];
  let n = 0;
  const id = () => `yard-${themeId}#${n++}`;

  const fresh = theme.words.filter((w) => !state.srs[w]);
  for (const w of fresh) steps.push({ id: id(), kind: "word", wordId: w });

  const words = shuffle(theme.words, rand);
  steps.push(exerciseStep(makeMatch(words.slice(0, 5), 6), rand, id()));
  const kinds = ["recognition", "listening", "cloze", "recognition", "cloze", "recall", "recall"] as const;
  words.slice(0, kinds.length).forEach((w, i) => steps.push(exerciseStep(makeVocabExercise(w, kinds[i], 6), rand, id())));

  const phrases = shuffle(theme.phrases, rand);
  phrases.slice(0, 3).forEach((p, i) => steps.push(exerciseStep(phraseListening(p, theme.phrases, rand, i), rand, id())));
  phrases.slice(3, 5).forEach((p, i) => steps.push(exerciseStep(phraseOrder(p, i), rand, id())));
  steps.push(exerciseStep(makeMatch(words.slice(5, 10), 7), rand, id()));
  for (const p of phrases.slice(0, 2)) {
    steps.push({ id: id(), kind: "speak", exercise: { id: `yard:s:${hashString(p.en)}`, type: "speak", text: p.en, translation: p.fr, tip: p.note } });
  }

  const now = Date.now();
  return { key: `yard:${themeId}`, kind: "practice", refId: themeId, steps, index: 0, results: [], startedAt: now, updatedAt: now };
}
