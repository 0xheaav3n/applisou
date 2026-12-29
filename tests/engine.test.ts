import { describe, expect, it } from "vitest";
import { checkAnswer, normalize, wordOverlap } from "@/lib/engine/answer";
import { masteryOf, newCard, review, dueCards } from "@/lib/engine/srs";
import { analyzeWriting } from "@/lib/engine/writing";
import { levelInfo, xpForLevel, dailyQuests, questProgress, sessionBlockMinutes } from "@/lib/engine/gamification";
import { backupDue } from "@/lib/backup";
import { buildBossRun, buildLessonRun, buildPracticeRun, buildReviewRun, isGraded, runScore } from "@/lib/engine/runs";
import { makeVocabExercise, findInExample } from "@/lib/engine/vocabExercises";
import { VOCAB } from "@/content/vocab";
import { BONUS_LESSONS, LESSONS, WORLDS } from "@/content";
import { initialState, migrate } from "@/lib/state/types";
import { completeBoss, completeLesson, recordAnswer, touchStreak, claimQuest, evaluateAchievements } from "@/lib/state/actions";
import { isLessonUnlocked, isWorldUnlocked, bossAccess, currentWorld, nextLesson, weakTags, fastTrack, provisionalLevel, recommendations } from "@/lib/engine/progression";

const DAY = 86_400_000;

describe("answer checking", () => {
  it("normalises contractions, case and punctuation", () => {
    expect(normalize("I'm NOT going!")).toBe(normalize("i am not going"));
    expect(normalize("She doesn’t like it.")).toBe("she does not like it");
  });
  it("accepts exact and contracted answers", () => {
    expect(checkAnswer("He doesn't like coffee", ["He does not like coffee."]).status).toBe("correct");
  });
  it("accepts small typos on long answers but reports them", () => {
    const r = checkAnswer("I never get up befor seven", ["I never get up before seven"]);
    expect(r.status).toBe("typo");
  });
  it("rejects grammatical differences disguised as typos", () => {
    expect(checkAnswer("He don't like coffee", ["He doesn't like coffee"]).status).toBe("wrong");
    expect(checkAnswer("a apple", ["an apple"]).status).toBe("wrong");
  });
  it("rejects wrong answers", () => {
    expect(checkAnswer("went", ["goes"]).status).toBe("wrong");
  });
  it("accepts British and American spellings", () => {
    expect(checkAnswer("my neighborhood is quiet", ["My neighbourhood is quiet"]).status).toBe("correct");
  });
  it("measures word overlap for speech transcripts", () => {
    const r = wordOverlap("I usually get up at seven", "I usually get up at seven o'clock.");
    expect(r.matched).toBe(6);
    expect(r.total).toBe(7);
  });
});

describe("spaced repetition", () => {
  const now = Date.UTC(2026, 0, 1);
  it("never marks a word mastered after one correct answer", () => {
    const c = review(newCard("x", now), "recall", true, now);
    expect(masteryOf(c)).not.toBe("mastered");
  });
  it("caps intervals until active recall is proven", () => {
    let c = newCard("x", now);
    let t = now;
    for (let i = 0; i < 8; i++) {
      c = review(c, "recognition", true, t);
      t = c.due;
    }
    expect(c.interval).toBeLessThanOrEqual(6);
    expect(masteryOf(c)).not.toBe("mastered");
  });
  it("reaches mastery after repeated successful recall over weeks", () => {
    let c = newCard("x", now);
    let t = now;
    for (let i = 0; i < 6; i++) {
      c = review(c, "recall", true, t);
      t = c.due;
    }
    expect(c.interval).toBeGreaterThanOrEqual(21);
    expect(masteryOf(c)).toBe("mastered");
  });
  it("lapses reset the card and lower ease", () => {
    let c = review(newCard("x", now), "recall", true, now);
    c = review(c, "recall", true, now + DAY);
    const failed = review(c, "recall", false, now + 4 * DAY);
    expect(failed.reps).toBe(0);
    expect(failed.lapses).toBe(1);
    expect(failed.ease).toBeLessThan(c.ease);
  });
  it("prioritises difficult cards", () => {
    const a = { ...newCard("a", now), due: now - 1000 };
    const b = { ...newCard("b", now), due: now - 5000 };
    const out = dueCards({ a, b }, now, { a: { difficult: true } });
    expect(out[0].id).toBe("a");
  });
});

