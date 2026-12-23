import { describe, expect, it } from "vitest";
import { VOCAB } from "@/content/vocab";
import { vocabEntrySchema, TOPICS } from "@/content/schema";

describe("vocabulary database", () => {
  it("has at least 1000 entries", () => {
    expect(VOCAB.length).toBeGreaterThanOrEqual(1000);
  });

  it("every entry is valid", () => {
    for (const v of VOCAB) {
      const r = vocabEntrySchema.safeParse(v);
      if (!r.success) throw new Error(`${v.en}: ${r.error.message}`);
    }
  });

  it("has no duplicate ids", () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const v of VOCAB) {
      if (seen.has(v.id)) dups.push(`${v.id} (${seen.get(v.id)} / ${v.level})`);
      seen.set(v.id, v.level);
    }
    expect(dups).toEqual([]);
  });

  it("covers every theme", () => {
    for (const t of TOPICS) expect(VOCAB.some((v) => v.topic === t), t).toBe(true);
  });

  it("examples end with punctuation and translations are not identical to the source", () => {
    for (const v of VOCAB) {
      expect(/[.!?…]$/.test(v.ex), v.en).toBe(true);
      expect(v.ex === v.exFr, v.en).toBe(false);
    }
  });
});

import { YARD_THEMES } from "@/content/yard";
import { VOCAB_BY_ID } from "@/content/vocab";
import { buildYardRun } from "@/lib/engine/yardRun";
import { initialState } from "@/lib/state/types";

describe("stable English (yard)", () => {
  it("every theme word exists and every theme has enough material", () => {
    for (const t of YARD_THEMES) {
      expect(t.words.length, t.id).toBeGreaterThanOrEqual(10);
      expect(t.phrases.length, t.id).toBeGreaterThanOrEqual(5);
      for (const w of t.words) expect(VOCAB_BY_ID[w], `${t.id}: ${w}`).toBeTruthy();
      for (const p of t.phrases) expect(/[.!?]$/.test(p.en), p.en).toBe(true);
    }
  });

  it("builds a session for every theme", () => {
    const st = initialState();
    for (const t of YARD_THEMES) {
      const run = buildYardRun(st, t.id, 42);
      expect(run, t.id).toBeTruthy();
      expect(run!.steps.filter((s) => s.kind === "word").length).toBe(t.words.length);
      expect(run!.steps.length).toBeGreaterThan(t.words.length + 10);
    }
  });
});
