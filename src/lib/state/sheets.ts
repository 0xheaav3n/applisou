import { LESSON_BY_ID, LESSONS } from "@/content";
import type { Exercise } from "@/content/schema";
import type { AppState, Mistake, Sheet, SheetEntry } from "./types";

/**
 * Revision sheets ("fiches"): one per lesson (rule, examples, pitfall and vocabulary from the content,
 * plus what the learner adds), free sheets she creates, and "Mes erreurs" built from her wrong answers.
 * Her own lines can be drilled with a small Leitner scheduler (boxes 0–5).
 */

export const MISTAKES_ID = "mistakes";
export const MAX_MISTAKES = 200;
/** Days until the next review once a line moves up to box 1…5. */
export const BOX_DAYS = [0, 1, 3, 7, 16, 35];
const DAY = 86_400_000;

export const lessonSheetId = (lessonId: string) => `lesson:${lessonId}`;

let seq = 0;
function uid(prefix: string, now: number) {
  seq = (seq + 1) % 1_000_000;
  return `${prefix}-${now.toString(36)}-${seq.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function getSheet(s: AppState, id: string): Sheet | undefined {
  return s.sheets[id];
}

/** Returns the stored sheet, creating it for a lesson the first time the learner writes on it. */
export function ensureSheet(s: AppState, id: string, now = Date.now()): Sheet | undefined {
  if (s.sheets[id]) return s.sheets[id];
  if (!id.startsWith("lesson:")) return undefined;
  const ref = LESSON_BY_ID[id.slice(7)];
  if (!ref) return undefined;
  const sheet: Sheet = { id, title: ref.lesson.titleFr, lessonId: ref.lesson.id, starred: false, entries: [], createdAt: now, updatedAt: now };
  s.sheets[id] = sheet;
  return sheet;
}

export function createSheet(s: AppState, title: string, now = Date.now()): Sheet {
  const id = uid("sheet", now);
  const sheet: Sheet = { id, title: title.trim() || "Nouvelle fiche", starred: false, entries: [], createdAt: now, updatedAt: now };
  s.sheets[id] = sheet;
  return sheet;
}

export function renameSheet(s: AppState, id: string, title: string, now = Date.now()) {
  const sheet = s.sheets[id];
  if (!sheet || sheet.lessonId || !title.trim()) return;
  sheet.title = title.trim();
  sheet.updatedAt = now;
}

export function deleteSheet(s: AppState, id: string) {
  if (s.sheets[id] && !s.sheets[id].lessonId) delete s.sheets[id];
}

export function toggleStar(s: AppState, id: string, now = Date.now()) {
  const sheet = ensureSheet(s, id, now);
  if (!sheet) return;
  sheet.starred = !sheet.starred;
  sheet.updatedAt = now;
}

export type EntryInput = Pick<SheetEntry, "en"> & Partial<Pick<SheetEntry, "fr" | "note" | "kind" | "train">>;

export function addEntry(s: AppState, sheetId: string, input: EntryInput, now = Date.now()): SheetEntry | undefined {
  const sheet = ensureSheet(s, sheetId, now);
  const en = input.en.trim();
  if (!sheet || (!en && !input.note?.trim())) return undefined;
  const entry: SheetEntry = {
    id: uid("e", now),
    en,
    fr: input.fr?.trim() ?? "",
    note: input.note?.trim() ?? "",
    kind: input.kind ?? "example",
    createdAt: now,
    // a line can be drilled only if there is English to recall
    train: input.train ?? !!en,
    box: 0,
    due: now,
  };
  sheet.entries.push(entry);
  sheet.updatedAt = now;
  return entry;
}

export function updateEntry(s: AppState, sheetId: string, entryId: string, patch: Partial<Pick<SheetEntry, "en" | "fr" | "note" | "kind" | "train">>, now = Date.now()) {
  const sheet = s.sheets[sheetId];
  const e = sheet?.entries.find((x) => x.id === entryId);
  if (!sheet || !e) return;
  if (patch.en !== undefined) e.en = patch.en.trim();
  if (patch.fr !== undefined) e.fr = patch.fr.trim();
  if (patch.note !== undefined) e.note = patch.note.trim();
  if (patch.kind) e.kind = patch.kind;
  if (patch.train !== undefined) e.train = patch.train && !!e.en;
  sheet.updatedAt = now;
}

export function removeEntry(s: AppState, sheetId: string, entryId: string, now = Date.now()) {
  const sheet = s.sheets[sheetId];
  if (!sheet) return;
  sheet.entries = sheet.entries.filter((e) => e.id !== entryId);
  sheet.updatedAt = now;
}

/** Lines to drill now, oldest due first. Optionally limited to one sheet. */
export function dueEntries(s: AppState, now = Date.now(), sheetId?: string): { sheet: Sheet; entry: SheetEntry }[] {
  const out: { sheet: Sheet; entry: SheetEntry }[] = [];
  for (const sheet of Object.values(s.sheets)) {
    if (sheetId && sheet.id !== sheetId) continue;
    for (const entry of sheet.entries) if (entry.train && entry.en && entry.due <= now) out.push({ sheet, entry });
  }
  return out.sort((a, b) => a.entry.due - b.entry.due);
}

/** Leitner step: known → next box (1, 3, 7, 16, 35 days); not yet → box 0, back in ten minutes. */
export function gradeEntry(s: AppState, sheetId: string, entryId: string, known: boolean, now = Date.now()) {
  const e = s.sheets[sheetId]?.entries.find((x) => x.id === entryId);
  if (!e) return;
  if (known) {
    e.box = Math.min(e.box + 1, BOX_DAYS.length - 1);
    e.due = now + BOX_DAYS[e.box] * DAY;
  } else {
    e.box = 0;
    e.due = now + 10 * 60_000;
  }
}

/* ------------------------------------------------------------------ */
/* Mistakes                                                            */
/* ------------------------------------------------------------------ */

/** What the exercise asked, in a form that still makes sense on its own in a list. */
export function exercisePrompt(e: Exercise): string {
  switch (e.type) {
    case "mcq":
      return e.prompt;
    case "fill":
      return e.sentence;
    case "order":
      return `Remettre dans l'ordre : « ${e.translation} »`;
    case "translate":
      return `Traduire : ${e.source}`;
    case "correct":
      return `Corriger : ${e.incorrect}`;
    case "dictation":
      return "Dictée";
    default:
      return "";
  }
}

