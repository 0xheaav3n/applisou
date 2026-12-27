import { LESSON_BY_ID, WORLD_BY_ID } from "@/content";
import { ROSETTES } from "@/lib/engine/rosettes";
import type { Skill } from "@/content/schema";
import { ACHIEVEMENTS, ITEM_BY_ID, STAGE_NAMES, companionStage, itemAvailability, levelInfo, type QuestDef, questKey, questProgress, shopPrice } from "@/lib/engine/gamification";
import { BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN, LESSON_PASS, starsFor, worldProgress } from "@/lib/engine/progression";
import { daysBetween, todayKey } from "@/lib/engine/random";
import { isGraded, runScore, type Step } from "@/lib/engine/runs";
import { masteryOf, newCard, review, type ReviewKind } from "@/lib/engine/srs";
import type { AppState, BossResult, DayStats, Run } from "./types";

export function day(s: AppState, now = new Date()): DayStats {
  const k = todayKey(now);
  if (!s.stats.days[k]) {
    s.stats.days[k] = {
      seconds: 0, xp: 0, reviews: 0, reviewsCorrect: 0, newWords: 0, mastered: 0, lessons: 0,
      exercises: 0, correct: 0, listening: 0, speaking: 0, writing: 0, conversations: 0, bosses: 0,
    };
  }
  return s.stats.days[k];
}

export function celebrate(s: AppState, kind: string, title: string, detail?: string) {
  s.celebrations.push({ id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, kind, title, detail });
}

export function addXp(s: AppState, amount: number) {
  if (amount <= 0) return;
  const before = levelInfo(s.xp).level;
  s.xp += amount;
  day(s).xp += amount;
  const after = levelInfo(s.xp).level;
  if (after > before) {
    s.coins += 25;
    celebrate(s, "level", `Niveau ${after} atteint !`, "+25 pièces");
    const from = companionStage(before);
    const to = companionStage(after);
    if (to > from) celebrate(s, "evolution", `${s.profile.companionName} évolue !`, `${STAGE_NAMES[from]} → ${STAGE_NAMES[to]}`);
  }
}

/** Streak: counts days with real learning activity. One missed day can be covered by a shield. */
export function touchStreak(s: AppState, now = new Date()) {
  const today = todayKey(now);
  const st = s.streak;
  if (st.lastDate === today) return;
  if (!st.lastDate) st.current = 1;
  else {
    const gap = daysBetween(st.lastDate, today);
    if (gap === 1) st.current += 1;
    else if (gap === 2 && st.shields > 0) {
      st.shields -= 1;
      st.current += 1;
      celebrate(s, "shield", "Bouclier utilisé", "Un jour manqué n'a pas interrompu ta série.");
    } else st.current = 1;
  }
  st.lastDate = today;
  if (st.current > 0 && st.current % 7 === 0 && st.shields < 2) {
    st.shields += 1;
    celebrate(s, "shield", "Nouveau bouclier de série", "Il protégera ta série si tu manques un jour.");
  }
  const rosette = ROSETTES.find((r) => r.days === st.current && st.best < r.days);
  if (rosette) celebrate(s, "rosette", `${rosette.name} gagné`, `${st.current} jours d'affilée : il est épinglé dans le box.`);
  st.best = Math.max(st.best, st.current);
  if (STREAK_MILESTONES.includes(st.current)) celebrate(s, "streak", `${st.current} jours de série !`, "Chaque jour compte. Continue comme ça.");
}

/** Streak lengths worth a full-screen celebration. */
export const STREAK_MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];

export function introduceWords(s: AppState, ids: string[], now = Date.now()) {
  for (const id of ids) {
    if (!s.srs[id]) {
      s.srs[id] = newCard(id, now);
      day(s).newWords += 1;
    }
  }
}

export interface AnswerInput {
  correct: boolean;
  skill?: Skill | string;
  tag?: string;
  wordId?: string;
  reviewKind?: ReviewKind;
  typo?: boolean;
  isReview?: boolean;
  xp?: number;
}

