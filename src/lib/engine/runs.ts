import { ALL_LESSONS, EXERCISE_BY_ID, LESSON_BY_ID, WORLD_BY_ID, wordIdsForWorld, worldLessons } from "@/content";
import type { Cefr, Exercise, LessonText, McqExercise, SpeakExercise, Topic, WriteExercise } from "@/content/schema";
import { VOCAB } from "@/content/vocab";
import type { AppState, Run } from "@/lib/state/types";
import { hashString, rng, sample, shuffle } from "./random";
import { dueCards, nextKind } from "./srs";
import { makeMatch, makeRelationExercise, makeVocabExercise } from "./vocabExercises";

export type TextRef = { source: "lesson"; id: string } | { source: "boss-reading" | "boss-listening"; id: string };

export type Step =
  | { id: string; kind: "intro"; lessonId: string }
  | { id: string; kind: "section"; title: string; subtitle: string; skill?: string }
  | { id: string; kind: "word"; wordId: string }
  | { id: string; kind: "grammar"; lessonId: string }
  | { id: string; kind: "text"; ref: TextRef }
  | { id: string; kind: "exercise"; exercise: Exercise; order?: string[]; retry?: boolean; section?: string }
  | { id: string; kind: "speak"; exercise: SpeakExercise; section?: string }
  | { id: string; kind: "write"; exercise: WriteExercise; section?: string };

export function getText(ref: TextRef): LessonText | undefined {
  if (ref.source === "lesson") return LESSON_BY_ID[ref.id]?.lesson.text;
  const w = WORLD_BY_ID[ref.id];
  if (!w) return undefined;
  return ref.source === "boss-reading" ? w.boss.reading : w.boss.listening;
}

export function shuffleMcq<T extends McqExercise>(e: T, rand: () => number): T {
  const idx = shuffle(
    e.options.map((_, i) => i),
    rand,
  );
  return { ...e, options: idx.map((i) => e.options[i]), answer: idx.indexOf(e.answer) };
}

/** Prepares an exercise step: shuffles MCQ options and word tiles once, so a run can be resumed identically. */
export function exerciseStep(e: Exercise, rand: () => number, id: string, section?: string): Step {
  if (e.type === "speak") return { id, kind: "speak", exercise: e, section };
  if (e.type === "write") return { id, kind: "write", exercise: e, section };
  if (e.type === "mcq") return { id, kind: "exercise", exercise: shuffleMcq(e, rand), section };
  if (e.type === "order") {
    let tiles = shuffle([...e.words, ...(e.distractors ?? [])], rand);
    if (tiles.join(" ") === e.words.join(" ")) tiles = shuffle(tiles, rand);
    return { id, kind: "exercise", exercise: e, order: tiles, section };
  }
  if (e.type === "fill" && e.bank) return { id, kind: "exercise", exercise: { ...e, bank: shuffle(e.bank, rand) }, section };
  return { id, kind: "exercise", exercise: e, section };
}

function run(key: string, kind: Run["kind"], steps: Step[], refId?: string): Run {
  const now = Date.now();
  return { key, kind, refId, steps, index: 0, results: [], startedAt: now, updatedAt: now };
}

/* ------------------------------------------------------------------ */

export function buildLessonRun(lessonId: string, seed = Date.now()): Run {
  const ref = LESSON_BY_ID[lessonId];
  if (!ref) throw new Error(`Unknown lesson ${lessonId}`);
  const L = ref.lesson;
  const rand = rng(hashString(lessonId) ^ seed);
  const steps: Step[] = [];
  let n = 0;
  const id = () => `${lessonId}#${n++}`;

  steps.push({ id: id(), kind: "intro", lessonId });
  for (const w of L.vocab) steps.push({ id: id(), kind: "word", wordId: w });
  steps.push(exerciseStep(makeMatch(L.vocab.slice(0, 5), 0), rand, id()));
  steps.push(exerciseStep(makeMatch(L.vocab.slice(5, 10), 1), rand, id()));
  steps.push({ id: id(), kind: "grammar", lessonId });

  const vocabIds = shuffle(L.vocab, rand);
  const vocabQuick = [
    makeVocabExercise(vocabIds[0], "recognition", 1),
    makeVocabExercise(vocabIds[1], "listening", 1),
    makeVocabExercise(vocabIds[2], "cloze", 1),
    makeVocabExercise(vocabIds[3], "cloze", 1),
  ];
  for (const e of vocabQuick) steps.push(exerciseStep(e, rand, id()));

  steps.push({ id: id(), kind: "text", ref: { source: "lesson", id: lessonId } });
  for (const qq of L.text.questions) steps.push(exerciseStep(qq, rand, id()));

  // grammar exercises: keep a gentle progression (authored order), interleave two vocab recall items
  const grammar = L.exercises;
  const recall = [makeVocabExercise(vocabIds[4], "recall", 1), makeVocabExercise(vocabIds[5], "recall", 1), makeVocabExercise(vocabIds[6], "recall", 1)];
  grammar.forEach((e, i) => {
    steps.push(exerciseStep(e, rand, id()));
    if (i === 3 && recall[0]) steps.push(exerciseStep(recall[0], rand, id()));
    if (i === 6 && recall[1]) steps.push(exerciseStep(recall[1], rand, id()));
  });
  steps.push(exerciseStep(recall[2], rand, id()));
  const rel = vocabIds.map((w) => makeRelationExercise(w, 2)).find(Boolean);
  if (rel) steps.push(exerciseStep(rel, rand, id()));

  for (const s of L.speaking) steps.push({ id: id(), kind: "speak", exercise: s });
  steps.push({ id: id(), kind: "write", exercise: L.writing });
  return run(`lesson:${lessonId}`, "lesson", steps, lessonId);
}

