import { isBonusLesson, LESSONS, LESSON_BY_ID, TAG_LABELS, WORLDS, WORLD_BY_ID, worldLessons, type LessonRef } from "@/content";
import type { Skill, World } from "@/content/schema";
import type { AppState } from "@/lib/state/types";

export const LESSON_PASS = 70;
export const BOSS_PASS = 70;
export const BOSS_SKILL_MIN = 50;
/** Taking the exam before finishing all lessons requires a higher score */
export const BOSS_EARLY_PASS = 80;

export function starsFor(score: number): number {
  if (score >= 90) return 3;
  if (score >= 80) return 2;
  if (score >= LESSON_PASS) return 1;
  return 0;
}

export function isWorldUnlocked(state: AppState, worldId: string): boolean {
  const w = WORLD_BY_ID[worldId];
  if (!w) return false;
  if (w.index === 1) return true;
  const prev = WORLDS.find((x) => x.index === w.index - 1);
  if (prev && state.bosses[prev.id]?.passed) return true;
  // A world already started keeps its access (saves made before new stops were inserted earlier in the route).
  return !!state.bosses[w.id] || worldLessons(w.id).some((l) => state.lessons[l.lesson.id]?.completed);
}

export function worldRequirement(state: AppState, worldId: string): string | null {
  const w = WORLD_BY_ID[worldId];
  if (!w || isWorldUnlocked(state, worldId)) return null;
  const prev = WORLDS.find((x) => x.index === w.index - 1)!;
  return `Réussis l'examen final de l'étape ${prev.index}, ${prev.region.replace(/^(L'|La |Les |Le )/, (m) => m.toLowerCase())} (${prev.boss.name}), pour débloquer ce monde.`;
}

export function isLessonUnlocked(state: AppState, lessonId: string): boolean {
  const ref = LESSON_BY_ID[lessonId];
  // the bonus chapter is open from the start, in any order
  if (isBonusLesson(ref)) return true;
  if (!ref || !isWorldUnlocked(state, ref.world.id)) return false;
  if (ref.indexInWorld === 0) return true;
  const prev = worldLessons(ref.world.id)[ref.indexInWorld - 1];
  return !!state.lessons[prev.lesson.id]?.completed;
}

export function worldProgress(state: AppState, worldId: string) {
  const lessons = worldLessons(worldId);
  const done = lessons.filter((l) => state.lessons[l.lesson.id]?.completed).length;
  return { done, total: lessons.length, allDone: done === lessons.length, bossPassed: !!state.bosses[worldId]?.passed };
}

export function bossAccess(state: AppState, worldId: string): "locked" | "early" | "ready" | "passed" {
  if (!isWorldUnlocked(state, worldId)) return "locked";
  const p = worldProgress(state, worldId);
  if (p.bossPassed) return "passed";
  return p.allDone ? "ready" : "early";
}

function worldStarted(state: AppState, worldId: string): boolean {
  return !!state.bosses[worldId] || worldLessons(worldId).some((l) => state.lessons[l.lesson.id]?.completed);
}

/** Stops 1–5 (A2 to A2+) are the ones a learner who starts at B1 can validate by exam alone. */
export const FAST_TRACK_LAST_INDEX = 5;

/**
 * "Passage" exam: with a declared B1 start, an A2 stop that is open and untouched is validated by its exam
 * (at the early-exam bar, BOSS_EARLY_PASS). After a failed attempt, or once a lesson is started there, the stop goes back to its lessons.
 */
export function fastTrack(state: AppState, worldId: string): boolean {
  const w = WORLD_BY_ID[worldId];
  if (!w || state.profile.startLevel !== "B1" || w.index > FAST_TRACK_LAST_INDEX) return false;
  return isWorldUnlocked(state, worldId) && !worldStarted(state, worldId);
}

/**
 * Where the traveller is: the first unfinished stop from the furthest one already started.
 * A stop inserted earlier in the route later on (Brittany, Cork) stays open but does not pull a save back.
 */
export function currentWorld(state: AppState): World {
  let furthest = 0;
  WORLDS.forEach((w, i) => {
    if (worldStarted(state, w.id)) furthest = i;
  });
  for (let i = furthest; i < WORLDS.length; i++) if (!state.bosses[WORLDS[i].id]?.passed) return WORLDS[i];
  return WORLDS[WORLDS.length - 1];
}

export function nextLesson(state: AppState): LessonRef | null {
  const here = currentWorld(state);
  if (isWorldUnlocked(state, here.id)) {
    const ref = worldLessons(here.id).find((l) => !state.lessons[l.lesson.id]?.completed);
    if (ref) return ref;
  }
  for (const ref of LESSONS) {
    if (!isWorldUnlocked(state, ref.world.id)) break;
    if (!state.lessons[ref.lesson.id]?.completed) return ref;
  }
  return null;
}

