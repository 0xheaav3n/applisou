import { describe, expect, it } from "vitest";
import { LESSONS } from "@/content";
import { initialState, migrate } from "@/lib/state/types";
import {
  addEntry,
  BOX_DAYS,
  createSheet,
  deleteSheet,
  dueEntries,
  ensureSheet,
  exercisePrompt,
  gradeEntry,
  lessonSheetId,
  MAX_MISTAKES,
  mistakeToSheet,
  openMistakes,
  recordMistake,
  resolveByExercise,
  toggleStar,
} from "@/lib/state/sheets";

const DAY = 86_400_000;
const lesson = LESSONS[0].lesson;
const ex = lesson.exercises.find((e) => e.type === "fill")!;

describe("revision sheets", () => {
  it("old saved states gain empty sheets and mistakes", () => {
    const old = { ...initialState() } as Record<string, unknown>;
    delete old.sheets;
    delete old.mistakes;
    const s = migrate(old);
    expect(s.sheets).toEqual({});
    expect(s.mistakes).toEqual([]);
  });

  it("a lesson sheet is created on first write, free sheets can be deleted but lesson sheets cannot", () => {
    const s = initialState();
    const id = lessonSheetId(lesson.id);
    expect(s.sheets[id]).toBeUndefined();
    toggleStar(s, id);
    expect(s.sheets[id].starred).toBe(true);
    expect(s.sheets[id].title).toBe(lesson.titleFr);
    deleteSheet(s, id);
    expect(s.sheets[id]).toBeDefined();
    const free = createSheet(s, "  Écurie ");
    expect(free.title).toBe("Écurie");
    deleteSheet(s, free.id);
    expect(s.sheets[free.id]).toBeUndefined();
    expect(ensureSheet(s, "lesson:nope")).toBeUndefined();
  });

  it("lines are drilled with growing intervals, and a miss brings them back soon", () => {
    const s = initialState();
    const now = 1_000_000;
    const sheet = createSheet(s, "Écurie", now);
    const e = addEntry(s, sheet.id, { en: "Could you hold him, please?", fr: "Tu peux le tenir ?" }, now)!;
    const noteOnly = addEntry(s, sheet.id, { en: "", note: "Groom = palefrenier" }, now)!;
    expect(noteOnly.train).toBe(false);
    expect(addEntry(s, sheet.id, { en: "  " }, now)).toBeUndefined();
    expect(dueEntries(s, now).map((x) => x.entry.id)).toEqual([e.id]);

    gradeEntry(s, sheet.id, e.id, true, now);
    expect(s.sheets[sheet.id].entries[0].box).toBe(1);
    expect(dueEntries(s, now + DAY - 1)).toHaveLength(0);
    expect(dueEntries(s, now + DAY)).toHaveLength(1);

    gradeEntry(s, sheet.id, e.id, true, now + DAY);
    expect(s.sheets[sheet.id].entries[0].due).toBe(now + DAY + BOX_DAYS[2] * DAY);

    gradeEntry(s, sheet.id, e.id, false, now + 5 * DAY);
    expect(s.sheets[sheet.id].entries[0].box).toBe(0);
    expect(dueEntries(s, now + 5 * DAY + 10 * 60_000)).toHaveLength(1);
    expect(dueEntries(s, now + 100 * DAY, "other-sheet")).toHaveLength(0);
  });

  it("wrong answers are kept once per exercise, closed by a later correct answer, and capped", () => {
    const s = initialState();
    recordMistake(s, ex, "is", "has", 1);
    recordMistake(s, ex, "have", "has", 2);
    expect(s.mistakes).toHaveLength(1);
    expect(s.mistakes[0]).toMatchObject({ count: 2, given: "have", expected: "has", tag: ex.tag, prompt: exercisePrompt(ex) });
    expect(openMistakes(s, ex.tag)).toHaveLength(1);
    resolveByExercise(s, ex.id);
    expect(openMistakes(s)).toHaveLength(0);

    for (let i = 0; i < MAX_MISTAKES + 5; i++) recordMistake(s, { ...ex, id: `x${i}` }, "a", "b", 10 + i);
    expect(s.mistakes.length).toBe(MAX_MISTAKES);
    // the resolved one went first, then the oldest open ones
    expect(s.mistakes.some((m) => m.resolved)).toBe(false);
  });

  it("a mistake can be copied, corrected, to its lesson sheet", () => {
    const s = initialState();
    recordMistake(s, ex, "is", "has", 1);
    const target = mistakeToSheet(s, s.mistakes[0].id, 5);
    const ref = LESSONS.find((l) => l.lesson.tag === ex.tag)!;
    expect(target).toBe(lessonSheetId(ref.lesson.id));
    const line = s.sheets[target!].entries[0];
    expect(line.en).toBe(ex.type === "fill" ? ex.sentence.replace(/_{2,}\s*(\([^)]*\))?/, "has") : "has");
    expect(line.en).not.toContain("___");
    expect(line.note).toContain("is");
    expect(line.train).toBe(true);
  });
});
