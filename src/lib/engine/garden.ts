import { masteryOf, type SrsCard } from "./srs";

/**
 * Come Back's carrot patch: every word in the reviews is a carrot, and it grows with the word's real mastery
 * (the same scale as the plants on the Mots page). Only the carrot of a mastered word can be pulled up.
 */
export type CarrotStage = 0 | 1 | 2 | 3;

export const CARROT_STAGES: { label: string; rule: string }[] = [
  { label: "Pousse", rule: "Mot en apprentissage" },
  { label: "Feuilles", rule: "Mot que tu revois de temps en temps" },
  { label: "Belle carotte", rule: "Presque maîtrisé" },
  { label: "Prête !", rule: "Maîtrisé : retrouvé de mémoire plusieurs fois, sur au moins trois semaines" },
];

export function carrotStage(card: SrsCard): CarrotStage {
  const m = masteryOf(card);
  return m === "mastered" ? 3 : m === "almost" ? 2 : m === "review" ? 1 : 0;
}

export interface Plot {
  wordId: string;
  stage: CarrotStage;
}

/** Number of plots in the patch: four beds of six. */
export const PLOTS = 24;

/**
 * The carrots shown in the patch: the ones ready to pull up first, then the most grown,
 * and among equals the words met most recently. Carrots already pulled up leave the patch.
 */
export function gardenPlots(srs: Record<string, SrsCard>, harvested: Record<string, number>, limit = PLOTS): Plot[] {
  return Object.values(srs)
    .filter((c) => !harvested[c.id])
    .map((c) => ({ wordId: c.id, stage: carrotStage(c), at: c.introducedAt }))
    .sort((a, b) => b.stage - a.stage || b.at - a.at)
    .slice(0, limit)
    .map(({ wordId, stage }) => ({ wordId, stage }));
}

/** How many words are at each stage, across the whole patch (not only the plots shown). */
export function gardenCounts(srs: Record<string, SrsCard>, harvested: Record<string, number>): [number, number, number, number] {
  const n: [number, number, number, number] = [0, 0, 0, 0];
  for (const c of Object.values(srs)) if (!harvested[c.id]) n[carrotStage(c)] += 1;
  return n;
}
