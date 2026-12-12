/**
 * Compact authoring helpers for curriculum content.
 * Convention: in multiple-choice helpers the FIRST option is the correct one.
 * Options are shuffled at runtime, so authoring order never leaks the answer.
 */
import type {
  CorrectExercise,
  DictationExercise,
  Exercise,
  FillExercise,
  Lesson,
  LessonText,
  McqExercise,
  OrderExercise,
  Skill,
  SpeakExercise,
  TranslateExercise,
  WriteExercise,
} from "./schema";
import { slugify } from "./vocab";

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type Draft = DistributiveOmit<Exercise, "id">;
type Extra = { tag?: string; skill?: Skill; promptFr?: string; audio?: string };

export const mc = (prompt: string, options: string[], explanation: string, extra: Extra = {}): DistributiveOmit<McqExercise, "id"> => ({
  type: "mcq",
  prompt,
  options,
  answer: 0,
  explanation,
  ...extra,
});

export const fill = (
  sentence: string,
  answers: string[],
  explanation: string,
  extra: { hint?: string; bank?: string[]; translation?: string; tag?: string } = {},
): DistributiveOmit<FillExercise, "id"> => ({ type: "fill", sentence, answers, explanation, ...extra });

/** Builds a word-order exercise from a full sentence. Final punctuation is kept on the last tile. */
export const order = (
  sentence: string,
  translation: string,
  explanation: string,
  extra: { distractors?: string[]; alternatives?: string[]; tag?: string } = {},
): DistributiveOmit<OrderExercise, "id"> => ({
  type: "order",
  words: sentence.split(" "),
  translation,
  explanation,
  ...extra,
});

export const tr = (
  source: string,
  answers: string[],
  explanation: string,
  direction: "fr-en" | "en-fr" = "fr-en",
  tag?: string,
): DistributiveOmit<TranslateExercise, "id"> => ({ type: "translate", direction, source, answers, explanation, tag });

export const fix = (incorrect: string, answers: string[], explanation: string, tag?: string): DistributiveOmit<CorrectExercise, "id"> => ({
  type: "correct",
  incorrect,
  answers,
  explanation,
  tag,
});

export const dict = (audio: string, translation: string, extraAnswers: string[] = []): DistributiveOmit<DictationExercise, "id"> => ({
  type: "dictation",
  audio,
  answers: [audio, ...extraAnswers],
  translation,
  skill: "listening",
});

export const say = (text: string, translation: string, tip?: string): Omit<SpeakExercise, "id"> => ({
  type: "speak",
  text,
  translation,
  tip,
  skill: "speaking",
});

export const write = (
  prompt: string,
  promptFr: string,
  model: string,
  opts: { minWords?: number; target?: string[]; targetLabel?: string } = {},
): Omit<WriteExercise, "id"> => ({
  type: "write",
  prompt,
  promptFr,
  model,
  minWords: opts.minWords ?? 25,
  target: opts.target,
  targetLabel: opts.targetLabel,
  skill: "writing",
});

export const q = (prompt: string, options: string[], explanation: string): Omit<McqExercise, "id"> => ({
  type: "mcq",
  prompt,
  options,
  answer: 0,
  explanation,
});

export type TextDraft = Omit<LessonText, "questions"> & { questions: Omit<McqExercise, "id">[] };

export type LessonDraft = Omit<Lesson, "exercises" | "speaking" | "writing" | "vocab" | "text"> & {
  vocab: string[];
  text: TextDraft;
  exercises: Draft[];
  speaking: Omit<SpeakExercise, "id">[];
  writing: Omit<WriteExercise, "id">;
};

export function buildText(t: TextDraft, prefix: string): LessonText {
  const skill: Skill = t.kind === "reading" ? "reading" : "listening";
  return {
    ...t,
    questions: t.questions.map((qq, i) => ({ ...qq, id: `${prefix}-q${i + 1}`, skill })),
  };
}

/** Turns a draft into a fully identified lesson. Vocab is given as English headwords. */
export function lesson(d: LessonDraft): Lesson {
  return {
    ...d,
    vocab: d.vocab.map(slugify),
    text: buildText(d.text, `${d.id}-t`),
    exercises: d.exercises.map((e, i) => ({
      skill: "grammar" as Skill,
      tag: d.tag,
      ...e,
      id: `${d.id}-e${i + 1}`,
    })) as Exercise[],
    speaking: d.speaking.map((s, i) => ({ ...s, id: `${d.id}-s${i + 1}`, tag: d.tag })),
    writing: { ...d.writing, id: `${d.id}-w`, tag: d.tag },
  };
}
