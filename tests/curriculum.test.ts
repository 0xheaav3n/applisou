import { describe, expect, it } from "vitest";
import { ALL_LESSONS, BONUS_LESSONS, COUNTRIES, LESSONS, WORLDS } from "@/content";
import { SCENARIOS } from "@/content/scenarios";
import { ITEM_BY_ID } from "@/lib/engine/gamification";
import { lessonSchema, worldSchema } from "@/content/schema";
import { VOCAB_BY_ID } from "@/content/vocab";

describe("curriculum", () => {
  it("has eleven valid worlds", () => {
    expect(WORLDS).toHaveLength(11);
    for (const w of WORLDS) {
      const r = worldSchema.safeParse(w);
      if (!r.success) throw new Error(`${w.id}: ${JSON.stringify(r.error.issues.slice(0, 3), null, 2)}`);
    }
  });

  it("every lesson references existing vocabulary", () => {
    const missing: string[] = [];
    for (const { lesson } of ALL_LESSONS) for (const id of lesson.vocab) if (!VOCAB_BY_ID[id]) missing.push(`${lesson.id}: ${id}`);
    expect(missing).toEqual([]);
  });

  it("exercise ids are unique", () => {
    const ids = new Set<string>();
    for (const { lesson } of ALL_LESSONS) {
      for (const e of [...lesson.exercises, ...lesson.text.questions, ...lesson.speaking, lesson.writing]) {
        expect(ids.has(e.id), e.id).toBe(false);
        ids.add(e.id);
      }
    }
  });

  it("multiple-choice items have unique options and a valid answer", () => {
    for (const { lesson } of ALL_LESSONS) {
      for (const e of [...lesson.exercises, ...lesson.text.questions]) {
        if (e.type !== "mcq") continue;
        expect(new Set(e.options).size, e.id).toBe(e.options.length);
        expect(e.answer).toBeLessThan(e.options.length);
      }
    }
  });

  it("fill-in sentences have exactly one blank, and word banks contain an answer", () => {
    for (const { lesson } of ALL_LESSONS) {
      for (const e of lesson.exercises) {
        if (e.type !== "fill") continue;
        expect(e.sentence.split("___").length, e.id).toBe(2);
        if (e.bank) expect(e.bank.some((b) => e.answers.includes(b)), e.id).toBe(true);
      }
    }
  });

  it("every exercise has an explanation", () => {
    for (const { lesson } of ALL_LESSONS) {
      for (const e of lesson.exercises.filter((x) => x.type !== "dictation")) expect(e.explanation && e.explanation.length > 5, e.id).toBe(true);
    }
  });

  it("writing targets are valid regular expressions that match the model answer", () => {
    const all = [...ALL_LESSONS.map((l) => l.lesson.writing), ...WORLDS.map((w) => w.boss.writing)];
    for (const w of all) {
      for (const src of w.target ?? []) new RegExp(src, "i");
      if (w.target?.length) {
        const ok = w.target.some((src) => new RegExp(src, "im").test(w.model));
        expect(ok, `${w.id} model does not match its target`).toBe(true);
      }
      expect(w.model.split(/\s+/).length, `${w.id} model shorter than minWords`).toBeGreaterThanOrEqual(w.minWords);
    }
  });

  it("the bonus chapter has six valid lessons outside the journey", () => {
    expect(BONUS_LESSONS).toHaveLength(6);
    expect(LESSONS).toHaveLength(74);
    for (const { lesson } of BONUS_LESSONS) {
      const r = lessonSchema.safeParse(lesson);
      if (!r.success) throw new Error(`${lesson.id}: ${JSON.stringify(r.error.issues.slice(0, 3), null, 2)}`);
      // enough words for the two matching games of a lesson run
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(10);
    }
  });

  it("each world has at least 6 lessons and a complete boss", () => {
    for (const w of WORLDS) {
      expect(w.chapters.flatMap((c) => c.lessons).length).toBeGreaterThanOrEqual(6);
      expect(w.boss.reading.questions.length).toBeGreaterThanOrEqual(4);
      expect(w.boss.listening.questions.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("journey coherence", () => {
  it("every world is one region of one country, reached by a real leg, with a guide, facts and an existing souvenir", () => {
    for (const w of WORLDS) {
      expect(w.country.length).toBeGreaterThan(0);
      expect(w.region.length).toBeGreaterThan(0);
      expect(w.arrival.text.length).toBeGreaterThan(20);
      expect(w.facts.length).toBeGreaterThanOrEqual(2);
      expect(ITEM_BY_ID[w.souvenir]).toBeDefined();
      for (const c of w.chapters) expect(c.place.length).toBeGreaterThan(0);
    }
    // countries are visited in one go (no back-and-forth)
    const order = WORLDS.map((w) => w.country).filter((c, i, a) => a.indexOf(c) === i);
    expect(COUNTRIES.map((c) => c.name)).toEqual(order);
  });

  it("every scenario takes place at a stop of the journey", () => {
    for (const sc of SCENARIOS) expect(WORLDS.some((w) => w.id === sc.world)).toBe(true);
  });
});
