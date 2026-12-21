"use client";

import Link from "next/link";
import { Companion } from "@/components/Companion";
import { QuestList } from "@/components/Quests";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, LinkButton, cx } from "@/components/ui/primitives";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { nextLesson, currentWorld, bossAccess } from "@/lib/engine/progression";
import { todayKey } from "@/lib/engine/random";
import { dueCards } from "@/lib/engine/srs";
import { addXp, markSessionBlock, SESSION_BLOCKS, type SessionBlock } from "@/lib/state/actions";
import { useNow } from "@/lib/hooks";
import { update, useAppState } from "@/lib/state/store";
import { sfx } from "@/lib/audio/sfx";

const META: Record<SessionBlock, { title: string; min: number; icon: string; detail: string }> = {
  review: { title: "Révision", min: 5, icon: "repeat", detail: "Les mots qui arrivent à échéance" },
  lesson: { title: "Leçon", min: 8, icon: "book", detail: "Avancer dans l'aventure" },
  practice: { title: "Pratique", min: 10, icon: "bolt", detail: "Exercices adaptés à tes difficultés" },
  listening: { title: "Écoute & oral", min: 5, icon: "ear", detail: "Dialogue, dictée, prononciation" },
  recap: { title: "Bilan & récompenses", min: 2, icon: "gift", detail: "Ce que tu as accompli aujourd'hui" },
};