export function recordAnswer(s: AppState, a: AnswerInput, now = Date.now()) {
  const d = day(s);
  d.exercises += 1;
  if (a.correct) d.correct += 1;
  if (a.skill && a.skill in s.stats.skills) {
    const k = s.stats.skills[a.skill as Skill];
    k.n += 1;
    if (a.correct) k.c += 1;
    if (a.skill === "listening" && a.correct) d.listening += 1;
  }
  if (a.tag) {
    const t = s.stats.tags[a.tag] ?? { c: 0, n: 0, last: now };
    t.n += 1;
    if (a.correct) t.c += 1;
    t.last = now;
    s.stats.tags[a.tag] = t;
    if (!a.correct) s.professor.difficulties[a.tag] = (s.professor.difficulties[a.tag] ?? 0) + 1;
  }
  if (a.wordId && a.reviewKind) {
    const before = s.srs[a.wordId] ?? newCard(a.wordId, now);
    if (!s.srs[a.wordId]) d.newWords += 1;
    const after = review(before, a.reviewKind, a.correct, now, a.typo);
    // d.mastered counts every step a word climbs towards mastery (used by the weekly quest)
    if (rank(masteryOf(after)) > rank(masteryOf(before)) && masteryOf(before) !== "new") d.mastered += 1;
    if (masteryOf(after) === "mastered" && masteryOf(before) !== "mastered") {
      addXp(s, 5);
      celebrate(s, "mastered", "Mot maîtrisé !", s.srs[a.wordId] ? undefined : undefined);
    }
    s.srs[a.wordId] = after;
    if (a.isReview) {
      d.reviews += 1;
      if (a.correct) d.reviewsCorrect += 1;
    }
    if (!a.correct) s.wordFlags[a.wordId] = { ...s.wordFlags[a.wordId], difficult: s.wordFlags[a.wordId]?.difficult || after.lapses >= 2 };
  }
  if (a.correct) addXp(s, a.xp ?? 2);
  touchStreak(s);
}

function rank(m: ReturnType<typeof masteryOf>): number {
  return ["new", "learning", "review", "almost", "mastered"].indexOf(m);
}

export function addTime(s: AppState, seconds: number) {
  day(s).seconds += seconds;
}

export function recordSpeaking(s: AppState) {
  day(s).speaking += 1;
  touchStreak(s);
}

export function recordWriting(s: AppState, perfect: boolean) {
  day(s).writing += 1;
  if (perfect) {
    const t = s.stats.tags["__perfect-writing"] ?? { c: 0, n: 0, last: Date.now() };
    t.c += 1;
    t.n += 1;
    s.stats.tags["__perfect-writing"] = t;
  }
  touchStreak(s);
}

export function recordConversation(s: AppState) {
  day(s).conversations += 1;
  addXp(s, 15);
  touchStreak(s);
}

/* ------------------------------------------------------------------ */
/* Runs                                                                */
/* ------------------------------------------------------------------ */

export function saveRun(s: AppState, r: Run) {
  s.runs[r.key] = { ...r, updatedAt: Date.now() };
}

export function clearRun(s: AppState, key: string) {
  delete s.runs[key];
}

export function completeLesson(s: AppState, r: Run): { score: number; stars: number; passed: boolean; xp: number; coins: number } {
  const lessonId = r.refId!;
  const { percent } = runScore(r);
  const stars = starsFor(percent);
  const passed = percent >= LESSON_PASS;
  const prev = s.lessons[lessonId];
  const firstCompletion = passed && !prev?.completed;
  s.lessons[lessonId] = {
    completed: !!prev?.completed || passed,
    bestScore: Math.max(prev?.bestScore ?? 0, percent),
    stars: Math.max(prev?.stars ?? 0, stars),
    attempts: (prev?.attempts ?? 0) + 1,
    completedAt: prev?.completedAt ?? (passed ? Date.now() : undefined),
  };
  // the lesson vocabulary enters spaced repetition
  const ref = LESSON_BY_ID[lessonId];
  if (ref) introduceWords(s, ref.lesson.vocab);
  let xp = 10;
  let coins = 0;
  if (passed) {
    xp = firstCompletion ? 20 + stars * 10 : 10 + stars * 3;
    coins = firstCompletion ? 10 + stars * 5 : 3;
    day(s).lessons += 1;
  }
  addXp(s, xp);
  s.coins += coins;
  clearRun(s, r.key);
  return { score: percent, stars, passed, xp, coins };
}

