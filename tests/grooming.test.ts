import { describe, expect, it } from "vitest";
import { PARTS, STEPS, TOOLS, TOOL_ORDER, groomingSession } from "@/content/grooming";
import { VOCAB_BY_ID } from "@/content/vocab";
import { rng } from "@/lib/engine/random";

describe("grooming mini-game", () => {
  it("every tool and part is a real vocabulary word", () => {
    for (const t of Object.values(TOOLS)) expect(VOCAB_BY_ID[t.wordId], t.wordId).toBeTruthy();
    for (const p of Object.values(PARTS)) expect(VOCAB_BY_ID[p.wordId], p.wordId).toBeTruthy();
  });
  it("the box holds every tool once", () => {
    expect(new Set(TOOL_ORDER).size).toBe(Object.keys(TOOLS).length);
  });
  it("each step uses a known tool on known parts", () => {
    for (const s of Object.values(STEPS)) {
      expect(TOOLS[s.tool]).toBeTruthy();
      expect(s.parts.length).toBeGreaterThan(0);
      for (const p of s.parts) expect(PARTS[p]).toBeTruthy();
    }
  });
  it("a session keeps the routine order and ends with the weather step", () => {
    for (let seed = 1; seed < 30; seed++) {
      const day = groomingSession(rng(seed), false).map((s) => s.id);
      expect(day.slice(0, 5)).toEqual(["collar", "feet", "curry", "legs", "shine"]);
      expect(day).toHaveLength(8);
      expect(new Set(day).size).toBe(8);
      expect(day.at(-1)).toBe("spray");
      expect(groomingSession(rng(seed), true).at(-1)!.id).toBe("rug");
    }
  });
  it("the curry comb is never asked for on the head or legs", () => {
    expect(STEPS.curry.parts).not.toContain("head");
    expect(STEPS.curry.parts).not.toContain("legs");
  });
});
