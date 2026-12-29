"use client";

import { BackupNudge } from "@/components/BackupNudge";
import { EventBanner } from "@/components/EventBanner";
import { motion } from "framer-motion";
import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
import { shortPlace, WORLDS } from "@/content";
import { Companion } from "@/components/Companion";
import { PetCompanion } from "@/components/PetCompanion";
import { StreakFlame } from "@/components/StreakFlame";
import { QuestList } from "@/components/Quests";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Kicker, LinkButton, ListGroup, ListRow, ProgressBar, SectionTitle, cx } from "@/components/ui/primitives";
import { companionStage, levelInfo, STAGE_NAMES } from "@/lib/engine/gamification";
import { currentWorld, fastTrack, nextLesson, recommendations, worldProgress, worldRequirement } from "@/lib/engine/progression";
import { HomeHero, HeroTitle, HudPill, LessonTrail, MinuteRing, NextStop, Reveal, TicketTexture, Wordmark } from "@/components/home/HomeParts";
import { todayKey } from "@/lib/engine/random";
import { WeekStrip } from "@/components/WeekStrip";
import { dueCards } from "@/lib/engine/srs";
import { SESSION_BLOCKS, type SessionBlock } from "@/lib/state/actions";
import { useNow } from "@/lib/hooks";
import { useAppState } from "@/lib/state/store";
import { useAmbience, type DayPhase } from "@/lib/ambience";
import { StageLink } from "@/components/StageDive";

const STOP_LABEL: Record<SessionBlock, string> = { review: "Révision", lesson: "Leçon", practice: "Pratique", listening: "Écoute", recap: "Bilan" };
const STOP_ICON: Record<SessionBlock, IconName> = { review: "repeat", lesson: "book", practice: "target", listening: "ear", recap: "flag" };

/** The greeting follows the same hour as the light of the picture. */
function greeting(phase: DayPhase) {
  if (phase === "night") return "Bonne nuit";
  if (phase === "dusk") return "Bonsoir";
  return new Date().getHours() < 12 ? "Bonjour" : "Bon après-midi";
}

