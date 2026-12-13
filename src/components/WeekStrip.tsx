"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { todayKey } from "@/lib/engine/random";
import { useAppState } from "@/lib/state/store";
import { Icon } from "./ui/Icon";
import { StreakFlame, flameTier } from "./StreakFlame";
import { cx } from "./ui/primitives";

const LETTERS = ["D", "L", "M", "M", "J", "V", "S"];

/** The last seven days: a flame where the daily goal was reached, a dot where some study happened. */
export function WeekStrip() {
  const s = useAppState();
  if (!s) return null;
  const goal = s.profile.dailyGoalMin * 60;
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const sec = s.stats.days[todayKey(d)]?.seconds ?? 0;
    return { key: todayKey(d), letter: LETTERS[d.getDay()], met: sec >= goal, some: sec > 0, today: i === 6 };
  });
  const n = s.streak.current;
  return (
    <Link href="/profile" className="edge mt-4 block rounded-[var(--radius-card)] border-2 border-line bg-paper p-4" aria-label={`Série de ${n} jour${n > 1 ? "s" : ""}. Ouvrir le profil`}>
      <div className="flex items-center gap-3">
        <span className={cx("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", flameTier(n) === 4 ? "bg-[#dfeafc]" : n ? "bg-orange-soft" : "bg-cream-2")}>
          <StreakFlame days={n} size={34} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[18px] font-black leading-tight text-ink">
            {n} jour{n > 1 ? "s" : ""} de série
          </span>
          <span className="block text-[13px] font-semibold text-muted">
            Record : {s.streak.best} · {s.streak.shields} bouclier{s.streak.shields > 1 ? "s" : ""}
          </span>
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-7 gap-1.5" aria-label="Les sept derniers jours">
        {days.map((d, i) => (
          <li key={d.key} className="flex flex-col items-center gap-1.5">
            <span className={cx("text-[12px] font-extrabold", d.today ? "text-orange-ink" : "text-faint")}>{d.letter}</span>
            <motion.span
              className={cx(
                "grid h-9 w-9 place-items-center rounded-full",
                d.met ? "bg-orange text-paper shadow-[0_3px_0_var(--color-orange-edge)]" : d.some ? "bg-sun-soft text-sun-ink" : "bg-cream-2 text-faint",
                d.today && !d.met && "ring-2 ring-orange/60 ring-offset-2 ring-offset-paper",
              )}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.05 * i }}
            >
              {d.met ? <Icon name="flame" size={18} fill="currentColor" /> : d.some ? <span className="h-2 w-2 rounded-full bg-sun" /> : null}
              <span className="sr-only">{d.met ? "objectif atteint" : d.some ? "un peu d'étude" : "pas d'étude"}</span>
            </motion.span>
          </li>
        ))}
      </ol>
    </Link>
  );
}