export default function SessionPage() {
  const s = useAppState();
  const now = useNow();
  if (!s) return null;
  const k = todayKey();
  const ses = s.session?.date === k ? s.session : { date: k, done: [] as string[], skipped: [] as string[] };
  const status = (b: SessionBlock) => (ses.done.includes(b) ? "done" : ses.skipped.includes(b) ? "skipped" : "todo");
  const current = SESSION_BLOCKS.find((b) => status(b) === "todo");
  const due = dueCards(s.srs, now, s.wordFlags, 100).length;
  const next = nextLesson(s);
  const world = currentWorld(s);
  const anyLessonDone = Object.values(s.lessons).some((l) => l.completed);
  const today = s.stats.days[k];
  const minutes = Math.floor((today?.seconds ?? 0) / 60);

  const hrefFor = (b: SessionBlock): string | null => {
    switch (b) {
      case "review":
        return due > 0 ? "/vocabulary/review?from=session" : "/vocabulary/discover?from=session";
      case "lesson":
        if (next) return `/lesson?id=${next.lesson.id}&from=session`;
        return bossAccess(s, world.id) !== "passed" ? `/boss?world=${world.id}` : "/practice?mode=mixed&from=session";
      case "practice":
        return "/practice?mode=mixed&from=session";
      case "listening":
        return anyLessonDone ? "/practice?mode=listening&from=session" : null;
      case "recap":
        return null;
    }
  };

  const detailFor = (b: SessionBlock) => {
    if (b === "review") return due > 0 ? `${due} mot${due > 1 ? "s" : ""} à réviser` : "Aucun mot à réviser : découvre de nouveaux mots";
    if (b === "lesson") return next ? `${next.lesson.title}${s.runs[`lesson:${next.lesson.id}`] ? " (en cours)" : ""}` : "Toutes les leçons du monde sont faites : place à l'examen";
    if (b === "listening" && !anyLessonDone) return "Disponible après ta première leçon (tu peux passer)";
    return META[b].detail;
  };

  const finish = () => {
    update((st) => {
      markSessionBlock(st, "recap");
      addXp(st, 10);
      st.coins += 10;
    });
    sfx("complete");
  };

  const allDone = !current;
  const stage = companionStage(levelInfo(s.xp).level);

  return (
    <div className="relative z-10 mx-auto min-h-dvh max-w-[560px] md:max-w-[680px] px-5 pt-safe pb-safe">
      <header className="pt-1">
        <Link href="/" aria-label="Retour à l'accueil" className="-ml-2.5 mt-1 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 active:bg-ink/10">
          <Icon name="left" />
        </Link>
        <div className="mt-1 flex items-end justify-between gap-3">
          <h1 className="text-[32px] font-semibold leading-[1.1]">Séance du jour</h1>
          <span className="tabular mb-1 flex shrink-0 items-center gap-1.5 rounded-full border border-line/80 bg-paper px-3 py-1.5 text-[13px] font-semibold text-muted">
            <Icon name="clock" size={15} /> {minutes} / {s.profile.dailyGoalMin} min
          </span>
        </div>
        <p className="mt-2 text-[15px] text-muted">Cinq arrêts. Tu peux t&apos;arrêter à tout moment : chaque étape reprend là où tu l&apos;as laissée.</p>
      </header>

      <ol className="mt-6" aria-label="Étapes de la séance">
        {SESSION_BLOCKS.map((b, i) => {
          const st = status(b);
          const isCurrent = b === current;
          const href = hrefFor(b);
          const last = i === SESSION_BLOCKS.length - 1;
          return (
            <li key={b} className="relative flex gap-3.5 pb-3">
              <div className="relative flex w-10 shrink-0 flex-col items-center">
                <span
                  className={cx(
                    "relative z-10 mt-3 grid h-10 w-10 place-items-center rounded-full",
                    st === "done" ? "bg-good-soft text-good" : st === "skipped" ? "bg-cream-2 text-faint" : isCurrent ? "bg-forest text-paper shadow-[0_0_0_5px_rgba(47,93,70,0.12)]" : "border-2 border-line bg-cream text-muted",
                  )}
                  aria-hidden
                >
                  <Icon name={st === "done" ? "check" : st === "skipped" ? "right" : META[b].icon} size={19} />
                </span>
                {!last && <span className="route-line absolute bottom-[-4px] top-[56px] w-0.5" aria-hidden />}
              </div>
              <div className={cx("min-w-0 flex-1 rounded-[var(--radius-card)]", isCurrent ? "border border-forest/25 bg-paper p-4 shadow-[var(--shadow-soft)]" : "px-1 py-3.5")}>
                <p className="flex items-baseline justify-between gap-3">
                  <span className={cx("text-[16px] font-semibold leading-snug", st !== "todo" && "text-muted")}>{META[b].title}</span>
                  <span className="tabular shrink-0 text-[12px] font-semibold text-muted">{META[b].min} min</span>
                </p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{st === "skipped" ? "Passé pour aujourd'hui" : st === "done" ? "Fait" : detailFor(b)}</p>
                {isCurrent && b !== "recap" && (
                  <div className="mt-4 flex gap-2.5">
                    {href && (
                      <LinkButton href={href} full>
                        {b === "lesson" && !next ? "Voir l'examen" : "Commencer"}
                      </LinkButton>
                    )}
                    <Button variant="secondary" onClick={() => update((x) => markSessionBlock(x, b, "skipped"), { skipAchievements: true })}>
                      Passer
                    </Button>
                  </div>
                )}
                {st === "skipped" && b !== "recap" && href && (
                  <Link href={href} className="-mx-1 mt-1 inline-flex h-11 items-center px-1 text-[14px] font-semibold text-forest">
                    Le faire quand même
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {(current === "recap" || allDone) && (
        <section className="mt-6">
          <Card lifted className="rounded-[var(--radius-sheet)] p-5 text-center">
            <Companion size={110} stage={stage} mood="cheer" equipped={s.inventory.equipped} className="mx-auto" />
            <h2 className="mt-2 text-[26px] font-semibold">{allDone ? "Séance terminée !" : "Le bilan du jour"}</h2>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Mini label="minutes" value={minutes} />
              <Mini label="exercices" value={today?.exercises ?? 0} />
              <Mini label="réussite" value={today?.exercises ? `${Math.round((today.correct / today.exercises) * 100)} %` : "—"} />
              <Mini label="révisions" value={today?.reviews ?? 0} />
              <Mini label="nouveaux mots" value={today?.newWords ?? 0} />
              <Mini label="XP gagnée" value={today?.xp ?? 0} />
            </div>
            {!allDone && (
              <Button size="lg" full className="mt-5" variant="sun" icon="gift" onClick={finish}>
                Terminer la séance (+10 XP, +10 pièces)
              </Button>
            )}
            {allDone && <p className="mt-4 text-sm text-muted">À demain ! Ta série est à {s.streak.current} jour{s.streak.current > 1 ? "s" : ""}.</p>}
          </Card>
          <h3 className="mb-3 mt-8 text-[20px] font-semibold">Quêtes du jour</h3>
          <QuestList scope="daily" />
          {allDone && (
            <LinkButton href="/" variant="secondary" full className="mt-6 mb-8">
              Retour à l&apos;accueil
            </LinkButton>
          )}
        </section>
      )}
      <div className="h-10" />
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl bg-cream px-2 py-3">
      <p className="tabular font-display text-[20px] font-semibold leading-none">{value}</p>
      <p className="mt-1 text-[12px] text-muted">{label}</p>
    </div>
  );
}