export default function HomePage() {
  const s = useAppState();
  const now = useNow();
  const ambience = useAmbience();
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
        : world.index === 1 && !wp.done
          ? "Prête pour le grand départ ? Je t'attends dans mon box."
          : `On repart pour ${shortPlace(world.region)} ?`;

  const nextWorld = WORLDS[world.index] ?? null;
  const nextReq = nextWorld ? worldRequirement(s, nextWorld.id) : null;
  const name = s.profile.name || "voyageuse";

  return (
    <div>
      {/* Hero: a paper diorama of the stop you are at, assembling itself on arrival */}
      <HomeHero worldId={world.id}>
        <StageLink worldId={world.id} className="absolute inset-0" aria-label={`Ouvrir l'étape ${world.region}`} />
        <HeroTitle greeting={greeting(ambience.phase)} name={name} />
        <motion.div
          className="pointer-events-none absolute bottom-[58px] left-5 flex items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.05, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span
            className="animate-stamp grid h-[54px] w-[54px] shrink-0 -rotate-[9deg] place-items-center rounded-full border-[2.5px] border-dashed bg-paper/10 text-center leading-none text-paper backdrop-blur-[2px] [animation-delay:1.05s]"
            style={{ borderColor: "rgba(255,248,236,0.85)" }}
            aria-hidden
          >
            <span>
              <span className="block text-[8px] font-extrabold uppercase tracking-[0.14em] opacity-80">Étape</span>
              <span className="block text-[19px] font-black">
                {world.index}
                <span className="text-[11px] opacity-70">/{WORLDS.length}</span>
              </span>
            </span>
          </span>
          <span className="min-w-0 text-paper">
            <span className="block truncate text-[15px] font-extrabold leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">{world.region}</span>
            <LessonTrail done={wp.done} total={wp.total} label={`Progression ${world.region}`} />
          </span>
        </motion.div>
        <PetCompanion stage={stage} equipped={s.inventory.equipped} name={s.profile.companionName} learner={s.profile.name} bubble={bubble} celebrate={sessionDone} asleep={ambience.phase === "night"} />
        <div className="pt-safe absolute inset-x-3 top-0 flex items-center justify-end gap-2 pt-3">
          <span className="mr-auto pl-1">
            <Wordmark />
          </span>
          <HudPill i={0} href="/profile" className="text-orange-ink" label={`Série : ${s.streak.current} jour${s.streak.current > 1 ? "s" : ""}`}>
            <StreakFlame days={s.streak.current} size={22} />
            <CountUp value={s.streak.current} />
          </HudPill>
          <HudPill i={1} href="/collection?tab=shop" coin className="text-sun-ink" label={`${s.coins} pièces, ouvrir la boutique du jour`}>
            <Icon name="coin" size={20} className="text-sun" />
            <CountUp value={s.coins} />
          </HudPill>
          <HudPill i={2} href="/collection" className="text-forest" label={`Niveau ${lvl.level}, ouvrir la collection`}>
            <Icon name="bolt" size={19} className="text-forest" fill="currentColor" />
            {lvl.level}
          </HudPill>
        </div>
      </HomeHero>

      {/* the page itself slides over the diorama like a sheet of the travel notebook */}
      <div className="relative z-10 -mt-7 rounded-t-[30px] bg-cream px-5 pb-2 pt-5 shadow-[0_-10px_24px_-14px_rgba(40,30,15,0.35)]">
        <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-line" />
      {/* The day's ticket: the one bold element of the screen */}
      <motion.section initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 210, damping: 24, delay: 0.45 }} aria-labelledby="ticket-title" className="foil relative overflow-hidden rounded-[var(--radius-sheet)] bg-forest text-paper shadow-[0_6px_0_var(--color-forest-edge),0_18px_30px_-16px_rgba(29,84,52,0.6)]">
        <TicketTexture />
        <div className="relative flex">
          <div className="min-w-0 flex-1 p-5 pr-4">
            <Kicker tone="paper">Billet du jour</Kicker>
            <h2 id="ticket-title" className="mt-1 text-[26px] font-bold leading-tight text-paper">
              {sessionDone ? "Séance terminée, bravo" : blocksDone ? "On reprend la route" : `Ta séance de ${goal} minutes`}
            </h2>
            <ol className="mt-5 flex items-center" aria-label="Étapes de la séance">
              {SESSION_BLOCKS.map((b, i) => {
                const done = session?.done.includes(b);
                const skipped = session?.skipped.includes(b);
                const here = b === nextStop;
                return (
                  <li key={b} className={cx("flex items-center", i > 0 && "flex-1")}>
                    {i > 0 && (
                      <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-paper/20" aria-hidden>
                        {(done || skipped || here) && (
                          <motion.span
                            className="absolute inset-0 origin-left rounded-full bg-sun/80"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.45, delay: 0.75 + i * 0.12, ease: [0.3, 0.7, 0.2, 1] }}
                          />
                        )}
                      </span>
                    )}
                    <motion.span
                      className={cx(
                        "relative grid h-8 w-8 shrink-0 place-items-center rounded-full",
                        done ? "bg-sun text-forest-dark" : skipped ? "bg-paper/25 text-paper/70" : here ? "border-2 border-sun bg-forest text-sun" : "border-2 border-paper/25 text-paper/45",
                      )}
                      title={STOP_LABEL[b]}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.7 + i * 0.12 }}
                    >
                      {here && <span className="ping-soft absolute inset-0 rounded-full border-2 border-sun" aria-hidden />}
                      {done ? <Icon name="check" size={15} strokeWidth={3} /> : <Icon name={STOP_ICON[b]} size={15} strokeWidth={2.4} />}
                      <span className="sr-only">
                        {STOP_LABEL[b]} : {done ? "fait" : skipped ? "passé" : here ? "prochaine étape" : "à venir"}
                      </span>
                    </motion.span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-2.5 text-[13px] text-paper/75">
              {sessionDone ? "Révisions, leçons ou professeur : continue librement." : nextStop ? `Prochain arrêt : ${STOP_LABEL[nextStop].toLowerCase()}` : ""}
            </p>
          </div>
          {/* tear-off stub with the day's minutes */}
          <div className="perforation w-3 shrink-0 opacity-90" aria-hidden />
          <div className="flex w-[96px] shrink-0 flex-col items-center justify-center bg-forest-dark/40 px-2 text-center">
            <MinuteRing minutes={minutes} goal={goal} />
            <span className="mt-1.5 text-[11.5px] leading-tight text-paper/75">sur {goal} min</span>
          </div>
        </div>
        <div className="relative px-5 pb-5">
          <LinkButton href="/session" variant="sun" full size="lg" className={sessionDone ? undefined : "ring-spin"}>
            {sessionDone ? "Voir le bilan" : blocksDone ? "Reprendre la séance" : "Commencer la séance"}
          </LinkButton>
        </div>
      </motion.section>

      <BackupNudge s={s} now={now} />
      <EventBanner s={s} />

      {/* Two quick doors */}
      <Reveal className="mt-4 grid grid-cols-2 gap-3" delay={0.6}>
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
        {next && !fastTrack(s, world.id) ? (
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
            <span className="mt-2 block text-[15px] font-extrabold">{fastTrack(s, world.id) ? "Examen de passage" : "Examen final"}</span>
            <span className="mt-0.5 line-clamp-1 block text-[13px] text-muted">{world.boss.name}</span>
          </Link>
        )}
      </Reveal>

      <Reveal>
        <WeekStrip />
      </Reveal>

      {nextWorld && (
        <Reveal>
          <NextStop world={nextWorld} requirement={nextReq} />
        </Reveal>
      )}

      {/* Companion */}
      <Reveal>
      <Link href="/stable" className="edge mt-4 flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-line bg-paper p-3 pr-4" aria-label={`${s.profile.companionName}, niveau ${lvl.level}. Ouvrir son box`}>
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
      </Reveal>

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
