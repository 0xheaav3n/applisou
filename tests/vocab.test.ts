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
