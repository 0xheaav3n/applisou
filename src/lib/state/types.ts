import { z } from "zod";
import { SKILLS } from "@/content/schema";

export const STATE_VERSION = 1;

const counter = z.object({ c: z.number().int().min(0), n: z.number().int().min(0) });

export const srsCardSchema = z.object({
  id: z.string(),
  ease: z.number(),
  interval: z.number(),
  reps: z.number().int(),
  lapses: z.number().int(),
  due: z.number(),
  introducedAt: z.number(),
  lastReviewed: z.number().optional(),
  recog: counter,
  recall: counter,
});

export const dayStatsSchema = z.object({
  seconds: z.number().default(0),
  xp: z.number().default(0),
  reviews: z.number().default(0),
  reviewsCorrect: z.number().default(0),
  newWords: z.number().default(0),
  mastered: z.number().default(0),
  lessons: z.number().default(0),
  exercises: z.number().default(0),
  correct: z.number().default(0),
  listening: z.number().default(0),
  speaking: z.number().default(0),
  writing: z.number().default(0),
  conversations: z.number().default(0),
  bosses: z.number().default(0),
});
export type DayStats = z.infer<typeof dayStatsSchema>;

export const runSchema = z.object({
  key: z.string(),
  kind: z.enum(["lesson", "review", "practice", "boss", "discover", "listening"]),
  refId: z.string().optional(),
  steps: z.array(z.any()),
  index: z.number().int(),
  results: z.array(
    z.object({
      stepId: z.string(),
      correct: z.boolean(),
      skill: z.string().optional(),
      tag: z.string().optional(),
      wordId: z.string().optional(),
      score: z.number().optional(),
      skipped: z.boolean().optional(),
    }),
  ),
  startedAt: z.number(),
  updatedAt: z.number(),
});
export type Run = z.infer<typeof runSchema>;

export const bossResultSchema = z.object({
  date: z.number(),
  score: z.number(),
  passed: z.boolean(),
  early: z.boolean().optional(),
  skills: z.record(z.string(), z.object({ c: z.number(), n: z.number() })),
  missedWords: z.array(z.string()),
  missedTags: z.array(z.string()),
  writingScore: z.number().optional(),
  speakingAssessed: z.boolean().optional(),
});
export type BossResult = z.infer<typeof bossResultSchema>;

/** A line the learner keeps on a revision sheet: her own example, a phrase heard at work, or a note. */
export const sheetEntrySchema = z.object({
  id: z.string(),
  en: z.string(),
  fr: z.string().default(""),
  note: z.string().default(""),
  kind: z.enum(["example", "heard", "note"]).default("example"),
  createdAt: z.number(),
  /** included in "Réviser mes phrases" (Leitner boxes 0–5, due timestamp) */
  train: z.boolean().default(true),
  box: z.number().int().default(0),
  due: z.number().default(0),
});
export type SheetEntry = z.infer<typeof sheetEntrySchema>;

