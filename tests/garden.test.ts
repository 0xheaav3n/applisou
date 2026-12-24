import { describe, expect, it } from "vitest";
import { carrotStage, gardenCounts, gardenPlots } from "@/lib/engine/garden";
import { newCard, type SrsCard } from "@/lib/engine/srs";
import { basketCount, feedCarrot, harvestCarrot } from "@/lib/state/actions";
import { initialState } from "@/lib/state/types";

const card = (id: string, o: Partial<SrsCard> = {}): SrsCard => ({ ...newCard(id, 0), ...o });
const mastered = (id: string) => card(id, { interval: 30, reps: 6, recall: { c: 4, n: 5 } });

describe("carrot patch", () => {
  it("a carrot grows with the real mastery of its word", () => {
    expect(carrotStage(card("a"))).toBe(0);
    expect(carrotStage(card("b", { reps: 2, interval: 4 }))).toBe(1);
    expect(carrotStage(card("c", { reps: 4, interval: 12 }))).toBe(2);
    expect(carrotStage(mastered("d"))).toBe(3);
  });

  it("shows the carrots ready to pull first, and leaves out those already pulled", () => {
    const srs = { a: card("a"), d: mastered("d"), e: mastered("e") };
    const plots = gardenPlots(srs, { e: 1 });
    expect(plots.map((p) => p.wordId)).toEqual(["d", "a"]);
    expect(gardenCounts(srs, { e: 1 })).toEqual([1, 0, 0, 1]);
  });

  it("only a mastered word can be harvested, once, and it fills the basket", () => {
    const s = initialState();
    s.srs = { a: card("a"), d: mastered("d") };
    const coins = s.coins;
    expect(harvestCarrot(s, "a")).toBe(false);
    expect(harvestCarrot(s, "d")).toBe(true);
    expect(harvestCarrot(s, "d")).toBe(false);
    expect(s.coins).toBe(coins + 2);
    expect(basketCount(s)).toBe(1);
    expect(feedCarrot(s)).toBe(true);
    expect(feedCarrot(s)).toBe(false);
    expect(basketCount(s)).toBe(0);
    // the word itself stays in the reviews
    expect(s.srs.d).toBeTruthy();
  });
});