/** Provisional CEFR estimate based on passed boss exams — never presented as a certification. */
export function provisionalLevel(state: AppState): { label: string; detail: string } {
  const passed = WORLDS.filter((w) => state.bosses[w.id]?.passed);
  if (!passed.length)
    return state.profile.startLevel === "B1"
      ? { label: "B1 (déclaré)", detail: "Basé sur ton niveau déclaré. Réussis un examen de passage pour une estimation." }
      : { label: "A2 (point de départ)", detail: "Basé sur ton niveau déclaré. Réussis le premier examen pour une estimation." };
  const last = passed[passed.length - 1];
  if (state.profile.startLevel === "B1" && last.index <= FAST_TRACK_LAST_INDEX)
    return {
      label: "B1 (déclaré)",
      detail: `${passed.filter((w) => w.index <= FAST_TRACK_LAST_INDEX).length}/${FAST_TRACK_LAST_INDEX} premières étapes validées par examen. Estimation provisoire, pas une certification officielle.`,
    };
  const labels: Record<string, string> = { bretagne: "A2 (départ)", gilford: "A2 en cours", belfast: "A2", w1: "A2 consolidé", cork: "A2+", wales: "A2+ / B1", w2: "B1 en cours", w3: "B1", scotland: "B1+", w4: "B2", w5: "C1 (visé)" };
  return {
    label: labels[last.id] ?? last.cefr,
    detail: `Estimation provisoire d'après l'examen « ${last.boss.name} ». Ce n'est pas une certification officielle.`,
  };
}

/* ------------------------------------------------------------------ */
/* Adaptive learning                                                   */
/* ------------------------------------------------------------------ */

export interface WeakTag {
  tag: string;
  label: string;
  accuracy: number;
  attempts: number;
}

/** Grammar concepts with low accuracy (≥4 attempts and <65%), worst first. */
export function weakTags(state: AppState, limit = 3): WeakTag[] {
  return Object.entries(state.stats.tags)
    .filter(([tag, v]) => !tag.startsWith("__") && v.n >= 4 && v.c / v.n < 0.65)
    .map(([tag, v]) => ({ tag, label: TAG_LABELS[tag] ?? tag, accuracy: v.c / v.n, attempts: v.n }))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, limit);
}

export function strongTags(state: AppState, limit = 3): WeakTag[] {
  return Object.entries(state.stats.tags)
    .filter(([tag, v]) => !tag.startsWith("__") && v.n >= 6 && v.c / v.n >= 0.85)
    .map(([tag, v]) => ({ tag, label: TAG_LABELS[tag] ?? tag, accuracy: v.c / v.n, attempts: v.n }))
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, limit);
}

export function skillAccuracy(state: AppState, skill: Skill): number | null {
  const v = state.stats.skills[skill];
  if (!v || v.n < 3) return null;
  return v.c / v.n;
}

export interface Recommendation {
  id: string;
  title: string;
  detail: string;
  href: string;
}

export function recommendations(state: AppState, dueCount: number): Recommendation[] {
  const recs: Recommendation[] = [];
  if (dueCount > 0)
    recs.push({ id: "review", title: `${dueCount} mot${dueCount > 1 ? "s" : ""} à réviser`, detail: "La révision espacée fixe le vocabulaire à long terme.", href: "/vocabulary/review" });
  for (const w of weakTags(state, 2))
    recs.push({
      id: `tag-${w.tag}`,
      title: `Retravailler : ${w.label}`,
      detail: `${Math.round(w.accuracy * 100)} % de réussite sur ${w.attempts} essais. Une séance ciblée t'aidera.`,
      href: `/practice?tag=${encodeURIComponent(w.tag)}`,
    });
  const listening = skillAccuracy(state, "listening");
  if (listening !== null && listening < 0.6)
    recs.push({ id: "listening", title: "Entraîne ton oreille", detail: "Ton score d'écoute est plus faible : fais une séance d'écoute.", href: "/practice?mode=listening" });
  const next = nextLesson(state);
  const here = currentWorld(state);
  if (fastTrack(state, here.id))
    recs.push({ id: "passage", title: `Examen de passage : ${here.boss.name}`, detail: "Tu te débrouilles déjà : valide cette étape directement par son examen.", href: `/boss?world=${here.id}` });
  else if (next) recs.push({ id: "lesson", title: `Leçon : ${next.lesson.title}`, detail: next.lesson.titleFr, href: `/lesson?id=${next.lesson.id}` });
  const strong = strongTags(state, 1)[0];
  if (strong && next)
    recs.push({
      id: "challenge",
      title: "Prête pour plus difficile",
      detail: `Tu maîtrises bien « ${strong.label} ». Avance dans l'aventure ou tente l'examen du monde.`,
      href: `/world?id=${next.world.id}`,
    });
  return recs;
}
