import { describe, expect, it } from "vitest";
import { ITEM_BY_ID } from "@/lib/engine/gamification";
import { EVENTS, EVENT_BY_ID, activeEvent, buildEventRun, completeEvent, daysUntil, editionKey, upcomingEvent } from "@/lib/seasons";
import { initialState } from "@/lib/state/types";

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day, 12);

describe("seasonal events", () => {
  it("opens each event in its window only", () => {
    expect(activeEvent(d(2026, 12, 21))?.id).toBe("christmas");
    expect(activeEvent(d(2027, 1, 4))?.id).toBe("christmas");
    expect(activeEvent(d(2027, 1, 7))).toBeNull();
    expect(activeEvent(d(2027, 3, 17))?.id).toBe("stpatrick");
    expect(activeEvent(d(2027, 10, 31))?.id).toBe("halloween");
    expect(activeEvent(d(2027, 7, 1))).toBeNull();
  });

  it("counts early January with the previous Christmas", () => {
    const xmas = EVENT_BY_ID.christmas;
    expect(editionKey(xmas, d(2026, 12, 21))).toBe("christmas-2026");
    expect(editionKey(xmas, d(2027, 1, 3))).toBe("christmas-2026");
    expect(daysUntil(xmas, d(2026, 12, 21))).toBe(4);
    expect(daysUntil(xmas, d(2027, 1, 2))).toBeLessThan(0);
  });

  it("teases the next event a few weeks ahead", () => {
    expect(upcomingEvent(d(2027, 2, 28))?.event.id).toBe("stpatrick");
    expect(upcomingEvent(d(2027, 7, 1))).toBeNull();
  });

  it("has well-formed challenges with an existing reward", () => {
    for (const e of EVENTS) {
      expect(ITEM_BY_ID[e.reward.item]?.unlock.type).toBe("event");
      expect(e.questions.length).toBeGreaterThanOrEqual(8);
      expect(e.facts.length).toBeGreaterThanOrEqual(3);
      for (const q of e.questions) {
        if (q.type === "mcq") expect(new Set(q.options).size).toBe(q.options.length);
        if (q.type === "fill" && q.bank) expect(q.bank).toContain(q.answers[0]);
      }
      const run = buildEventRun(e, d(2026, 12, 21), 1);
      expect(run.steps).toHaveLength(e.questions.length);
    }
  });

  it("gives the reward once per edition", () => {
    const s = initialState();
    const e = EVENT_BY_ID.christmas;
    expect(completeEvent(s, e, 40, d(2026, 12, 21)).passed).toBe(false);
    expect(s.inventory.owned).not.toContain("hat-santa");
    const first = completeEvent(s, e, 88, d(2026, 12, 22));
    expect(first).toMatchObject({ passed: true, firstPass: true, item: "hat-santa", coins: 40 });
    expect(s.coins).toBe(40);
    const again = completeEvent(s, e, 100, d(2026, 12, 23));
    expect(again.firstPass).toBe(false);
    expect(s.coins).toBe(40);
    expect(s.events["christmas-2026"]).toEqual({ passed: true, best: 100 });
  });
});