export function buildReviewRun(state: AppState, now = Date.now(), limit = 20): Run | null {
  const cards = dueCards(state.srs, now, state.wordFlags, limit);
  if (!cards.length) return null;
  const rand = rng(now & 0xffffffff);
  const steps = cards.map((c, i) => exerciseStep(makeVocabExercise(c.id, nextKind(c, (now / 60000 + i) | 0), c.reps), rand, `review#${i}`));
  return run("review", "review", steps);
}

export function discoverableWords(state: AppState, opts: { level?: Cefr; topic?: Topic } = {}): string[] {
  return VOCAB.filter((v) => !state.srs[v.id] && (!opts.level || v.level === opts.level) && (!opts.topic || v.topic === opts.topic)).map((v) => v.id);
}

export function buildDiscoverRun(state: AppState, opts: { level?: Cefr; topic?: Topic; count?: number } = {}): Run | null {
  const pool = discoverableWords(state, opts);
  if (!pool.length) return null;
  const rand = rng(Date.now() & 0xffffffff);
  const words = sample(pool, opts.count ?? 8, rand);
  const steps: Step[] = words.map((w, i) => ({ id: `discover#w${i}`, kind: "word", wordId: w }));
  if (words.length >= 3) steps.push(exerciseStep(makeMatch(words.slice(0, Math.min(5, words.length)), 3), rand, "discover#m"));
  shuffle(words, rand).forEach((w, i) => steps.push(exerciseStep(makeVocabExercise(w, i % 2 ? "cloze" : "recognition", 4), rand, `discover#e${i}`)));
  shuffle(words, rand)
    .slice(0, 4)
    .forEach((w, i) => steps.push(exerciseStep(makeVocabExercise(w, "recall", 5), rand, `discover#r${i}`)));
  return run("discover", "discover", steps);
}

/** Lessons the learner has opened access to (completed, or the next unlocked one). */
function practisedLessons(state: AppState) {
  // a stop validated by its exam counts as practised, even if its lessons were skipped (B1 start)
  return ALL_LESSONS.filter((l) => state.lessons[l.lesson.id]?.completed || state.bosses[l.world.id]?.passed);
}

export function buildPracticeRun(state: AppState, opts: { tag?: string; mode?: "listening" | "mixed" } = {}): Run | null {
  const rand = rng(Date.now() & 0xffffffff);
  const done = practisedLessons(state);
  const steps: Step[] = [];
  let n = 0;
  const id = () => `practice#${n++}`;

  if (opts.tag) {
    const pool = Object.values(EXERCISE_BY_ID).filter((e) => e.tag === opts.tag && e.type !== "dictation");
    for (const e of sample(pool, 10, rand)) steps.push(exerciseStep(e, rand, id()));
    if (!steps.length) return null;
    return run(`practice:${opts.tag}`, "practice", steps, opts.tag);
  }

  if (opts.mode === "listening") {
    if (!done.length) return null;
    const lesson = done[Math.floor(rand() * done.length)].lesson;
    const listeningLesson = done.filter((l) => l.lesson.text.kind === "listening");
    const textLesson = listeningLesson.length ? listeningLesson[Math.floor(rand() * listeningLesson.length)].lesson : lesson;
    steps.push({ id: id(), kind: "text", ref: { source: "lesson", id: textLesson.id } });
    for (const qq of textLesson.text.questions) steps.push(exerciseStep({ ...qq, skill: "listening" }, rand, id()));
    const dictations = done.flatMap((l) => l.lesson.exercises.filter((e) => e.type === "dictation"));
    for (const d of sample(dictations, 3, rand)) steps.push(exerciseStep(d, rand, id()));
    const words = sample(
      done.flatMap((l) => l.lesson.vocab),
      3,
      rand,
    );
    for (const w of words) steps.push(exerciseStep(makeVocabExercise(w, "listening", 9), rand, id()));
    const speaks = done.flatMap((l) => l.lesson.speaking);
    for (const s of sample(speaks, 2, rand)) steps.push({ id: id(), kind: "speak", exercise: s });
    return run("practice:listening", "listening", steps);
  }

  // mixed adaptive practice: weak tags first, then recent lessons, then vocab
  const weak = Object.entries(state.stats.tags)
    .filter(([t, v]) => !t.startsWith("__") && v.n >= 3 && v.c / v.n < 0.7)
    .map(([t]) => t);
  const pool = Object.values(EXERCISE_BY_ID).filter((e) => e.type !== "dictation");
  const weakItems = sample(
    pool.filter((e) => e.tag && weak.includes(e.tag)),
    5,
    rand,
  );
  const recent = done.slice(-3).flatMap((l) => l.lesson.exercises.filter((e) => e.type !== "dictation"));
  const recentItems = sample(
    recent.filter((e) => !weakItems.includes(e)),
    10 - weakItems.length,
    rand,
  );
  for (const e of shuffle([...weakItems, ...recentItems], rand)) steps.push(exerciseStep(e, rand, id()));
  const words = Object.keys(state.srs);
  for (const w of sample(words, 4, rand)) steps.push(exerciseStep(makeVocabExercise(w, n % 2 ? "cloze" : "recall", 11), rand, id()));
  if (!steps.length) return null;
  return run("practice:mixed", "practice", steps);
}

