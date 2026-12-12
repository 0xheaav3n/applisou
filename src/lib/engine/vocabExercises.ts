import type { Exercise, VocabEntry } from "@/content/schema";
import { VOCAB, VOCAB_BY_ID } from "@/content/vocab";
import { hashString, rng, shuffle } from "./random";
import type { ReviewKind } from "./srs";

/** English answer variants accepted for active recall. */
export function acceptedEnglish(w: VocabEntry): string[] {
  const base = w.en;
  const out = new Set([base]);
  out.add(base.replace(/^to /, ""));
  if (w.pos === "v" && !base.startsWith("to ")) out.add(`to ${base}`);
  if (w.pos === "idiom" && base.startsWith("to ")) out.add(base.slice(3));
  for (const s of w.syn ?? []) {
    // close synonyms of the same register are also accepted for recall
    if (s.split(" ").length <= 3) out.add(s);
  }
  return [...out];
}

function distractors(w: VocabEntry, n: number, field: "fr" | "en", rand: () => number): string[] {
  const pools = [
    VOCAB.filter((v) => v.id !== w.id && v.topic === w.topic && v.pos === w.pos),
    VOCAB.filter((v) => v.id !== w.id && v.pos === w.pos && v.level === w.level),
    VOCAB.filter((v) => v.id !== w.id && v.topic === w.topic),
    VOCAB.filter((v) => v.id !== w.id),
  ];
  const chosen: string[] = [];
  const forbidden = new Set([w[field].toLowerCase(), ...(w.syn ?? []).map((s) => s.toLowerCase())]);
  for (const pool of pools) {
    for (const v of shuffle(pool, rand)) {
      const val = v[field];
      if (chosen.length >= n) break;
      if (forbidden.has(val.toLowerCase()) || chosen.includes(val)) continue;
      chosen.push(val);
    }
    if (chosen.length >= n) break;
  }
  return chosen;
}

/** Finds the headword (or an inflected form) inside the example sentence. */
export function findInExample(w: VocabEntry): string | null {
  const ex = w.ex;
  const lower = ex.toLowerCase();
  const head = w.en.replace(/^to /, "").toLowerCase();
  const idx = lower.indexOf(head);
  if (idx >= 0) {
    // extend to the end of the word (e.g. "celebrate" → "celebrated")
    let end = idx + head.length;
    while (end < ex.length && /[a-z]/i.test(ex[end])) end++;
    if (idx > 0 && /[a-z]/i.test(ex[idx - 1])) return null;
    return ex.slice(idx, end);
  }
  if (!head.includes(" ") && head.length >= 4) {
    const stem = head.replace(/(e|y)$/, "");
    const m = ex.match(new RegExp(`\\b(${stem}\\w*)`, "i"));
    if (m) return m[1];
  }
  return null;
}

export function makeVocabExercise(wordId: string, kind: ReviewKind, seed = 0): Exercise {
  const w = VOCAB_BY_ID[wordId];
  if (!w) throw new Error(`Unknown word ${wordId}`);
  const rand = rng(hashString(wordId) + seed);
  const id = `v:${wordId}:${kind}:${seed}`;
  const explanation = `${w.en} = ${w.fr}. Exemple : « ${w.ex} » — ${w.exFr}`;

  if (kind === "cloze") {
    const form = findInExample(w);
    if (form) {
      const sentence = w.ex.replace(form, "___");
      const bank = shuffle([form, ...distractors(w, 3, "en", rand)], rand);
      return { id, type: "fill", sentence, answers: [form], bank, explanation, wordId: w.id, skill: "vocabulary", translation: w.exFr };
    }
    kind = "recall";
  }

  if (kind === "recall") {
    return {
      id,
      type: "translate",
      direction: "fr-en",
      source: w.fr,
      answers: acceptedEnglish(w),
      explanation,
      wordId: w.id,
      skill: "vocabulary",
    };
  }

  const options = [w.fr, ...distractors(w, 3, "fr", rand)];
  if (kind === "listening") {
    return {
      id,
      type: "mcq",
      prompt: "Écoute et choisis la bonne traduction.",
      audio: w.en,
      options,
      answer: 0,
      explanation,
      wordId: w.id,
      skill: "listening",
    };
  }
  return {
    id,
    type: "mcq",
    prompt: `Que signifie « ${w.en} » ?`,
    options,
    answer: 0,
    explanation,
    wordId: w.id,
    skill: "vocabulary",
  };
}

/** Synonym/antonym questions where data exists (B1+ enrichment). */
export function makeRelationExercise(wordId: string, seed = 0): Exercise | null {
  const w = VOCAB_BY_ID[wordId];
  if (!w) return null;
  const rand = rng(hashString(wordId) + seed + 7);
  const useAnt = !!w.ant?.length && (!w.syn?.length || rand() < 0.4);
  const target = useAnt ? w.ant?.[0] : w.syn?.[0];
  if (!target) return null;
  const others = distractors(w, 6, "en", rand).filter((d) => d.toLowerCase() !== target.toLowerCase() && !(w.syn ?? []).includes(d) && !(w.ant ?? []).includes(d));
  return {
    id: `v:${wordId}:${useAnt ? "ant" : "syn"}:${seed}`,
    type: "mcq",
    prompt: useAnt ? `Quel est le contraire de « ${w.en} » ?` : `Quel mot est le plus proche de « ${w.en} » ?`,
    options: [target, ...others.slice(0, 3)],
    answer: 0,
    explanation: `${w.en} (${w.fr}) — ${useAnt ? "contraire" : "synonyme"} : ${target}.`,
    wordId: w.id,
    skill: "vocabulary",
    tag: "synonyms-antonyms",
  };
}

export function makeMatch(wordIds: string[], seed = 0): Exercise {
  const words = wordIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
  return {
    id: `m:${wordIds.join(",")}:${seed}`,
    type: "match",
    pairs: words.map((w) => [w.en, w.fr] as [string, string]),
    explanation: "Associe chaque mot anglais à sa traduction.",
    skill: "vocabulary",
  };
}
