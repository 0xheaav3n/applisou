"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
import { WORLDS } from "@/content";
import { Companion } from "@/components/Companion";
import { QuestList } from "@/components/Quests";
import { Icon } from "@/components/ui/Icon";
import { Kicker, LinkButton, ListGroup, ListRow, ProgressBar, SectionTitle, cx } from "@/components/ui/primitives";
import { WorldScene } from "@/components/WorldScene";
import { companionStage, levelInfo, STAGE_NAMES } from "@/lib/engine/gamification";
import { currentWorld, nextLesson, recommendations, worldProgress } from "@/lib/engine/progression";
import { todayKey } from "@/lib/engine/random";
import { WeekStrip } from "@/components/WeekStrip";
import { dueCards } from "@/lib/engine/srs";
import { SESSION_BLOCKS, type SessionBlock } from "@/lib/state/actions";
import { useNow } from "@/lib/hooks";
import { useAppState } from "@/lib/state/store";

const STOP_LABEL: Record<SessionBlock, string> = { review: "Révision", lesson: "Leçon", practice: "Pratique", listening: "Écoute", recap: "Bilan" };

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Bonne nuit";
  if (h < 12) return "Bonjour";
  if (h < 18) return "Bon après-midi";
  return "Bonsoir";
}

export default function HomePage() {
  const s = useAppState();
  const now = useNow();
  if (!s) return null;
  const lvl = levelInfo(s.xp);
  const stage = companionStage(lvl.level);
  const today = s.stats.days[todayKey()];
  const minutes = Math.floor((today?.seconds ?? 0) / 60);
  const goal = s.profile.dailyGoalMin;
  const due = dueCards(s.srs, now, s.wordFlags, 500).length;
  const world = currentWorld(s);
  const wp = worldProgress(s, world.id);
  const next = nextLesson(s);
  const session = s.session?.date === todayKey() ? s.session : null;
  const blocksDone = session ? session.done.length + session.skipped.length : 0;
  const sessionDone = blocksDone >= SESSION_BLOCKS.length;
  const nextStop = SESSION_BLOCKS.find((b) => !session?.done.includes(b) && !session?.skipped.includes(b));
  const recs = recommendations(s, due).filter((r) => r.id !== "lesson" && r.id !== "review").slice(0, 2);
  const bubble = sessionDone
    ? "Séance faite ! Je suis fier de nous."
    : blocksDone
      ? "On reprend là où on s'était arrêtés ?"
      : due > 0
        ? `${due} mot${due > 1 ? "s" : ""} m'attend${due > 1 ? "ent" : ""} pour la révision.`
        : `On repart pour ${world.region.replace(/^(L'|La |Les |Le )/, "")} ?`;

  return (
    <div>
      {/* Hero: the poster of the stop you are at, assembling itself on arrival */}
      <section className="relative" aria-label={`Étape en cours : ${world.region}`}>
        <Link href={`/world?id=${world.id}`} className="block" aria-label={`Ouvrir l'étape ${world.region}`}>
          <div className="relative h-[330px] overflow-hidden">
            <WorldScene worldId={world.id} enter className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(24,22,30,0.28)] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[rgba(22,24,30,0.72)] via-[rgba(22,24,30,0.32)] to-transparent" />
            <motion.div
              className="absolute bottom-9 left-5 right-36 text-paper"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="text-[15px] text-paper/85">{greeting()},</p>
              <h1 className="truncate text-[40px] font-bold leading-[1.02] text-paper">{s.profile.name || "voyageuse"}</h1>
              <p className="mt-2 text-[14px] font-bold text-paper/90">
                Étape {world.index} sur {WORLDS.length}, {world.region}
              </p>
              <ProgressBar value={wp.done / wp.total} className="mt-2 h-2.5 max-w-[190px]" color="bg-sun" track="bg-paper/25" label={`Progression ${world.region}`} />
            </motion.div>
            <motion.div
              className="absolute bottom-6 right-1"
              initial={{ opacity: 0, y: 26, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.75 }}
            >
              <Companion size={138} stage={stage} mood={sessionDone ? "cheer" : "happy"} equipped={s.inventory.equipped} className="drop-shadow-[0_10px_12px_rgba(0,0,0,0.3)]" label={s.profile.companionName} />
            </motion.div>
            <motion.p
              className="absolute right-4 top-[84px] max-w-[190px] rounded-2xl border-2 border-line bg-paper px-3.5 py-2.5 text-[14px] font-bold leading-snug text-ink shadow-[0_3px_0_var(--color-line)]"
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 20, delay: 1.1 }}
              style={{ transformOrigin: "80% 100%" }}
            >
              {bubble}
              <span className="absolute -bottom-[8px] right-12 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-line bg-paper" aria-hidden />
            </motion.p>
          </div>
        </Link>
        <div className="pt-safe absolute inset-x-3 top-0 flex items-center justify-end gap-2 pt-3">
          <Link
            href="/profile"
            className="edge edge-sm tabular flex h-10 items-center gap-1.5 rounded-full bg-paper/95 px-3.5 text-[16px] font-extrabold text-orange-ink"
            aria-label={`Série : ${s.streak.current} jour${s.streak.current > 1 ? "s" : ""}`}
          >
            <Icon name="flame" size={20} className={cx(s.streak.current ? "flame text-orange" : "text-faint")} fill={s.streak.current ? "currentColor" : "none"} />
            <CountUp value={s.streak.current} />
          </Link>
          <Link href="/collection?tab=shop" className="edge edge-sm tabular flex h-10 items-center gap-1.5 rounded-full bg-paper/95 px-3.5 text-[16px] font-extrabold text-sun-ink" aria-label={`${s.coins} pièces, ouvrir la boutique du jour`}>
            <Icon name="coin" size={20} className="text-sun" />
            <CountUp value={s.coins} />
          </Link>
          <Link href="/collection" className="edge edge-sm tabular flex h-10 items-center gap-1.5 rounded-full bg-paper/95 px-3.5 text-[16px] font-extrabold text-forest" aria-label={`Niveau ${lvl.level}, ouvrir la collection`}>
            <Icon name="bolt" size={19} className="text-forest" fill="currentColor" />
            {lvl.level}
          </Link>
        </div>
      </section>

      <div className="relative -mt-5 px-5">
      {/* The day's ticket: the one bold element of the screen */}
      <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }} aria-labelledby="ticket-title" className="foil relative overflow-hidden rounded-[var(--radius-sheet)] bg-forest text-paper shadow-[0_6px_0_var(--color-forest-edge),0_18px_30px_-16px_rgba(29,84,52,0.6)]">
        <div className="flex">
          <div className="min-w-0 flex-1 p-5 pr-4">
            <Kicker tone="paper">Billet du jour</Kicker>
            <h2 id="ticket-title" className="mt-1 text-[26px] font-bold leading-tight text-paper">
              {sessionDone ? "Séance terminée, bravo" : blocksDone ? "On reprend la route" : "Ta séance de 30 minutes"}
            </h2>
            <ol className="mt-5 flex items-center" aria-label="Étapes de la séance">
              {SESSION_BLOCKS.map((b, i) => {
                const done = session?.done.includes(b);
                const skipped = session?.skipped.includes(b);
                const here = b === nextStop;
                return (
                  <li key={b} className={cx("flex items-center", i > 0 && "flex-1")}>
                    {i > 0 && <span className={cx("h-0.5 flex-1", done || skipped || here ? "bg-sun/70" : "bg-paper/20")} aria-hidden />}
                    <span
                      className={cx(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full",
                        done ? "bg-sun text-forest-dark" : skipped ? "bg-paper/30" : here ? "border-2 border-sun bg-forest" : "border-2 border-paper/25",
                      )}
                      title={STOP_LABEL[b]}
                    >
                      {done && <Icon name="check" size={12} strokeWidth={3} />}
                      <span className="sr-only">
                        {STOP_LABEL[b]} : {done ? "fait" : skipped ? "passé" : here ? "prochaine étape" : "à venir"}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-2.5 text-[13px] text-paper/75">
              {sessionDone ? "Révisions, leçons ou professeur : continue librement." : nextStop ? `Prochain arrêt : ${STOP_LABEL[nextStop].toLowerCase()}` : ""}
            </p>
          </div>
          {/* tear-off stub */}
          <div className="perforation w-3 shrink-0 opacity-90" aria-hidden />
          <div className="flex w-[92px] shrink-0 flex-col items-center justify-center bg-forest-dark/40 px-2 text-center">
            <CountUp value={minutes} className="tabular text-[38px] font-black leading-none" />
            <span className="mt-1 text-[12px] leading-tight text-paper/75">
              sur {goal}
              <br />
              minutes
            </span>
            <span className="mt-3 h-2 w-14 overflow-hidden rounded-full bg-paper/20">
              <span className="block h-full rounded-full bg-sun" style={{ width: `${Math.min(1, minutes / goal) * 100}%` }} />
            </span>
          </div>
        </div>
        <div className="px-5 pb-5">
          <LinkButton href="/session" variant="sun" full size="lg">
            {sessionDone ? "Voir le bilan" : blocksDone ? "Reprendre la séance" : "Commencer la séance"}
          </LinkButton>
        </div>
      </motion.section>

      {/* Two quick doors */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link href="/vocabulary/review" className="edge edge-teal group rounded-[var(--radius-card)] border-2 border-teal/30 bg-paper p-4">
          <span className="flex items-center justify-between">
            <CountUp value={due} className="tabular text-[34px] font-black leading-none text-teal-ink" />
            <span className="edge edge-sm edge-teal grid h-10 w-10 place-items-center rounded-xl bg-teal text-paper">
              <Icon name="repeat" size={21} strokeWidth={2.4} />
            </span>
          </span>
          <span className="mt-2 block text-[15px] font-extrabold">Mot{due > 1 ? "s" : ""} à revoir</span>
          <span className="mt-0.5 block text-[13px] text-muted">{due ? "Révision espacée" : "Tout est à jour"}</span>
        </Link>
        {next ? (
          <Link href={`/lesson?id=${next.lesson.id}`} className="edge edge-orange rounded-[var(--radius-card)] border-2 border-orange/30 bg-paper p-4">
            <span className="flex items-center justify-between">
              <span className="edge edge-sm edge-orange grid h-10 w-10 place-items-center rounded-xl bg-orange text-paper">
                <Icon name="play" size={18} fill="currentColor" />
              </span>
              <span className="text-[12.5px] font-extrabold text-orange-ink">{s.runs[`lesson:${next.lesson.id}`] ? "En cours" : "Suivante"}</span>
            </span>
            <span className="mt-2 line-clamp-1 block text-[15px] font-extrabold">{next.lesson.title}</span>
            <span className="mt-0.5 line-clamp-1 block text-[13px] text-muted">{next.lesson.titleFr}</span>
          </Link>
        ) : (
          <Link href={`/boss?world=${world.id}`} className="edge edge-orange rounded-[var(--radius-card)] border-2 border-orange/30 bg-paper p-4">
            <span className="edge edge-sm edge-orange grid h-10 w-10 place-items-center rounded-xl bg-orange text-paper">
              <Icon name="flag" size={19} strokeWidth={2.4} />
            </span>
            <span className="mt-2 block text-[15px] font-extrabold">Examen final</span>
            <span className="mt-0.5 line-clamp-1 block text-[13px] text-muted">{world.boss.name}</span>
          </Link>
        )}
      </div>

      <WeekStrip />

      {/* Companion */}
      <Link href="/collection" className="edge mt-4 flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-line bg-paper p-3 pr-4" aria-label={`${s.profile.companionName}, niveau ${lvl.level}. Ouvrir la collection`}>
        <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-2xl bg-cream-2/70">
          <Companion size={64} stage={stage} mood={sessionDone ? "happy" : "idle"} equipped={s.inventory.equipped} float={false} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[16px] font-extrabold">{s.profile.companionName}</span>
            <span className="shrink-0 text-[13.5px] font-extrabold text-sun-ink">Niveau {lvl.level}</span>
          </span>
          <ProgressBar value={lvl.progress} className="mt-2" color="bg-sun" label="Progression du niveau" />
          <span className="tabular mt-1.5 block text-[12px] text-muted">
            {STAGE_NAMES[stage]}, {lvl.current} / {lvl.needed} XP
          </span>
        </span>
      </Link>

      {recs.length > 0 && (
        <>
          <SectionTitle>Conseillé pour toi</SectionTitle>
          <ListGroup>
            {recs.map((r) => (
              <ListRow key={r.id} href={r.href} icon="bulb" tone="sun" title={r.title} detail={r.detail} />
            ))}
          </ListGroup>
        </>
      )}

      <SectionTitle>Quêtes du jour</SectionTitle>
      <QuestList scope="daily" />
      <SectionTitle>Quêtes de la semaine</SectionTitle>
      <QuestList scope="weekly" />
      </div>
    </div>
  );
}
