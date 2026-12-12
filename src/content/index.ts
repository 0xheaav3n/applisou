import { gilford } from "./worlds/gilford";
import { belfast } from "./worlds/belfast";
import { world1 } from "./worlds/world1";
import { wales } from "./worlds/wales";
import { scotland } from "./worlds/scotland";
import { world2 } from "./worlds/world2";
import { world3 } from "./worlds/world3";
import { world4 } from "./worlds/world4";
import { world5 } from "./worlds/world5";
import type { Chapter, Exercise, Lesson, World } from "./schema";

export const WORLDS: World[] = [gilford, belfast, world1, wales, world2, world3, scotland, world4, world5];

/**
 * The thread that ties the nine stops together: one journey, six countries,
 * nine regions at the same scale, each reached by a real route from the previous one.
 */
export const JOURNEY = {
  title: "Le grand voyage de Come Back",
  prologue:
    "Tout commence à Gilford, en Irlande du Nord, dans l'écurie où tu travailles. C'est là que tu rencontres Come Back, un poney bai au regard malicieux. Ensemble, vous partez à travers le monde anglophone : six pays, neuf régions, de la petite ville de Gilford jusqu'à la côte californienne. À chaque étape, un guide t'accueille, des histoires t'attendent et un examen te donne le tampon de ton passeport.",
  epilogue: "Au bout de la route, face au Pacifique, Come Back, fidèle à son nom, te ramène à Gilford, là où tout a commencé.",
};

export const COUNTRIES: { name: string; worlds: World[] }[] = [];
for (const w of WORLDS) {
  const last = COUNTRIES[COUNTRIES.length - 1];
  if (last?.name === w.country) last.worlds.push(w);
  else COUNTRIES.push({ name: w.country, worlds: [w] });
}

export const TRANSPORT_LABELS: Record<World["arrival"]["mode"], string> = { start: "Départ", ferry: "Ferry", train: "Train", plane: "Avion" };

export interface LessonRef {
  lesson: Lesson;
  chapter: Chapter;
  world: World;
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

export const LESSON_BY_ID: Record<string, LessonRef> = Object.fromEntries(LESSONS.map((l) => [l.lesson.id, l]));
export const WORLD_BY_ID: Record<string, World> = Object.fromEntries(WORLDS.map((w) => [w.id, w]));

export function worldLessons(worldId: string): LessonRef[] {
  return LESSONS.filter((l) => l.world.id === worldId);
}

/** All authored grammar/practice exercises keyed by id, for adaptive practice and boss exams. */
export const EXERCISE_BY_ID: Record<string, Exercise> = {};
for (const { lesson } of LESSONS) {
  for (const e of lesson.exercises) EXERCISE_BY_ID[e.id] = e;
  for (const e of lesson.text.questions) EXERCISE_BY_ID[e.id] = e;
}

/** Human labels for grammar tags (used in stats and recommendations). */
export const TAG_LABELS: Record<string, string> = {};
for (const { lesson } of LESSONS) TAG_LABELS[lesson.tag] = lesson.grammar.title;
Object.assign(TAG_LABELS, {
  "frequency-expressions": "Expressions de fréquence",
  "look-like": "Look like",
  "irregular-verbs": "Verbes irréguliers",
  invitations: "Inviter / refuser",
  politeness: "Politesse",
  "stative-verbs": "Verbes d'état",
  offers: "Offres et propositions",
  register: "Registre de langue",
  idioms: "Expressions idiomatiques",
  hedging: "Nuance (hedging)",
  "dangling-participle": "Participe flottant",
  contractions: "Contractions (I'm, don't…)",
  "ing-spelling": "Orthographe en -ing",
  "short-answers": "Réponses courtes (Yes, I do)",
  "whose-whos": "Whose ou who's",
  "subject-questions": "Questions sur le sujet (Who called?)",
  "prepositions-place": "Prépositions de lieu",
  "a-an": "A ou an",
  "hard-hardly": "Hard ou hardly",
  sequencing: "Enchaîner un récit (first, then…)",
  "too-very": "Too ou very",
  "so-that": "So… that",
  "maybe-may-be": "Maybe ou may be",
  "make-let": "Make ou let",
  "synonyms-antonyms": "Synonymes et contraires",
});

export function wordIdsForWorld(worldId: string): string[] {
  return [...new Set(worldLessons(worldId).flatMap((l) => l.lesson.vocab))];
}
