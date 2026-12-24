"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { WORLDS } from "@/content";
import { getWord } from "@/content/vocab";
import { Companion } from "@/components/Companion";
import { Postcard } from "@/components/Postcard";
import { StreakFlame } from "@/components/StreakFlame";
import { WorldScene } from "@/components/WorldScene";
import { SpeakInline } from "@/components/run/audio";
import { CountUp } from "@/components/ui/CountUp";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cx } from "@/components/ui/primitives";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { currentWorld } from "@/lib/engine/progression";
import { todayKey } from "@/lib/engine/random";
import type { AppState } from "@/lib/state/types";

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const LETTERS = ["D", "L", "M", "M", "J", "V", "S"];

/**
 * The page of the travel journal for today: the stop she is at, the real figures of the day,
 * the words met for the first time today, the streak, and the postcard if an exam was passed today.
 */
export function SessionJournal({ s, finished, children }: { s: AppState; finished: boolean; children?: ReactNode }) {
  const now = new Date();
  const key = todayKey(now);
  const today = s.stats.days[key];
  const world = currentWorld(s);
  const stage = companionStage(levelInfo(s.xp).level);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const words = Object.values(s.srs)
    .filter((c) => c.introducedAt >= start)
    .sort((a, b) => a.introducedAt - b.introducedAt)
    .map((c) => getWord(c.id))
    .filter((w): w is NonNullable<typeof w> => !!w);
  const postcard = WORLDS.find((w) => {
    const last = s.bosses[w.id]?.last;
    return last?.passed && last.date >= start;
  });
  const minutes = Math.floor((today?.seconds ?? 0) / 60);
  const rate = today?.exercises ? Math.round((today.correct / today.exercises) * 100) : null;
  const goal = s.profile.dailyGoalMin * 60;
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (6 - i));
    const sec = s.stats.days[todayKey(d)]?.seconds ?? 0;
    return { letter: LETTERS[d.getDay()], met: sec >= goal, some: sec > 0, today: i === 6 };
  });
  const n = s.streak.current;

  return (
    <article className="edge overflow-hidden rounded-[var(--radius-sheet)] border-2 border-line bg-paper text-left" aria-label="Carnet du jour">
      {/* the stop of the day, with the date stamped on it */}
      <div className="relative h-44 overflow-hidden">
        <WorldScene worldId={world.id} depth className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[rgba(22,24,30,0.86)] via-[rgba(22,24,30,0.5)] to-transparent" />
        <motion.span
          className="absolute right-4 top-4 grid h-[62px] w-[62px] -rotate-[10deg] place-items-center rounded-full border-[2.5px] border-dashed border-paper/90 bg-[rgba(22,24,30,0.35)] text-center leading-none text-paper"
          initial={{ scale: 1.6, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: -10 }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.3 }}
          aria-hidden
        >
          <span>
            <span className="block text-[22px] font-black">{now.getDate()}</span>
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em]">{MONTHS[now.getMonth()]}</span>
          </span>
        </motion.span>
        <div className="absolute bottom-3 left-4 right-28 text-paper">
          <p className="text-[12.5px] font-bold text-paper/90">
            Carnet du jour · {world.region}
          </p>
          <h2 className="text-[28px] font-bold leading-[1.05] text-paper">{finished ? "Séance terminée !" : "Le bilan du jour"}</h2>
        </div>
        <Companion size={92} stage={stage} mood="cheer" equipped={s.inventory.equipped} className="absolute -bottom-1 right-2 drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]" />
      </div>

      <div className="p-4">
        <div className="grid grid-cols-3 gap-2">
          <Fig i={0} icon="clock" label="minutes" value={minutes} />
          <Fig i={1} icon="target" label="exercices" value={today?.exercises ?? 0} />
          <Fig i={2} icon="check" label="réussite" value={rate} suffix=" %" />
          <Fig i={3} icon="repeat" label="révisions" value={today?.reviews ?? 0} />
          <Fig i={4} icon="sparkle" label="nouveaux mots" value={today?.newWords ?? 0} />
          <Fig i={5} icon="bolt" label="XP gagnée" value={today?.xp ?? 0} />
        </div>

        {words.length > 0 && (
          <section className="mt-5">
            <h3 className="text-[16px] font-bold">Les mots découverts aujourd&apos;hui</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {words.slice(0, 12).map((w, i) => (
                <motion.li
                  key={w.id}
                  className="flex items-center gap-1 rounded-full border border-line bg-cream py-1 pl-3 pr-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.05 }}
                >
                  <span className="text-[14px] font-bold text-ink" lang="en">
                    {w.en}
                  </span>
                  <span className="text-[12.5px] text-muted">· {w.fr}</span>
                  <SpeakInline text={w.en} className="h-9 w-9" />
                </motion.li>
              ))}
            </ul>
            {words.length > 12 && <p className="mt-2 text-[13px] text-muted">… et {words.length - 12} autres, déjà dans tes révisions.</p>}
          </section>
        )}

        <section className="mt-5 flex items-center gap-3 rounded-2xl bg-cream p-3">
          <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-xl", n ? "bg-orange-soft" : "bg-cream-2")}>
            <StreakFlame days={n} size={30} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-extrabold leading-tight">
              {n} jour{n > 1 ? "s" : ""} de série
            </span>
            <ol className="mt-1.5 flex gap-1" aria-label="Les sept derniers jours">
              {week.map((d, i) => (
                <li key={i} className="flex flex-col items-center gap-0.5">
                  <span className={cx("h-2.5 w-6 rounded-full", d.met ? "bg-good" : d.some ? "bg-good/40" : "bg-line", d.today && "ring-2 ring-forest/40 ring-offset-1 ring-offset-cream")} />
                  <span className="text-[10px] font-bold text-muted">{d.letter}</span>
                </li>
              ))}
            </ol>
          </span>
        </section>

        {postcard && (
          <section className="mt-5 text-center">
            <h3 className="text-[16px] font-bold">Carte postale gagnée aujourd&apos;hui</h3>
            <div className="mx-auto mt-3 max-w-[300px]">
              <Postcard world={postcard} tilt={-3} />
            </div>
          </section>
        )}

        {children}
      </div>
    </article>
  );
}

function Fig({ i, icon, label, value, suffix = "" }: { i: number; icon: IconName; label: string; value: number | null; suffix?: string }) {
  return (
    <motion.div
      className="rounded-xl bg-cream px-2 py-2.5 text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 + i * 0.07, type: "spring", stiffness: 320, damping: 24 }}
    >
      <Icon name={icon} size={16} className="mx-auto text-forest" />
      <p className="tabular mt-1 font-display text-[20px] font-semibold leading-none">
        {value === null ? "—" : <CountUp value={value} />}
        {value === null ? "" : suffix}
      </p>
      <p className="mt-1 text-[12px] text-muted">{label}</p>
    </motion.div>
  );
}
