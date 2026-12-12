/**
 * Spaced repetition based on SM-2 (Wozniak, 1990), adapted for language learning:
 * - Recognition (EN→FR choice, listening) and active recall (FR→EN typing) are tracked separately.
 * - Recognition-only success grows intervals more slowly and is capped until recall has been proven.
 * - A word can never be "mastered" after a single correct answer: it needs a long interval AND
 *   repeated successful active recall.
 */

export type ReviewKind = "recognition" | "recall" | "listening" | "cloze";

export interface SrsCard {
  id: string;
  ease: number;
  /** days */
  interval: number;
  reps: number;
  lapses: number;
  /** epoch ms */
  due: number;
  introducedAt: number;
  lastReviewed?: number;
  recog: { c: number; n: number };
  recall: { c: number; n: number };
}

export type MasteryState = "new" | "learning" | "review" | "almost" | "mastered";

export const MASTERY_LABELS: Record<MasteryState, string> = {
  new: "Nouveau",
  learning: "En apprentissage",
  review: "En révision",
  almost: "Presque maîtrisé",
  mastered: "Maîtrisé",
};

const DAY = 86_400_000;
const MIN_EASE = 1.3;
/** Until a word has been actively recalled correctly at least twice, intervals are capped. */
const RECOGNITION_CAP_DAYS = 6;

export function newCard(id: string, now: number): SrsCard {
  return {
    id,
    ease: 2.5,
    interval: 0,
    reps: 0,
    lapses: 0,
    // first review shortly after discovery (same day)
    due: now + 10 * 60_000,
    introducedAt: now,
    recog: { c: 0, n: 0 },
    recall: { c: 0, n: 0 },
  };
}

/**
 * Converts an outcome into an SM-2 quality grade (0–5).
 * correct recall = 5, recall with typo = 4, correct recognition = 3 (weaker evidence), wrong = 1.
 */
export function qualityFor(kind: ReviewKind, correct: boolean, typo = false): number {
  if (!correct) return 1;
  if (kind === "recall") return typo ? 4 : 5;
  if (kind === "cloze") return 4;
  return 3;
}

export function review(card: SrsCard, kind: ReviewKind, correct: boolean, now: number, typo = false): SrsCard {
  const q = qualityFor(kind, correct, typo);
  const c: SrsCard = {
    ...card,
    recog: { ...card.recog },
    recall: { ...card.recall },
    lastReviewed: now,
  };
  const track = kind === "recall" || kind === "cloze" ? c.recall : c.recog;
  track.n += 1;
  if (correct) track.c += 1;

  if (q < 3) {
    c.reps = 0;
    c.lapses += 1;
    c.interval = 0;
    c.ease = Math.max(MIN_EASE, c.ease - 0.2);
    c.due = now + 10 * 60_000; // relearn in the same session/day
    return c;
  }

  c.reps += 1;
  if (c.reps === 1) c.interval = 1;
  else if (c.reps === 2) c.interval = 3;
  else c.interval = Math.round(Math.max(1, c.interval) * c.ease);

  // recognition is weaker evidence: grow more slowly
  if (q === 3) c.interval = Math.max(1, Math.round(c.interval * 0.8));

  c.ease = Math.max(MIN_EASE, c.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

  if (c.recall.c < 2) c.interval = Math.min(c.interval, RECOGNITION_CAP_DAYS);
  c.interval = Math.min(c.interval, 365);
  c.due = now + c.interval * DAY;
  return c;
}

export function masteryOf(card: SrsCard | undefined): MasteryState {
  if (!card) return "new";
  const recallAcc = card.recall.n ? card.recall.c / card.recall.n : 0;
  if (card.interval >= 21 && card.recall.c >= 3 && recallAcc >= 0.6) return "mastered";
  if (card.interval >= 10 || (card.interval >= 21 && card.recall.c < 3)) return "almost";
  if (card.reps >= 2 && card.interval >= 3) return "review";
  return "learning";
}

export function isDifficult(card: SrsCard | undefined, flagged = false): boolean {
  if (flagged) return true;
  if (!card) return false;
  return card.lapses >= 2 || card.ease < 2.0;
}

export function isDue(card: SrsCard, now: number): boolean {
  return card.due <= now;
}

/** Due cards, difficult ones first, then the most overdue. */
export function dueCards(cards: Record<string, SrsCard>, now: number, flags: Record<string, { difficult?: boolean }> = {}, limit = 20): SrsCard[] {
  return Object.values(cards)
    .filter((c) => isDue(c, now))
    .sort((a, b) => {
      const da = isDifficult(a, flags[a.id]?.difficult) ? 1 : 0;
      const db = isDifficult(b, flags[b.id]?.difficult) ? 1 : 0;
      if (da !== db) return db - da;
      return a.due - b.due;
    })
    .slice(0, limit);
}

/** Pick the most informative review format for a card. */
export function nextKind(card: SrsCard, seed: number): ReviewKind {
  if (card.reps === 0 && card.recog.c === 0) return seed % 2 ? "recognition" : "listening";
  if (card.recall.n <= card.recog.n - 1) return seed % 3 === 0 ? "cloze" : "recall";
  const kinds: ReviewKind[] = ["recall", "recognition", "cloze", "recall", "listening"];
  return kinds[seed % kinds.length];
}

/** Forecast of reviews due per day for the next n days. */
export function forecast(cards: Record<string, SrsCard>, now: number, days = 7): number[] {
  const out = Array(days).fill(0) as number[];
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  for (const c of Object.values(cards)) {
    const d = Math.floor((c.due - start.getTime()) / DAY);
    if (d < 0) out[0]++;
    else if (d < days) out[d]++;
  }
  return out;
}
