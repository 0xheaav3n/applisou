import { describe, expect, it } from "vitest";
import { SCENARIOS } from "@/content/scenarios";
import { analyzeWriting } from "@/lib/engine/writing";

describe("scripted scenarios", () => {
  it("cover the ten required situations, plus one per Northern Ireland, Wales and Scotland stop", () => {
    expect(SCENARIOS.map((s) => s.id).sort()).toEqual(["boat", "debate", "directions", "everyday", "films", "hobbies", "hotel", "interview", "market", "meeting", "restaurant", "shopping", "stable", "travel"]);
  });
  it("every turn offers a natural answer, and every non-natural answer is explained", () => {
    for (const s of SCENARIOS) {
      expect(s.turns.length).toBeGreaterThanOrEqual(5);
      for (const t of s.turns) {
        expect(t.replies.some((r) => r.grade === "best")).toBe(true);
        for (const r of t.replies) if (r.grade !== "best") expect(r.note, `${s.id}: ${r.en}`).toBeTruthy();
      }
    }
  });
  it("natural answers raise no writing-rule issue", () => {
    for (const s of SCENARIOS)
      for (const t of s.turns)
        for (const r of t.replies.filter((x) => x.grade === "best")) {
          const issues = analyzeWriting(r.en).issues.filter((i) => !["actually", "eventually", "sensible"].includes(i.id));
          expect(issues, `${s.id}: ${r.en}`).toEqual([]);
        }
  });
});
