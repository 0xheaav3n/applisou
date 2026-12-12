/**
 * Deterministic answer checking for typed answers.
 * - normalises case, punctuation, apostrophes and whitespace
 * - expands common contractions so "I'm" == "I am"
 * - accepts minor typos (Levenshtein) and reports them honestly
 */

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\bain't\b/g, "is not"],
  [/n't\b/g, " not"],
  [/\bi'm\b/g, "i am"],
  [/'re\b/g, " are"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
  [/\blet's\b/g, "let us"],
  [/\b(it|that|what|there|here|he|she|who|where)'s\b/g, "$1 is"],
];

const SPELLING_VARIANTS: [RegExp, string][] = [
  // British/American variants are both accepted
  [/\bneighbor/g, "neighbour"],
  [/\bcolor/g, "colour"],
  [/\bfavorite/g, "favourite"],
  [/\bcenter\b/g, "centre"],
  [/\btheater\b/g, "theatre"],
  [/\borganiz/g, "organis"],
  [/\brealiz/g, "realis"],
  [/\bapologiz/g, "apologis"],
  [/\btraveled\b/g, "travelled"],
  [/\btraveler/g, "traveller"],
  [/\bcafe\b/g, "café"],
  [/\bok\b/g, "okay"],
  [/\bgotten\b/g, "got"],
];

export function normalize(input: string): string {
  let s = input
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/[–—]/g, "-")
    .trim();
  for (const [re, rep] of CONTRACTIONS) s = s.replace(re, rep);
  for (const [re, rep] of SPELLING_VARIANTS) s = s.replace(re, rep);
  s = s
    .replace(/[.,!?;:"()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

export type CheckResult =
  | { status: "correct"; matched: string }
  | { status: "typo"; matched: string; distance: number }
  | { status: "wrong"; closest: string };

/** Allowed typo distance depends on length: none for short answers. */
function tolerance(len: number): number {
  if (len <= 4) return 0;
  if (len <= 12) return 1;
  if (len <= 30) return 2;
  return 3;
}

export function checkAnswer(input: string, accepted: string[], opts: { allowTypos?: boolean } = {}): CheckResult {
  const allowTypos = opts.allowTypos ?? true;
  const n = normalize(input);
  let best = { ans: accepted[0] ?? "", d: Infinity };
  for (const ans of accepted) {
    const na = normalize(ans);
    if (n === na) return { status: "correct", matched: ans };
    const d = levenshtein(n, na);
    if (d < best.d) best = { ans, d };
  }
  if (allowTypos && n.length > 0 && best.d <= tolerance(normalize(best.ans).length)) {
    // a typo must not change a grammatically meaningful short word (e.g. "a"→"an", "is"→"it")
    const inputWords = n.split(" ");
    const ansWords = normalize(best.ans).split(" ");
    if (inputWords.length === ansWords.length) {
      const changedShort = inputWords.some((w, i) => w !== ansWords[i] && (w.length <= 3 || ansWords[i].length <= 3));
      if (changedShort) return { status: "wrong", closest: best.ans };
    }
    return { status: "typo", matched: best.ans, distance: best.d };
  }
  return { status: "wrong", closest: best.ans };
}

/** Word-level overlap, used to compare speech-recognition transcripts with a target sentence. */
export function wordOverlap(said: string, target: string): { matched: number; total: number; missing: string[] } {
  const t = normalize(target).split(" ").filter(Boolean);
  const s = normalize(said).split(" ").filter(Boolean);
  const pool = [...s];
  const missing: string[] = [];
  let matched = 0;
  for (const w of t) {
    const idx = pool.findIndex((p) => p === w || (w.length > 4 && levenshtein(p, w) <= 1));
    if (idx >= 0) {
      matched++;
      pool.splice(idx, 1);
    } else missing.push(w);
  }
  return { matched, total: t.length, missing };
}

/** Diff helper for showing corrections: marks words in `input` that differ from `target`. */
export function diffWords(input: string, target: string): { word: string; ok: boolean }[] {
  const a = input.trim().split(/\s+/);
  const b = normalize(target).split(" ");
  return a.map((w, i) => ({ word: w, ok: normalize(w) === b[i] }));
}