export function scoreBoss(r: Run, speakingAvailable: boolean): BossResult {
  const skills: Record<string, { c: number; n: number }> = {};
  const missedWords = new Set<string>();
  const missedTags = new Set<string>();
  let writingScore: number | undefined;
  const steps = new Map(r.steps.map((st) => [st.id, st] as [string, Step]));
  for (const res of r.results) {
    if (res.stepId.endsWith("~retry")) continue;
    const step = steps.get(res.stepId);
    if (!step || !isGraded(step)) continue;
    const section = (step as { section?: string }).section ?? res.skill ?? "grammar";
    if (section === "speaking" && (res.skipped || !speakingAvailable)) continue;
    const sk = (skills[section] ??= { c: 0, n: 0 });
    sk.n += 1;
    sk.c += res.score !== undefined ? res.score : res.correct ? 1 : 0;
    if (section === "writing") writingScore = Math.round((res.score ?? 0) * 100);
    if (!res.correct) {
      if (res.wordId) missedWords.add(res.wordId);
      if (res.tag) missedTags.add(res.tag);
    }
  }
  const values = Object.values(skills);
  const total = values.reduce((a, v) => a + v.n, 0);
  const correct = values.reduce((a, v) => a + v.c, 0);
  const score = total ? Math.round((correct / total) * 100) : 0;
  return {
    date: Date.now(),
    score,
    passed: false,
    skills,
    missedWords: [...missedWords],
    missedTags: [...missedTags],
    writingScore,
    speakingAssessed: !!skills.speaking,
  };
}

export function completeBoss(s: AppState, r: Run, speakingAvailable: boolean): BossResult {
  const worldId = r.refId!;
  const result = scoreBoss(r, speakingAvailable);
  const early = !worldProgress(s, worldId).allDone;
  const threshold = early ? BOSS_EARLY_PASS : BOSS_PASS;
  const skillsOk = Object.values(result.skills).every((v) => v.n === 0 || (v.c / v.n) * 100 >= BOSS_SKILL_MIN);
  result.passed = result.score >= threshold && skillsOk;
  result.early = early;
  const prev = s.bosses[worldId];
  const firstPass = result.passed && !prev?.passed;
  s.bosses[worldId] = {
    passed: !!prev?.passed || result.passed,
    bestScore: Math.max(prev?.bestScore ?? 0, result.score),
    attempts: (prev?.attempts ?? 0) + 1,
    last: result,
  };
  // words missed in the exam become difficult and due now
  const now = Date.now();
  for (const w of result.missedWords) {
    s.wordFlags[w] = { ...s.wordFlags[w], difficult: true };
    if (s.srs[w]) s.srs[w] = { ...s.srs[w], due: now };
    else s.srs[w] = newCard(w, now);
  }
  day(s).bosses += 1;
  if (firstPass) {
    addXp(s, 150);
    s.coins += 50;
    const world = WORLD_BY_ID[worldId];
    celebrate(s, "boss", `${world.boss.name} vaincu !`, "Un nouveau monde s'ouvre à toi.");
  } else addXp(s, 20);
  clearRun(s, r.key);
  return result;
}

/* ------------------------------------------------------------------ */
/* Rewards                                                             */
/* ------------------------------------------------------------------ */

export function claimQuest(s: AppState, q: QuestDef, scope: "daily" | "weekly"): boolean {
  const key = questKey(q, scope);
  if (s.quests.claimed[key]) return false;
  if (questProgress(q, s, scope) < q.target) return false;
  s.quests.claimed[key] = Date.now();
  addXp(s, q.xp);
  s.coins += q.coins;
  return true;
}

