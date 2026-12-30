import { z } from "zod";

export const CEFR_LEVELS = ["A2", "B1", "B2", "C1"] as const;
export const cefrSchema = z.enum(CEFR_LEVELS);
export type Cefr = z.infer<typeof cefrSchema>;
/** How the game names a level on screen: journey words, never the CEFR codes (immersion). */
export const LEVEL_NAMES: Record<Cefr, string> = { A2: "Premières étapes", B1: "En chemin", B2: "Grand large", C1: "Sommet" };

export const TOPICS = [
  "everyday",
  "travel",
  "food",
  "relationships",
  "work",
  "culture",
  "entertainment",
  "technology",
  "nature",
  "emotions",
  "health",
  "society",
  "business",
  "abstract",
  "idioms",
  "phrasal",
] as const;
export const topicSchema = z.enum(TOPICS);
export type Topic = z.infer<typeof topicSchema>;

export const TOPIC_LABELS: Record<Topic, string> = {
  everyday: "Vie quotidienne",
  travel: "Voyage",
  food: "Nourriture",
  relationships: "Relations",
  work: "Travail",
  culture: "Culture",
  entertainment: "Loisirs",
  technology: "Technologie",
  nature: "Nature",
  emotions: "Émotions",
  health: "Santé",
  society: "Politique & société",
  business: "Affaires",
  abstract: "Concepts abstraits",
  idioms: "Expressions idiomatiques",
  phrasal: "Verbes à particule",
};

export const POS = ["n", "v", "adj", "adv", "prep", "conj", "phr", "pv", "idiom", "pron", "det"] as const;
export const posSchema = z.enum(POS);
export type Pos = z.infer<typeof posSchema>;
export const POS_LABELS: Record<Pos, string> = {
  n: "nom",
  v: "verbe",
  adj: "adjectif",
  adv: "adverbe",
  prep: "préposition",
  conj: "conjonction",
  phr: "expression",
  pv: "verbe à particule",
  idiom: "idiome",
  pron: "pronom",
  det: "déterminant",
};

export const vocabEntrySchema = z.object({
  id: z.string().min(1),
  en: z.string().min(1),
  fr: z.string().min(1),
  level: cefrSchema,
  pos: posSchema,
  topic: topicSchema,
  ex: z.string().min(3),
  exFr: z.string().min(3),
  syn: z.array(z.string()).optional(),
  ant: z.array(z.string()).optional(),
  col: z.array(z.string()).optional(),
  tip: z.string().optional(),
});
export type VocabEntry = z.infer<typeof vocabEntrySchema>;

/* ------------------------------------------------------------------ */
/* Exercises                                                           */
/* ------------------------------------------------------------------ */

export const SKILLS = ["vocabulary", "grammar", "reading", "listening", "writing", "speaking"] as const;
export const skillSchema = z.enum(SKILLS);
export type Skill = z.infer<typeof skillSchema>;
export const SKILL_LABELS: Record<Skill, string> = {
  vocabulary: "Vocabulaire",
  grammar: "Grammaire",
  reading: "Lecture",
  listening: "Écoute",
  writing: "Écriture",
  speaking: "Expression orale",
};

const base = {
  id: z.string(),
  /** grammar concept tag, used for adaptive practice */
  tag: z.string().optional(),
  skill: skillSchema.optional(),
  /** explanation shown after answering (French, may contain English examples) */
  explanation: z.string().optional(),
  /** linked vocabulary id (for SRS updates) */
  wordId: z.string().optional(),
};