export function buildBossRun(worldId: string, seed = Date.now()): Run {
  const world = WORLD_BY_ID[worldId];
  if (!world) throw new Error(`Unknown world ${worldId}`);
  const rand = rng(hashString(worldId) ^ seed);
  const steps: Step[] = [];
  let n = 0;
  const id = () => `boss:${worldId}#${n++}`;
  const lessons = worldLessons(worldId);

  steps.push({ id: id(), kind: "section", title: "Vocabulaire", subtitle: "10 questions sur les mots du monde", skill: "vocabulary" });
  const words = sample(wordIdsForWorld(worldId), 10, rand);
  const kinds = ["recognition", "recall", "cloze", "recall", "recognition", "cloze", "recall", "recognition", "cloze", "recall"] as const;
  words.forEach((w, i) => steps.push(exerciseStep(makeVocabExercise(w, kinds[i], 20), rand, id(), "vocabulary")));

  steps.push({ id: id(), kind: "section", title: "Grammaire", subtitle: "Les structures de chaque leçon", skill: "grammar" });
  const grammarPool = lessons.flatMap((l) => sample(l.lesson.exercises.filter((e) => e.type !== "dictation" && e.skill !== "speaking"), 2, rand));
  for (const e of shuffle(grammarPool, rand).slice(0, 12)) steps.push(exerciseStep({ ...e, skill: "grammar" }, rand, id(), "grammar"));

  steps.push({ id: id(), kind: "section", title: "Lecture", subtitle: "Un texte inédit et ses questions", skill: "reading" });
  steps.push({ id: id(), kind: "text", ref: { source: "boss-reading", id: worldId } });
  for (const qq of world.boss.reading.questions) steps.push(exerciseStep({ ...qq, skill: "reading" }, rand, id(), "reading"));

  steps.push({ id: id(), kind: "section", title: "Écoute", subtitle: "Un dialogue inédit, puis une dictée", skill: "listening" });
  steps.push({ id: id(), kind: "text", ref: { source: "boss-listening", id: worldId } });
  for (const qq of world.boss.listening.questions) steps.push(exerciseStep({ ...qq, skill: "listening" }, rand, id(), "listening"));
  const dictations = lessons.flatMap((l) => l.lesson.exercises.filter((e) => e.type === "dictation"));
  for (const d of sample(dictations, 2, rand)) steps.push(exerciseStep(d, rand, id(), "listening"));

  steps.push({ id: id(), kind: "section", title: "Écriture", subtitle: "Un texte court, évalué automatiquement", skill: "writing" });
  steps.push({ id: id(), kind: "write", exercise: world.boss.writing, section: "writing" });

  steps.push({ id: id(), kind: "section", title: "Expression orale", subtitle: "Si ton appareil le permet", skill: "speaking" });
  for (const s of world.boss.speaking) steps.push({ id: id(), kind: "speak", exercise: s, section: "speaking" });

  return run(`boss:${worldId}`, "boss", steps, worldId);
}

export function isGraded(step: Step): boolean {
  return step.kind === "exercise" || step.kind === "speak" || step.kind === "write";
}

/** Score of a run from first attempts only (retries do not inflate the score). */
export function runScore(r: Run): { correct: number; total: number; percent: number } {
  const first = r.results.filter((x) => !x.stepId.endsWith("~retry") && !x.skipped);
  const total = first.length;
  const correct = first.reduce((acc, x) => acc + (x.score !== undefined ? x.score : x.correct ? 1 : 0), 0);
  return { correct, total, percent: total ? Math.round((correct / total) * 100) : 0 };
}