export function evaluateAchievements(s: AppState): string[] {
  const unlocked: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (s.achievements[a.id]) continue;
    if (a.check(s)) {
      s.achievements[a.id] = Date.now();
      s.coins += a.coins;
      unlocked.push(a.id);
      // items linked to this achievement are granted
      const items = Object.values(ITEM_BY_ID).filter((i) => i.unlock.type === "achievement" && i.unlock.id === a.id);
      for (const it of items) if (!s.inventory.owned.includes(it.id)) s.inventory.owned.push(it.id);
      celebrate(s, "achievement", a.title, items.length ? `Nouvel objet : ${items.map((i) => i.name).join(", ")}` : `+${a.coins} pièces`);
    }
  }
  return unlocked;
}

export function acquireItem(s: AppState, itemId: string): boolean {
  const item = ITEM_BY_ID[itemId];
  if (!item) return false;
  const av = itemAvailability(item, s);
  if (av.owned || !av.available) return false;
  if (item.unlock.type === "coins") s.coins -= shopPrice(item, s);
  s.inventory.owned.push(itemId);
  return true;
}

export function equipItem(s: AppState, itemId: string | null, slot: string) {
  if (!itemId) {
    delete s.inventory.equipped[slot];
    return;
  }
  if (!s.inventory.owned.includes(itemId)) return;
  s.inventory.equipped[slot] = itemId;
}

/* ------------------------------------------------------------------ */
/* Daily session                                                       */
/* ------------------------------------------------------------------ */

export const SESSION_BLOCKS = ["review", "lesson", "practice", "listening", "recap"] as const;
export type SessionBlock = (typeof SESSION_BLOCKS)[number];

export function sessionToday(s: AppState): { date: string; done: string[]; skipped: string[] } {
  const k = todayKey();
  if (!s.session || s.session.date !== k) s.session = { date: k, done: [], skipped: [] };
  return s.session;
}

export function markSessionBlock(s: AppState, block: string, how: "done" | "skipped" = "done") {
  if (!(SESSION_BLOCKS as readonly string[]).includes(block)) return;
  const ses = sessionToday(s);
  const list = how === "done" ? ses.done : ses.skipped;
  if (!list.includes(block)) list.push(block);
  if (how === "done") ses.skipped = ses.skipped.filter((b) => b !== block);
}

/* ------------------------------------------------------------------ */
/* Chapter chests                                                      */
/* ------------------------------------------------------------------ */

export const CHEST_COINS = 30;

/** A chest waits at the end of every chapter: it opens once, when all its lessons are passed. */
export function chestState(s: AppState, chapter: { id: string; lessons: { id: string }[] }): "locked" | "ready" | "opened" {
  if (s.chests[chapter.id]) return "opened";
  return chapter.lessons.every((l) => s.lessons[l.id]?.completed) ? "ready" : "locked";
}

export function openChest(s: AppState, chapter: { id: string; lessons: { id: string }[] }): boolean {
  if (chestState(s, chapter) !== "ready") return false;
  s.chests[chapter.id] = Date.now();
  s.coins += CHEST_COINS;
  celebrate(s, "chest", `Coffre ouvert : +${CHEST_COINS} pièces`);
  return true;
}


/* ------------------------------------------------------------------ */
/* Come Back's carrot patch                                            */
/* ------------------------------------------------------------------ */

/** Coins for each carrot pulled up: a small reward for a word learned for good. */
export const HARVEST_COINS = 2;

/** Pull up the carrot of a mastered word (once per word). Returns whether it was harvested. */
export function harvestCarrot(s: AppState, wordId: string): boolean {
  const card = s.srs[wordId];
  if (!card || masteryOf(card) !== "mastered" || s.garden.harvested[wordId]) return false;
  s.garden.harvested[wordId] = Date.now();
  s.coins += HARVEST_COINS;
  return true;
}

/** Carrots in the basket: pulled up but not eaten yet. */
export function basketCount(s: AppState): number {
  return Math.max(0, Object.keys(s.garden.harvested).length - s.garden.fed);
}

/** Give one carrot from the basket to Come Back. */
export function feedCarrot(s: AppState): boolean {
  if (basketCount(s) <= 0) return false;
  s.garden.fed += 1;
  return true;
}