export const mcqSchema = z.object({
  ...base,
  type: z.literal("mcq"),
  prompt: z.string(),
  promptFr: z.string().optional(),
  /** text to speak instead of showing it (listening) */
  audio: z.string().optional(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().min(0),
});

export const fillSchema = z.object({
  ...base,
  type: z.literal("fill"),
  /** sentence containing ___ */
  sentence: z.string().includes("___"),
  answers: z.array(z.string()).min(1),
  hint: z.string().optional(),
  /** optional word bank: turns it into a tap exercise */
  bank: z.array(z.string()).optional(),
  translation: z.string().optional(),
});

export const orderSchema = z.object({
  ...base,
  type: z.literal("order"),
  /** correct sentence split into tiles */
  words: z.array(z.string()).min(2),
  distractors: z.array(z.string()).optional(),
  translation: z.string(),
  alternatives: z.array(z.string()).optional(),
});

export const translateSchema = z.object({
  ...base,
  type: z.literal("translate"),
  direction: z.enum(["fr-en", "en-fr"]),
  source: z.string(),
  answers: z.array(z.string()).min(1),
});

export const correctSchema = z.object({
  ...base,
  type: z.literal("correct"),
  incorrect: z.string(),
  answers: z.array(z.string()).min(1),
});

export const dictationSchema = z.object({
  ...base,
  type: z.literal("dictation"),
  audio: z.string(),
  answers: z.array(z.string()).min(1),
  translation: z.string().optional(),
});

export const speakSchema = z.object({
  ...base,
  type: z.literal("speak"),
  text: z.string(),
  translation: z.string(),
  tip: z.string().optional(),
});

export const writeSchema = z.object({
  ...base,
  type: z.literal("write"),
  prompt: z.string(),
  promptFr: z.string(),
  minWords: z.number().int().min(1),
  /** regex sources (case-insensitive) – at least one must match to count the target structure as used */
  target: z.array(z.string()).optional(),
  targetLabel: z.string().optional(),
  model: z.string(),
});

export const matchSchema = z.object({
  ...base,
  type: z.literal("match"),
  pairs: z.array(z.tuple([z.string(), z.string()])).min(3),
});

export const exerciseSchema = z.discriminatedUnion("type", [
  mcqSchema,
  fillSchema,
  orderSchema,
  translateSchema,
  correctSchema,
  dictationSchema,
  speakSchema,
  writeSchema,
  matchSchema,
]);
export type Exercise = z.infer<typeof exerciseSchema>;
export type ExerciseType = Exercise["type"];
export type McqExercise = z.infer<typeof mcqSchema>;
export type FillExercise = z.infer<typeof fillSchema>;
export type OrderExercise = z.infer<typeof orderSchema>;
export type TranslateExercise = z.infer<typeof translateSchema>;
export type CorrectExercise = z.infer<typeof correctSchema>;
export type DictationExercise = z.infer<typeof dictationSchema>;
export type SpeakExercise = z.infer<typeof speakSchema>;
export type WriteExercise = z.infer<typeof writeSchema>;
export type MatchExercise = z.infer<typeof matchSchema>;

/* ------------------------------------------------------------------ */
/* Lessons / worlds                                                    */
/* ------------------------------------------------------------------ */

export const textSchema = z.object({
  kind: z.enum(["reading", "listening"]),
  title: z.string(),
  /** for dialogues: "Speaker: line" per entry; for reading: paragraphs */
  lines: z.array(z.string()).min(1),
  translation: z.array(z.string()).optional(),
  questions: z.array(mcqSchema).min(2),
});
export type LessonText = z.infer<typeof textSchema>;

export const lessonSchema = z.object({
  id: z.string(),
  title: z.string(),
  titleFr: z.string(),
  objectives: z.array(z.string()).min(2),
  tag: z.string(),
  grammar: z.object({
    title: z.string(),
    explanation: z.string(),
    rules: z.array(z.object({ rule: z.string(), example: z.string(), fr: z.string() })).min(1),
    pitfall: z.string().optional(),
  }),
  /** vocabulary ids introduced in this lesson */
  vocab: z.array(z.string()).min(5),
  text: textSchema,
  exercises: z.array(exerciseSchema).min(6),
  speaking: z.array(speakSchema).min(2),
  writing: writeSchema,
});
export type Lesson = z.infer<typeof lessonSchema>;

export const chapterSchema = z.object({
  id: z.string(),
  /** The real place where the chapter happens, inside the world's region. */
  place: z.string(),
  title: z.string(),
  titleFr: z.string(),
  story: z.string(),
  lessons: z.array(lessonSchema).min(1),
});
export type Chapter = z.infer<typeof chapterSchema>;

export const bossSchema = z.object({
  name: z.string(),
  intro: z.string(),
  reading: textSchema,
  listening: textSchema,
  writing: writeSchema,
  speaking: z.array(speakSchema).min(1),
});
export type Boss = z.infer<typeof bossSchema>;

export const worldSchema = z.object({
  id: z.string(),
  index: z.number().int(),
  name: z.string(),
  /** Country of the stop (every world sits at the same scale: one region of one country). */
  country: z.string(),
  /** The region the world covers. */
  region: z.string(),
  /** Short list of the places visited. */
  subtitle: z.string(),
  cefr: z.string(),
  level: cefrSchema,
  description: z.string(),
  palette: z.object({ sky: z.string(), ground: z.string(), accent: z.string() }),
  /** How the traveller reaches this stop from the previous one (real routes). */
  arrival: z.object({ mode: z.enum(["start", "ferry", "train", "plane"]), text: z.string() }),
  /** The local who welcomes the traveller and appears in the stories. */
  guide: z.object({ name: z.string(), role: z.string(), intro: z.string() }),
  /** Real, checkable facts about the region (never invented). */
  facts: z.array(z.string()).min(2),
  /** Id of the companion item brought back from this stop (unlocked by its exam). */
  souvenir: z.string(),
  chapters: z.array(chapterSchema).min(1),
  boss: bossSchema,
});
export type World = z.infer<typeof worldSchema>;
