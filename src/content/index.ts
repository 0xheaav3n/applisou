import { bretagne } from "./worlds/bretagne";
import { gilford } from "./worlds/gilford";
import { belfast } from "./worlds/belfast";
import { world1 } from "./worlds/world1";
import { cork } from "./worlds/cork";
import { wales } from "./worlds/wales";
import { scotland } from "./worlds/scotland";
import { world2 } from "./worlds/world2";
import { world3 } from "./worlds/world3";
import { world4 } from "./worlds/world4";
import { world5 } from "./worlds/world5";
import { EVERYDAY } from "./everyday";
import type { Chapter, Exercise, Lesson, World } from "./schema";

export const WORLDS: World[] = [bretagne, gilford, belfast, world1, cork, wales, world2, world3, scotland, world4, world5];

/**
 * The thread that ties the eleven stops together: one journey, seven countries,
 * eleven regions at the same scale, each reached by a real route from the previous one.
 */
export const JOURNEY = {
  title: "Le grand voyage de Come Back",
  prologue:
    "Tout commence à la maison, à La Chapelle-des-Fougeretz, en Bretagne, dans le box de Come Back, ton cheval. Ensemble, vous partez à travers le monde anglophone : de Cherbourg, le ferry vous emmène en Irlande, puis la route continue jusqu'à la côte californienne. Sept pays, onze étapes. À chaque étape, un guide t'accueille, des histoires t'attendent et un examen te donne le tampon de ton passeport.",
  epilogue: "Au bout de la route, face au Pacifique, Come Back, fidèle à son nom, te ramène à la maison, à La Chapelle-des-Fougeretz, là où tout a commencé.",
};

/** A place name without its article ("Le Pembrokeshire" → "Pembrokeshire"), except for towns where it is part of the name. */
export function shortPlace(region: string): string {
  return region.includes("-") ? region : region.replace(/^(L'|La |Les |Le )/, "");
}

export const COUNTRIES: { name: string; worlds: World[] }[] = [];
for (const w of WORLDS) {
  const last = COUNTRIES[COUNTRIES.length - 1];
  if (last?.name === w.country) last.worlds.push(w);
  else COUNTRIES.push({ name: w.country, worlds: [w] });
}

export const TRANSPORT_LABELS: Record<World["arrival"]["mode"], string> = { start: "Départ", ferry: "Ferry", train: "Train", plane: "Avion" };

/** What a lesson needs to know about where it belongs: a stop of the journey, or the bonus chapter. */
export type LessonHome = Pick<World, "id" | "index" | "name" | "country" | "region" | "cefr" | "level" | "chapters">;

export interface LessonRef {
  lesson: Lesson;
  chapter: Chapter;
  world: LessonHome;
  /** global order index, 0-based */
  order: number;
  /** index within the world */
  indexInWorld: number;
}

export const LESSONS: LessonRef[] = [];
for (const world of WORLDS) {
  let i = 0;
  for (const chapter of world.chapters) {
    for (const lesson of chapter.lessons) {
      LESSONS.push({ lesson, chapter, world, order: LESSONS.length, indexInWorld: i++ });
    }
  }
}

/** The bonus chapter "L'anglais de tous les jours": open at any time, outside the journey and its counts. */
export const BONUS_LESSONS: LessonRef[] = EVERYDAY.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ lesson, chapter, world: EVERYDAY })))
  .map((l, i) => ({ ...l, order: LESSONS.length + i, indexInWorld: i }));
export const BONUS_ID = EVERYDAY.id;
export function isBonusLesson(ref: LessonRef | undefined): boolean {
  return ref?.world.id === BONUS_ID;
}

/** Journey and bonus lessons together: what has been learnt, whichever path it came from. */
export const ALL_LESSONS: LessonRef[] = [...LESSONS, ...BONUS_LESSONS];

export const LESSON_BY_ID: Record<string, LessonRef> = Object.fromEntries(ALL_LESSONS.map((l) => [l.lesson.id, l]));
export const WORLD_BY_ID: Record<string, World> = Object.fromEntries(WORLDS.map((w) => [w.id, w]));

export function worldLessons(worldId: string): LessonRef[] {
  return LESSONS.filter((l) => l.world.id === worldId);
}

/** All authored grammar/practice exercises keyed by id, for adaptive practice and boss exams. */
export const EXERCISE_BY_ID: Record<string, Exercise> = {};
for (const { lesson } of ALL_LESSONS) {
  for (const e of lesson.exercises) EXERCISE_BY_ID[e.id] = e;
  for (const e of lesson.text.questions) EXERCISE_BY_ID[e.id] = e;
}

/** Human labels for grammar tags (used in stats and recommendations). */
export const TAG_LABELS: Record<string, string> = {};
for (const { lesson } of ALL_LESSONS) TAG_LABELS[lesson.tag] = lesson.grammar.title;
Object.assign(TAG_LABELS, {
  "frequency-expressions": "Expressions de fréquence",
  "look-like": "Look like",
  "irregular-verbs": "Verbes irréguliers",
  quantifiers: "A few, a little, much, many",
  "time-prepositions": "For, during, by, until",
  "can-could": "Could, be able to",
  invitations: "Inviter / refuser",
  politeness: "Politesse",
  "stative-verbs": "Verbes d'état",
  offers: "Offres et propositions",
  register: "Registre de langue",
  idioms: "Expressions idiomatiques",
  hedging: "Nuance (hedging)",
  "dangling-participle": "Participe flottant",
});

export function wordIdsForWorld(worldId: string): string[] {
  return [...new Set(worldLessons(worldId).flatMap((l) => l.lesson.vocab))];
}