/** A revision sheet. Lesson sheets ("lesson:<id>") only store what the learner adds; the lesson part comes from the content. */
export const sheetSchema = z.object({
  id: z.string(),
  title: z.string(),
  lessonId: z.string().optional(),
  starred: z.boolean().default(false),
  entries: z.array(sheetEntrySchema).default([]),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Sheet = z.infer<typeof sheetSchema>;

/** A wrong answer kept for the "Mes erreurs" sheet; resolved once the same exercise is answered correctly (or by hand). */
export const mistakeSchema = z.object({
  id: z.string(),
  exerciseId: z.string(),
  at: z.number(),
  tag: z.string().optional(),
  prompt: z.string(),
  given: z.string().default(""),
  expected: z.string().default(""),
  explanation: z.string().optional(),
  /** the whole correct sentence and its French meaning, when the exercise gives them */
  sentence: z.string().default(""),
  fr: z.string().default(""),
  count: z.number().int().default(1),
  resolved: z.boolean().default(false),
});
export type Mistake = z.infer<typeof mistakeSchema>;

export const chatMessageSchema = z.object({ role: z.enum(["user", "assistant"]), content: z.string(), at: z.number() });

export const appStateSchema = z.object({
  version: z.number(),
  createdAt: z.number(),
  updatedAt: z.number(),
  profile: z.object({
    name: z.string().default(""),
    companionName: z.string().default("Come Back"),
    onboarded: z.boolean().default(false),
    dailyGoalMin: z.number().default(30),
  }),
  settings: z.object({
    voiceURI: z.string().optional(),
    accent: z.enum(["en-GB", "en-US", "any"]).default("en-GB"),
    rate: z.number().default(0.95),
    sound: z.boolean().default(true),
    haptics: z.boolean().default(true),
    reducedMotion: z.enum(["system", "on", "off"]).default("system"),
    showTranslations: z.boolean().default(true),
    autoplayAudio: z.boolean().default(true),
  }),
  xp: z.number().default(0),
  coins: z.number().default(0),
  lessons: z.record(
    z.string(),
    z.object({
      completed: z.boolean(),
      bestScore: z.number(),
      stars: z.number(),
      attempts: z.number(),
      completedAt: z.number().optional(),
    }),
  ),
  bosses: z.record(z.string(), z.object({ passed: z.boolean(), bestScore: z.number(), attempts: z.number(), last: bossResultSchema.optional() })),
  srs: z.record(z.string(), srsCardSchema),
  wordFlags: z.record(z.string(), z.object({ fav: z.boolean().optional(), difficult: z.boolean().optional() })),
  stats: z.object({
    days: z.record(z.string(), dayStatsSchema),
    skills: z.record(z.enum(SKILLS), counter),
    tags: z.record(z.string(), z.object({ c: z.number(), n: z.number(), last: z.number() })),
  }),
  quests: z.object({ claimed: z.record(z.string(), z.number()) }),
  achievements: z.record(z.string(), z.number()),
  inventory: z.object({
    owned: z.array(z.string()),
    equipped: z.record(z.string(), z.string()),
  }),
  streak: z.object({ current: z.number(), best: z.number(), lastDate: z.string().optional(), shields: z.number() }),
  runs: z.record(z.string(), runSchema),
  session: z
    .object({
      date: z.string(),
      done: z.array(z.string()),
      skipped: z.array(z.string()).default([]),
    })
    .optional(),
  professor: z.object({
    difficulties: z.record(z.string(), z.number()),
    history: z.array(chatMessageSchema).default([]),
    aiCalls: z.object({ date: z.string(), count: z.number() }).optional(),
  }),
  celebrations: z.array(z.object({ id: z.string(), kind: z.string(), title: z.string(), detail: z.string().optional() })).default([]),
  sheets: z.record(z.string(), sheetSchema).default({}),
  mistakes: z.array(mistakeSchema).default([]),
});

export type AppState = z.infer<typeof appStateSchema>;

export function emptyCounters() {
  return Object.fromEntries(SKILLS.map((s) => [s, { c: 0, n: 0 }])) as AppState["stats"]["skills"];
}

export function initialState(now = Date.now()): AppState {
  return {
    version: STATE_VERSION,
    createdAt: now,
    updatedAt: now,
    profile: { name: "", companionName: "Come Back", onboarded: false, dailyGoalMin: 30 },
    settings: {
      accent: "en-GB",
      rate: 0.95,
      sound: true,
      haptics: true,
      reducedMotion: "system",
      showTranslations: true,
      autoplayAudio: true,
    },
    xp: 0,
    coins: 0,
    lessons: {},
    bosses: {},
    srs: {},
    wordFlags: {},
    stats: { days: {}, skills: emptyCounters(), tags: {} },
    quests: { claimed: {} },
    achievements: {},
    inventory: { owned: ["outfit-traveller"], equipped: { outfit: "outfit-traveller" } },
    streak: { current: 0, best: 0, shields: 0 },
    runs: {},
    professor: { difficulties: {}, history: [] },
    celebrations: [],
    sheets: {},
    mistakes: [],
  };
}

/** Validates and upgrades any stored/imported state. Throws on invalid data. */
export function migrate(raw: unknown): AppState {
  const base = initialState();
  const obj = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  // shallow-merge defaults for forward compatibility
  const merged = {
    ...base,
    ...obj,
    profile: { ...base.profile, ...(obj.profile as object) },
    settings: { ...base.settings, ...(obj.settings as object) },
    stats: {
      ...base.stats,
      ...(obj.stats as object),
      skills: { ...base.stats.skills, ...((obj.stats as { skills?: object })?.skills ?? {}) },
    },
    professor: { ...base.professor, ...(obj.professor as object) },
    inventory: { ...base.inventory, ...(obj.inventory as object) },
    streak: { ...base.streak, ...(obj.streak as object) },
    quests: { ...base.quests, ...(obj.quests as object) },
  };
  const parsed = appStateSchema.parse(merged);
  // the companion became a pony named "Come Back": rename the old untouched default
  if (parsed.profile.companionName === "Bramble") parsed.profile.companionName = "Come Back";
  parsed.version = STATE_VERSION;
  return parsed;
}