describe("vocabulary exercises", () => {
  it("generates every kind for every word without crashing", () => {
    for (const v of VOCAB) {
      for (const k of ["recognition", "recall", "listening", "cloze"] as const) {
        const e = makeVocabExercise(v.id, k, 1);
        if (e.type === "mcq") {
          expect(new Set(e.options).size, v.id).toBe(e.options.length);
          expect(e.options.length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });
  it("finds most headwords inside their example sentence (cloze quality)", () => {
    const found = VOCAB.filter((v) => findInExample(v)).length;
    expect(found / VOCAB.length).toBeGreaterThan(0.75);
  });
});

describe("writing checker", () => {
  it("detects frequent French-speaker errors", () => {
    const r = analyzeWriting("i am agree with you. I have 30 years and I live here since 3 years. People is nice.", { minWords: 5 });
    const ids = r.issues.map((i) => i.id);
    expect(ids).toContain("agree");
    expect(ids).toContain("age");
    expect(ids).toContain("since-duration");
    expect(ids).toContain("people-is");
  });
  it("gives a high score to a clean text using the target structure", () => {
    const r = analyzeWriting("I usually wake up early. I always drink tea and I never eat much in the morning.", {
      minWords: 10,
      target: ["\\b(always|usually|never)\\b"],
    });
    expect(r.issues).toHaveLength(0);
    expect(r.targetUsed).toBe(true);
    expect(r.score).toBe(100);
  });
  it("does not flag model answers of the curriculum", () => {
    for (const { lesson } of LESSONS) {
      const r = analyzeWriting(lesson.writing.model, { minWords: lesson.writing.minWords, target: lesson.writing.target });
      const real = r.issues.filter((i) => !["actually", "eventually", "sensible"].includes(i.id));
      expect(real.map((i) => `${i.id}: ${i.excerpt}`), lesson.id).toEqual([]);
    }
  });
});

describe("progression", () => {
  it("levels grow with XP", () => {
    expect(levelInfo(0).level).toBe(1);
    expect(levelInfo(xpForLevel(5)).level).toBe(5);
  });
  it("locks world 2 until the world 1 boss is passed — XP alone never unlocks it", () => {
    const s = initialState();
    s.xp = 1_000_000;
    expect(isWorldUnlocked(s, "bretagne")).toBe(true);
    expect(isWorldUnlocked(s, "gilford")).toBe(false);
    s.bosses.bretagne = { passed: true, bestScore: 80, attempts: 1 };
    expect(isWorldUnlocked(s, "gilford")).toBe(true);
  });
  it("a save made before Brittany was added keeps its place in the journey", () => {
    const s = initialState();
    s.bosses.gilford = { passed: true, bestScore: 82, attempts: 1 };
    s.lessons["be-l1"] = { completed: true, bestScore: 90, stars: 3, attempts: 1 };
    expect(currentWorld(s).id).toBe("belfast");
    expect(nextLesson(s)?.world.id).toBe("belfast");
    expect(isWorldUnlocked(s, "bretagne")).toBe(true);
    expect(isWorldUnlocked(s, "belfast")).toBe(true);
  });

  it("unlocks lessons sequentially", () => {
    const s = initialState();
    expect(isLessonUnlocked(s, "br-l1")).toBe(true);
    expect(isLessonUnlocked(s, "br-l2")).toBe(false);
    s.lessons["br-l1"] = { completed: true, bestScore: 90, stars: 3, attempts: 1 };
    expect(isLessonUnlocked(s, "br-l2")).toBe(true);
    expect(nextLesson(s)?.lesson.id).toBe("br-l2");
  });
  it("boss access is early until all lessons are done", () => {
    const s = initialState();
    expect(bossAccess(s, "bretagne")).toBe("early");
    for (const l of LESSONS.filter((x) => x.world.id === "bretagne")) s.lessons[l.lesson.id] = { completed: true, bestScore: 80, stars: 2, attempts: 1 };
    expect(bossAccess(s, "bretagne")).toBe("ready");
  });
});

describe("runs and lesson completion", () => {
  it("builds a complete lesson run for every lesson", () => {
    for (const { lesson } of LESSONS) {
      const r = buildLessonRun(lesson.id, 42);
      expect(r.steps.filter(isGraded).length, lesson.id).toBeGreaterThanOrEqual(20);
      expect(new Set(r.steps.map((s) => s.id)).size).toBe(r.steps.length);
    }
  });

  it("completing a lesson with a good score awards XP, stars and adds words to SRS", () => {
    const s = initialState();
    const r = buildLessonRun("br-l1", 1);
    for (const st of r.steps.filter(isGraded)) r.results.push({ stepId: st.id, correct: true });
    const out = completeLesson(s, r);
    expect(out.passed).toBe(true);
    expect(out.stars).toBe(3);
    expect(s.lessons["br-l1"].completed).toBe(true);
    expect(s.xp).toBeGreaterThan(0);
    expect(Object.keys(s.srs).length).toBeGreaterThanOrEqual(10);
  });

  it("a failed lesson is recorded but not completed", () => {
    const s = initialState();
    const r = buildLessonRun("br-l1", 1);
    r.steps.filter(isGraded).forEach((st, i) => r.results.push({ stepId: st.id, correct: i % 2 === 0 }));
    const out = completeLesson(s, r);
    expect(out.passed).toBe(false);
    expect(s.lessons["br-l1"].completed).toBe(false);
  });

  it("retries do not inflate the score", () => {
    const r = buildLessonRun("br-l1", 1);
    const graded = r.steps.filter(isGraded);
    r.results.push({ stepId: graded[0].id, correct: false });
    r.results.push({ stepId: graded[0].id + "~retry", correct: true });
    expect(runScore(r).percent).toBe(0);
  });

  it("review runs only contain due cards", () => {
    const s = initialState();
    const now = Date.now();
    expect(buildReviewRun(s, now)).toBeNull();
    s.srs.happy = { ...newCard("happy", now), due: now - 1 };
    s.srs.sad = { ...newCard("sad", now), due: now + DAY };
    const r = buildReviewRun(s, now)!;
    expect(r.steps).toHaveLength(1);
  });
});

describe("boss exams", () => {
  it("covers every skill for every world", () => {
    for (const w of WORLDS) {
      const r = buildBossRun(w.id, 7);
      const sections = new Set(r.steps.map((s) => (s as { section?: string }).section).filter(Boolean));
      for (const k of ["vocabulary", "grammar", "reading", "listening", "writing", "speaking"]) expect(sections.has(k), `${w.id} ${k}`).toBe(true);
    }
  });

  it("passing the boss unlocks the next world; failing reports weaknesses", () => {
    const s = initialState();
    for (const l of LESSONS.filter((x) => x.world.id === "bretagne")) s.lessons[l.lesson.id] = { completed: true, bestScore: 80, stars: 2, attempts: 1 };

    const fail = buildBossRun("bretagne", 3);
    fail.steps.filter(isGraded).forEach((st, i) => {
      const e = st.kind === "exercise" ? st.exercise : undefined;
      fail.results.push({ stepId: st.id, correct: i % 3 === 0, wordId: e?.wordId, tag: e?.tag, score: st.kind === "write" ? 0.4 : undefined });
    });
    const r1 = completeBoss(s, fail, false);
    expect(r1.passed).toBe(false);
    expect(r1.missedWords.length).toBeGreaterThan(0);
    expect(isWorldUnlocked(s, "gilford")).toBe(false);

    const pass = buildBossRun("bretagne", 4);
    pass.steps.filter(isGraded).forEach((st) => pass.results.push({ stepId: st.id, correct: true, score: st.kind === "write" ? 0.9 : undefined }));
    const r2 = completeBoss(s, pass, false);
    expect(r2.passed).toBe(true);
    expect(r2.speakingAssessed).toBe(false);
    expect(isWorldUnlocked(s, "gilford")).toBe(true);
  });

  it("an early attempt requires 80%", () => {
    const s = initialState();
    const r = buildBossRun("bretagne", 5);
    const graded = r.steps.filter((st) => isGraded(st) && (st as { section?: string }).section !== "speaking");
    graded.forEach((st, i) => r.results.push({ stepId: st.id, correct: i < Math.floor(graded.length * 0.75), score: st.kind === "write" ? 0.75 : undefined }));
    const out = completeBoss(s, r, false);
    expect(out.early).toBe(true);
    expect(out.passed).toBe(false);
  });
});

describe("streaks, quests and achievements", () => {
  it("streak continues on consecutive days and a shield covers one missed day", () => {
    const s = initialState();
    const d = (n: number) => new Date(2026, 0, n, 12);
    for (let i = 1; i <= 7; i++) touchStreak(s, d(i));
    expect(s.streak.current).toBe(7);
    expect(s.streak.shields).toBe(1);
    touchStreak(s, d(9)); // missed day 8
    expect(s.streak.current).toBe(8);
    expect(s.streak.shields).toBe(0);
    touchStreak(s, d(12));
    expect(s.streak.current).toBe(1);
    expect(s.streak.best).toBe(8);
  });

  it("quests can only be claimed once their target is reached, and only once", () => {
    const s = initialState();
    const q = dailyQuests()[0];
    expect(claimQuest(s, q, "daily")).toBe(false);
    for (let i = 0; i < q.target; i++) recordAnswer(s, { correct: true, wordId: "happy", reviewKind: "recognition", isReview: true });
    expect(questProgress(q, s, "daily")).toBeGreaterThanOrEqual(q.target);
    expect(claimQuest(s, q, "daily")).toBe(true);
    expect(claimQuest(s, q, "daily")).toBe(false);
  });

  it("achievements unlock and grant items", () => {
    const s = initialState();
    s.lessons["br-l1"] = { completed: true, bestScore: 90, stars: 3, attempts: 1 };
    const out = evaluateAchievements(s);
    expect(out).toContain("first-lesson");
    expect(s.inventory.owned).toContain("held-lantern");
  });

  it("tracks weak grammar concepts for adaptive practice", () => {
    const s = initialState();
    for (let i = 0; i < 5; i++) recordAnswer(s, { correct: i === 0, tag: "past-simple", skill: "grammar" });
    expect(weakTags(s)[0]?.tag).toBe("past-simple");
  });
});

describe("state migration", () => {
  it("accepts an exported state and rejects garbage", () => {
    const s = initialState();
    s.xp = 123;
    const back = migrate(JSON.parse(JSON.stringify(s)));
    expect(back.xp).toBe(123);
    expect(() => migrate({ xp: "lots" })).toThrow();
  });
});

describe("route changes", () => {
  it("keeps a world open when it already has progress, even if an earlier stop was added later", () => {
    const s = initialState();
    expect(isWorldUnlocked(s, "w1")).toBe(false);
    s.lessons["w1-l1"] = { completed: true, bestScore: 90, stars: 3, attempts: 1 };
    expect(isWorldUnlocked(s, "w1")).toBe(true);
    expect(isWorldUnlocked(s, "wales")).toBe(false);
  });
});

describe("bonus chapter", () => {
  it("is open from the start, in any order, and never moves the journey", () => {
    const s = initialState();
    for (const { lesson } of BONUS_LESSONS) expect(isLessonUnlocked(s, lesson.id)).toBe(true);
    const before = { world: currentWorld(s).id, next: nextLesson(s)?.lesson.id };
    const last = BONUS_LESSONS[BONUS_LESSONS.length - 1].lesson.id;
    const run = buildLessonRun(last, 1);
    for (const st of run.steps.filter(isGraded)) run.results.push({ stepId: st.id, correct: true });
    completeLesson(s, run);
    expect(s.lessons[last]?.completed).toBe(true);
    expect(currentWorld(s).id).toBe(before.world);
    expect(nextLesson(s)?.lesson.id).toBe(before.next);
  });
});


describe("daily goal and backup reminder", () => {
  it("scales the daily quest and the session stops to the chosen goal", () => {
    expect(dailyQuests(new Date(), 15).find((q) => q.id === "d-time")?.target).toBe(15);
    expect(dailyQuests().find((q) => q.id === "d-time")?.target).toBe(30);
    const thirty = sessionBlockMinutes(30);
    expect(Object.values(thirty).reduce((a, b) => a + b, 0)).toBe(30);
    const fifteen = Object.values(sessionBlockMinutes(15)).reduce((a, b) => a + b, 0);
    expect(fifteen).toBeGreaterThanOrEqual(14);
    expect(fifteen).toBeLessThanOrEqual(17);
  });

  it("asks for a backup file once a month, only without a cloud copy", () => {
    const day = 86_400_000;
    const s = initialState();
    s.profile.onboarded = true;
    s.createdAt = 0;
    s.stats.days = { "2026-01-01": { seconds: 60 }, "2026-01-02": { seconds: 60 }, "2026-01-03": { seconds: 60 } } as unknown as typeof s.stats.days;
    expect(backupDue(s, false, 31 * day)).toBe(true);
    expect(backupDue(s, true, 31 * day)).toBe(false);
    s.settings.lastExportAt = 20 * day;
    expect(backupDue(s, false, 31 * day)).toBe(false);
    expect(backupDue(s, false, 51 * day)).toBe(true);
    s.settings.backupSnoozeUntil = 55 * day;
    expect(backupDue(s, false, 52 * day)).toBe(false);
  });
});

describe("B1 start: passage exams for the A2 stops", () => {
  it("offers the exam instead of the lessons only for untouched A2 stops", () => {
    const s = initialState();
    expect(fastTrack(s, WORLDS[0].id)).toBe(false);
    s.profile.startLevel = "B1";
    expect(fastTrack(s, WORLDS[0].id)).toBe(true);
    expect(provisionalLevel(s).label).toBe("B1 (déclaré)");
    expect(recommendations(s, 0).some((r) => r.id === "passage")).toBe(true);
    // a stop not yet open is not offered
    expect(fastTrack(s, WORLDS[1].id)).toBe(false);
    // passing the first stop opens the second one as a passage exam
    s.bosses[WORLDS[0].id] = { passed: true, bestScore: 85, attempts: 1 };
    expect(currentWorld(s).id).toBe(WORLDS[1].id);
    expect(fastTrack(s, WORLDS[1].id)).toBe(true);
    expect(provisionalLevel(s).label).toBe("B1 (déclaré)");
    // a failed attempt sends the stop back to its lessons
    s.bosses[WORLDS[1].id] = { passed: false, bestScore: 60, attempts: 1 };
    expect(fastTrack(s, WORLDS[1].id)).toBe(false);
    expect(nextLesson(s)?.world.id).toBe(WORLDS[1].id);
    // B1 stops and beyond always go through their lessons
    for (const w of WORLDS.slice(0, 5)) s.bosses[w.id] = { passed: true, bestScore: 85, attempts: 1 };
    expect(currentWorld(s).index).toBe(6);
    expect(fastTrack(s, currentWorld(s).id)).toBe(false);
  });

  it("lets practice draw from stops validated by exam", () => {
    const s = initialState();
    s.profile.startLevel = "B1";
    s.bosses[WORLDS[0].id] = { passed: true, bestScore: 85, attempts: 1 };
    expect(buildPracticeRun(s, { mode: "mixed" })?.steps.length ?? 0).toBeGreaterThan(0);
  });
});
