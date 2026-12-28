import { A2 } from "./a2";
import { B1 } from "./b1";
import { B2 } from "./b2";
import { C1 } from "./c1";
import { YARD_A2, YARD_B1 } from "./yard";
import { EVERYDAY_A2, EVERYDAY_B1 } from "./everyday";
import type { Cefr, Pos, Topic, VocabEntry } from "../schema";

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const list = (s: string | undefined, sep: string) =>
  s
    ? s
        .split(sep)
        .map((x) => x.trim())
        .filter(Boolean)
    : undefined;

export function parseVocab(raw: string, level: Cefr): VocabEntry[] {
  const out: VocabEntry[] = [];
  let topic: Topic = "everyday";
  for (const line of raw.split("\n")) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith("#")) {
      topic = t.slice(1).trim() as Topic;
      continue;
    }
    const [en, fr, pos, ex, exFr, syn, ant, col] = t.split("|").map((x) => x.trim());
    const entry: VocabEntry = {
      id: slugify(en),
      en,
      fr,
      level,
      pos: pos as Pos,
      topic,
      ex,
      exFr,
    };
    const s = list(syn, ",");
    const a = list(ant, ",");
    const c = list(col, ";");
    if (s?.length) entry.syn = s;
    if (a?.length) entry.ant = a;
    if (c?.length) entry.col = c;
    out.push(entry);
  }
  return out;
}

export const VOCAB: VocabEntry[] = [
  ...parseVocab(A2, "A2"),
  ...parseVocab(B1, "B1"),
  ...parseVocab(B2, "B2"),
  ...parseVocab(C1, "C1"),
  // the English of a working yard (see src/content/yard.ts)
  ...parseVocab(YARD_A2, "A2"),
  ...parseVocab(YARD_B1, "B1"),
  // the bonus chapter "L'anglais de tous les jours" (see src/content/everyday.ts)
  ...parseVocab(EVERYDAY_A2, "A2"),
  ...parseVocab(EVERYDAY_B1, "B1"),
];

export const VOCAB_BY_ID: Record<string, VocabEntry> = Object.fromEntries(VOCAB.map((v) => [v.id, v]));

export function getWord(id: string): VocabEntry | undefined {
  return VOCAB_BY_ID[id];
}