/** The full correct sentence behind an answer ("has" in "She ___ a horse." gives "She has a horse."). */
export function correctSentence(e: Exercise, expected: string | undefined): string {
  const ans = (expected ?? "").trim();
  if (!ans) return "";
  const blank = /_{2,}\s*(\([^)]*\))?/;
  if (e.type === "fill" && blank.test(e.sentence)) return e.sentence.replace(blank, ans);
  if (e.type === "mcq" && blank.test(e.prompt)) return e.prompt.replace(blank, ans);
  return ans;
}

function frenchOf(e: Exercise): string {
  switch (e.type) {
    case "fill":
    case "order":
    case "dictation":
      return e.translation ?? "";
    case "translate":
      return e.direction === "fr-en" ? e.source : "";
    default:
      return "";
  }
}

export function recordMistake(s: AppState, e: Exercise, given: string | undefined, expected: string | undefined, now = Date.now()) {
  const prompt = exercisePrompt(e);
  if (!prompt) return;
  const open = s.mistakes.find((m) => m.exerciseId === e.id && !m.resolved);
  if (open) {
    open.count += 1;
    open.at = now;
    open.given = given ?? open.given;
    return;
  }
  const m: Mistake = {
    id: uid("m", now),
    exerciseId: e.id,
    at: now,
    tag: e.tag,
    prompt,
    given: given ?? "",
    expected: expected ?? "",
    explanation: e.explanation || undefined,
    sentence: correctSentence(e, expected),
    fr: frenchOf(e),
    count: 1,
    resolved: false,
  };
  s.mistakes.push(m);
  if (s.mistakes.length > MAX_MISTAKES) {
    // drop resolved ones first, then the oldest
    const resolved = s.mistakes.findIndex((x) => x.resolved);
    s.mistakes.splice(resolved >= 0 ? resolved : 0, 1);
  }
}

/** A correct answer to an exercise she had missed closes that mistake. */
export function resolveByExercise(s: AppState, exerciseId: string) {
  for (const m of s.mistakes) if (m.exerciseId === exerciseId) m.resolved = true;
}

export function setMistakeResolved(s: AppState, id: string, resolved: boolean) {
  const m = s.mistakes.find((x) => x.id === id);
  if (m) m.resolved = resolved;
}

export function openMistakes(s: AppState, tag?: string): Mistake[] {
  return s.mistakes.filter((m) => !m.resolved && (!tag || m.tag === tag)).sort((a, b) => b.at - a.at);
}

/** Copies a mistake to the lesson sheet of its grammar point (or to a free sheet), as a line to drill. */
export function mistakeToSheet(s: AppState, mistakeId: string, now = Date.now()): string | undefined {
  const m = s.mistakes.find((x) => x.id === mistakeId);
  if (!m || !m.expected) return undefined;
  const lesson = m.tag ? LESSONS.find((l) => l.lesson.tag === m.tag) : undefined;
  let sheetId = lesson ? lessonSheetId(lesson.lesson.id) : undefined;
  if (!sheetId) {
    const free = Object.values(s.sheets).find((x) => !x.lessonId && x.title === "Mes corrections") ?? createSheet(s, "Mes corrections", now);
    sheetId = free.id;
  }
  addEntry(s, sheetId, { en: m.sentence || m.expected, fr: m.fr, note: m.fr ? (m.given ? `Mon erreur : « ${m.given} »` : "") : m.given ? `${m.prompt} (mon erreur : « ${m.given} »)` : m.prompt, kind: "example" }, now);
  return sheetId;
}

/** Lessons the learner has reached (started or completed), in route order. */
export function reachedLessons(s: AppState) {
  return LESSONS.filter((l) => s.lessons[l.lesson.id] || s.sheets[lessonSheetId(l.lesson.id)] || s.runs[`lesson:${l.lesson.id}`]);
}
