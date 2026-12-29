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
    /** Level the learner declares at the start. B1: the A2 stops are validated by a "passage" exam instead of their lessons. */
    startLevel: z.enum(["A2", "B1"]).default("A2"),
    /** How the companion looks, to match the real horse. */
    look: z
      .object({
        coat: z.enum(["bay", "darkbay", "chestnut", "black", "grey", "palomino", "buckskin"]).default("bay"),
        face: z.enum(["none", "star", "star-stripe", "blaze", "bald"]).default("star-stripe"),
        socks: z.enum(["none", "front", "hind", "four"]).default("none"),
        mane: z.enum(["auto", "black", "flaxen", "grey"]).default("auto"),
      })
      .optional(),
  }),
  settings: z.object({
    voiceURI: z.string().optional(),
    accent: z.enum(["en-GB", "en-US", "en-IE", "any"]).default("en-GB"),
    rate: z.number().default(0.95),
    sound: z.boolean().default(true),
    haptics: z.boolean().default(true),
    reducedMotion: z.enum(["system", "on", "off"]).default("system"),
    showTranslations: z.boolean().default(true),
    autoplayAudio: z.boolean().default(true),
    /** Soft background music and nature sounds of the current stop. */
    music: z.boolean().default(true),
    theme: z.enum(["system", "light", "dark"]).default("system"),
    /** When a backup file was last exported, and until when the monthly reminder is snoozed. */
    lastExportAt: z.number().optional(),
    backupSnoozeUntil: z.number().optional(),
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
    /** Today's shop: which coin items are on sale, and the one at a reduced price. */
    shop: z.object({ day: z.string(), ids: z.array(z.string()), deal: z.string().nullable() }).optional(),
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
  /** Chapter chests already opened (chapter id → time), each worth a few coins once. */
  chests: z.record(z.string(), z.number()).default({}),
  /** Seasonal challenges by edition (e.g. "christmas-2026"): best score and whether it was passed. */
  events: z.record(z.string(), z.object({ passed: z.boolean(), best: z.number() })).default({}),
  /** Come Back's carrot patch: carrots pulled up (word id → time) and how many he has eaten. */
  garden: z.object({ harvested: z.record(z.string(), z.number()).default({}), fed: z.number().default(0) }).default({ harvested: {}, fed: 0 }),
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
    profile: { name: "", companionName: "Come Back", onboarded: false, dailyGoalMin: 30, startLevel: "A2" },
    settings: {
      accent: "en-GB",
      rate: 0.95,
      sound: true,
      haptics: true,
      reducedMotion: "system",
      showTranslations: true,
      autoplayAudio: true,
      music: true,
      theme: "system",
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
    chests: {},
    events: {},
    garden: { harvested: {}, fed: 0 },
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
