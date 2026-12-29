"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import { LESSON_BY_ID, TRANSPORT_LABELS, WORLD_BY_ID, WORLDS, worldLessons } from "@/content";
import type { Chapter } from "@/content/schema";
import { Companion } from "@/components/Companion";
import { Stars } from "@/components/run/ResultScreen";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Sheet } from "@/components/ui/Sheet";
import {
  Card,
  EmptyState,
  IconBadge,
  Kicker,
  LinkButton,
  ProgressBar,
  Stamp,
  cx,
} from "@/components/ui/primitives";
import {
  ITEM_BY_ID,
  companionStage,
  itemAvailability,
  levelInfo,
} from "@/lib/engine/gamification";
import { WorldScene } from "@/components/WorldScene";
import { Meadow, ScenicPath } from "@/components/PathScenery";
import { SkyTint } from "@/components/Ambience";
import { StopAnimal } from "@/components/StopAnimal";
import { BRIDGE_FOR } from "@/content/bridge";

/** Where the stop's animal sits when the default corner would crowd the moon (London: under Tower Bridge's moon). */
const ANIMAL_SPOT: Record<string, string> = { w3: "right-[46%] top-[132px]" };
import { TrotIn } from "@/components/TrotIn";
import { ArrivalPostcard } from "@/components/ArrivalPostcard";
import { useAmbience } from "@/lib/ambience";
import { useDive } from "@/lib/dive";
import {
  BOSS_EARLY_PASS,
  BOSS_PASS,
  bossAccess,
  fastTrack,
  isLessonUnlocked,
  isWorldUnlocked,
  worldProgress,
  worldRequirement,
} from "@/lib/engine/progression";
import { flyCoins } from "@/lib/fx";
import { haptic } from "@/lib/haptics";
import { CHEST_COINS, chestState, openChest } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";

export default function WorldPage() {
  return (
    <Suspense>
      <World />
    </Suspense>
  );
}

/** Each chapter gets its own colour, used by its banner and its path nodes. */
const TONES = [
  {
    bg: "bg-forest",
    edge: "edge-forest",
    soft: "bg-forest/12",
    ring: "ring-forest/25",
    text: "text-forest",
  },
  {
    bg: "bg-teal",
    edge: "edge-teal",
    soft: "bg-teal-soft",
    ring: "ring-teal/25",
    text: "text-teal-ink",
  },
  {
    bg: "bg-orange",
    edge: "edge-orange",
    soft: "bg-orange-soft",
    ring: "ring-orange/25",
    text: "text-orange-ink",
  },
  {
    bg: "bg-violet",
    edge: "edge-violet",
    soft: "bg-violet-soft",
    ring: "ring-violet/25",
    text: "text-violet",
  },
] as const;
type Tone = (typeof TONES)[number];

/** Horizontal offsets of the winding path, in px from the centre line. */
const WIND = [0, 46, 72, 46, 0, -46, -72, -46];

/** The hero illustration drifts slower than the page and gently zooms: a sense of depth. */
function Hero({
  worldId,
  locked,
  children,
}: {
  worldId: string;
  locked: boolean;
  children: React.ReactNode;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 320], [0, 110]);
  const scale = useTransform(scrollY, [-120, 0, 320], [1.18, 1, 1.08]);
  const fade = useTransform(scrollY, [0, 220], [1, 0]);
  const ambience = useAmbience();
  const dive = useDive();
  // arriving by the dive, the landscape is already in place: no cut-out entrance
  const [enter] = useState(() => dive?.worldId !== worldId);
  return (
    <div className="relative h-[340px] overflow-hidden">
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 origin-bottom"
      >
        <WorldScene
          worldId={worldId}
          locked={locked}
          enter={enter}
          depth
          parallax
          className="h-full w-full"
        />
        {!locked && <SkyTint ambience={ambience} worldId={worldId} />}
      </motion.div>
      {/* an eased shade across the whole width: no visible edge, and the title stays readable on light pictures */}
      <div className="hero-shade absolute inset-x-0 bottom-0 h-56" />
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-5 bottom-12 text-paper"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
      {!locked && <StopAnimal worldId={worldId} className={cx("absolute z-10", ANIMAL_SPOT[worldId] ?? "right-4 top-[118px]")} />}
    </div>
  );
}

function World() {
  const id = useSearchParams().get("id") ?? WORLDS[0].id;
  const s = useAppState();
  const [open, setOpen] = useState<string | null>(null);
  const [carnet, setCarnet] = useState(false);
  const [story, setStory] = useState<Chapter | null>(null);
  const w = WORLD_BY_ID[id];
  if (!s) return null;
  if (!w)
    return (
      <EmptyState
        icon="map"
        title="Monde introuvable"
        action={<LinkButton href="/adventure">Retour à la carte</LinkButton>}
      >
        Ce lien ne correspond à aucun monde.
      </EmptyState>
    );
  const unlocked = isWorldUnlocked(s, w.id);
  const p = worldProgress(s, w.id);
  const access = bossAccess(s, w.id);
  const lessons = worldLessons(w.id);
  const boss = s.bosses[w.id];
  const souvenir = ITEM_BY_ID[w.souvenir];
  const stage = companionStage(levelInfo(s.xp).level);
  const souvenirOwned = souvenir ? itemAvailability(souvenir, s).owned : false;
  // the next lesson to do: where Come Back waits on the path
  const currentId = w.chapters
    .flatMap((c) => c.lessons)
    .find((L) => isLessonUnlocked(s, L.id) && !s.lessons[L.id]?.completed)?.id;
  let step = 0; // running index along the whole path, so the winding continues across chapters

  return (
    <div className="overflow-x-clip">
      <div className="relative">
        <Hero worldId={w.id} locked={!unlocked}>
          <p className="text-[14px] font-bold text-paper [text-shadow:0_1px_6px_rgba(22,24,30,0.7)]">
            Étape {w.index} du voyage · {w.country} · niveau {w.cefr}
          </p>
          <h1 className="mt-1 text-[44px] font-bold leading-[1] text-paper [text-shadow:0_2px_12px_rgba(22,24,30,0.5)]">
            {w.region}
          </h1>
        </Hero>
        <div className="pt-safe absolute inset-x-0 top-0 flex justify-between px-3">
          <Link
            href="/adventure"
            aria-label="Retour à l'itinéraire"
            className="edge edge-sm mt-1 grid h-11 w-11 place-items-center rounded-full bg-paper/95 text-ink"
          >
            <Icon name="left" strokeWidth={2.4} />
          </Link>
          <button
            type="button"
            onClick={() => setCarnet(true)}
            className="edge edge-sm mt-1 flex h-11 items-center gap-1.5 rounded-full bg-paper/95 px-4 text-[14px] font-extrabold text-ink"
          >
            <Icon name="book" size={18} strokeWidth={2.2} /> Carnet de route
          </button>
        </div>
      </div>

      <div className="px-5">
        <motion.div
          className="relative -mx-5 -mt-8 rounded-t-[var(--radius-sheet)] bg-cream px-5 pt-6"
          initial={{ y: 28, opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="text-[16px] text-muted">
            <span className="font-display italic text-ink/80">{w.name}</span> :{" "}
            {w.subtitle}
          </p>
          {unlocked ? (
            <div className="mt-4 flex items-center gap-3">
              <ProgressBar
                value={p.done / p.total}
                label="Progression du monde"
                color={p.bossPassed ? "bg-good" : "bg-forest"}
              />
              <span className="tabular shrink-0 text-[13px] font-extrabold text-muted">
                {p.done}/{p.total}
              </span>
            </div>
          ) : (
            <Card className="mt-4 flex gap-3 p-4">
              <Icon name="lock" className="shrink-0 text-muted" />
              <p className="text-sm">{worldRequirement(s, w.id)}</p>
            </Card>
          )}
          {fastTrack(s, w.id) && (
            <section aria-labelledby="passage-title" className="mt-4 rounded-[var(--radius-card)] border-2 border-forest/30 bg-forest-soft p-4">
              <p id="passage-title" className="flex items-center gap-2 text-[15px] font-extrabold text-forest">
                <Icon name="flag" size={18} className="shrink-0" /> Niveau B1 : examen de passage
              </p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink">
                Cette étape est de niveau {w.cefr}. Réussis son examen avec {BOSS_EARLY_PASS} % et la route continue, avec la carte postale et le tampon.
                Sinon, ses leçons t&apos;attendent pour revoir ce qui manque.
              </p>
              <LinkButton href={`/boss?world=${w.id}`} size="sm" icon="flag" className="mt-3">
                {s.runs[`boss:${w.id}`] ? "Reprendre l'examen" : "Passer l'examen"}
              </LinkButton>
            </section>
          )}
          <button
            type="button"
            onClick={() => setCarnet(true)}
            className="edge edge-sun mt-4 flex w-full items-center gap-3 rounded-2xl border-2 border-sun/50 bg-sun-soft px-4 py-3 text-left"
          >
            <Icon name="bulb" size={22} className="shrink-0 text-sun-ink" />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-extrabold text-sun-ink">
                Le savais-tu ?
              </span>
              <span className="line-clamp-1 block text-[13px] text-ink/75">
                {w.facts[0]}
              </span>
            </span>
            <Icon name="right" size={18} className="text-sun-ink" />
          </button>
        </motion.div>

        {unlocked && BRIDGE_FOR[w.id] && (
          <section aria-label="Passerelle vers le B1" className="mt-4 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4">
            <p className="flex items-center gap-2 text-[15px] font-extrabold text-ink">
              <Icon name="sparkle" size={18} className="shrink-0 text-orange-ink" /> Passerelle vers le B1
            </p>
            <p className="mt-1 text-[13px] leading-snug text-muted">
              Leçon{BRIDGE_FOR[w.id].length > 1 ? "s" : ""} bonus conseillée{BRIDGE_FOR[w.id].length > 1 ? "s" : ""} à cette étape. Elles ne changent rien à ta progression ici.
            </p>
            <ul className="mt-2 divide-y divide-line-soft">
              {BRIDGE_FOR[w.id].map((id) => {
                const L = LESSON_BY_ID[id]?.lesson;
                if (!L) return null;
                const done = !!s.lessons[id]?.completed;
                return (
                  <li key={id}>
                    <Link href={`/lesson?id=${id}`} className="flex items-center gap-3 py-2.5">
                      <Icon name={done ? "check" : "book"} size={18} className={cx("shrink-0", done ? "text-good" : "text-forest")} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14.5px] font-semibold text-ink">{L.titleFr}</span>
                        <span className="block text-[12.5px] text-muted">{L.title}{done ? " · faite" : ""}</span>
                      </span>
                      <Icon name="right" size={16} className="shrink-0 text-faint" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {unlocked && <ArrivalPostcard world={w} />}
        <Meadow ground={w.palette.ground} worldId={w.id} className="mt-10 pb-10 pt-1">
          {w.chapters.map((c, ci) => {
            const tone = TONES[ci % TONES.length];
            const doneHere = c.lessons.filter(
              (L) => s.lessons[L.id]?.completed,
            ).length;
            const chest = chestState(s, c);
            return (
              <section
                key={c.id}
                className="mt-8"
                aria-label={`Chapitre ${ci + 1} : ${c.title}`}
              >
                <ChapterBanner
                  tone={tone}
                  index={ci + 1}
                  chapter={c}
                  done={doneHere}
                  onStory={() => setStory(c)}
                />
                <ScenicPath
                  worldId={w.id}
                  seed={c.id}
                  accent={w.palette.accent}
                  className="flex flex-col items-center gap-6 pb-2 pt-14"
                >
                  {c.lessons.map((L) => {
                    const ref = lessons.find((x) => x.lesson.id === L.id)!;
                    const rec = s.lessons[L.id];
                    const isOpen = isLessonUnlocked(s, L.id);
                    const kind = rec?.completed
                      ? "done"
                      : L.id === currentId
                        ? "current"
                        : isOpen
                          ? "open"
                          : "locked";
                    const x = WIND[step++ % WIND.length];
                    const inProgress = !!s.runs[`lesson:${L.id}`];
                    return (
                      <li
                        key={L.id}
                        className="relative"
                        data-kind={kind}
                        data-dx={x}
                        data-lesson={L.id}
                        style={{ transform: `translateX(${x}px)` }}
                      >
                        <PathNode
                          tone={tone}
                          kind={kind}
                          stars={rec?.stars ?? 0}
                          label={`Leçon ${ref.indexInWorld + 1} : ${L.title}${kind === "locked" ? " (verrouillée)" : kind === "done" ? " (terminée)" : ""}`}
                          bubble={
                            kind === "current"
                              ? inProgress
                                ? "Reprendre"
                                : "Commencer"
                              : undefined
                          }
                          onClick={() => setOpen(open === L.id ? null : L.id)}
                        />
                        {kind === "current" && (
                          <div
                            className={cx(
                              "pointer-events-none absolute top-1/2 -translate-y-1/2",
                              x > 0
                                ? "right-[calc(100%+14px)]"
                                : "left-[calc(100%+14px)]",
                            )}
                            aria-hidden
                          >
                            <TrotIn worldId={w.id} lessonId={L.id}>
                              <Companion
                                size={92}
                                stage={stage}
                                equipped={s.inventory.equipped}
                                mood="happy"
                              />
                            </TrotIn>
                          </div>
                        )}
                        <AnimatePresence>
                          {open === L.id && (
                            <LessonPopover
                              x={x}
                              tone={tone}
                              kind={kind}
                              title={L.title}
                              titleFr={L.titleFr}
                              stars={rec?.stars ?? 0}
                              href={`/lesson?id=${L.id}`}
                              resume={inProgress && !rec?.completed}
                              index={ref.indexInWorld + 1}
                              total={p.total}
                            />
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                  <li
                    className="relative"
                    data-kind={`chest-${chest}`}
                    data-dx={WIND[step % WIND.length]}
                    style={{
                      transform: `translateX(${WIND[step++ % WIND.length]}px)`,
                    }}
                  >
                    <ChestNode
                      state={chest}
                      onOpen={() => {
                        update((st) => void openChest(st, c), {
                          skipAchievements: true,
                        });
                      }}
                    />
                  </li>
                </ScenicPath>
              </section>
            );
          })}

          <section
            className="mt-10 flex flex-col items-center"
            aria-label="Examen final"
          >
            <BossNode
              access={access}
              name={w.boss.name}
              href={`/boss?world=${w.id}`}
            />
            <Card
              className={cx(
                "mt-6 w-full overflow-hidden rounded-[var(--radius-sheet)] p-5",
                access === "passed"
                  ? "border-good/30 bg-good-soft"
                  : "edge-night border-transparent bg-night text-paper shadow-[0_5px_0_#141a2c]",
              )}
            >
              {access === "passed" && (
                <Stamp
                  label="Réussi"
                  sub={boss ? `${boss.bestScore} %` : undefined}
                  size={72}
                  rotate={12}
                  tone="forest"
                  className="absolute right-4 top-4"
                />
              )}
              <Kicker tone={access === "passed" ? "good" : "paper"}>
                Examen final
              </Kicker>
              <h2
                className={cx(
                  "mt-1 pr-20 text-[26px] font-bold leading-tight",
                  access !== "passed" && "text-paper",
                )}
              >
                {w.boss.name}
              </h2>
              <p
                className={cx(
                  "mt-2 text-[14.5px]",
                  access === "passed" ? "text-ink/80" : "text-paper/80",
                )}
              >
                {w.boss.intro}
              </p>
              {boss && (
                <p
                  className={cx(
                    "mt-3 text-[13px] font-bold",
                    access === "passed" ? "text-good" : "text-sun",
                  )}
                >
                  Meilleur score : {boss.bestScore} % · {boss.attempts}{" "}
                  tentative{boss.attempts > 1 ? "s" : ""}
                </p>
              )}
              {access === "locked" && (
                <p className="mt-4 text-sm text-paper/80">
                  Débloque d&apos;abord ce monde.
                </p>
              )}
              {access === "early" && fastTrack(s, w.id) && (
                <p className="mt-4 text-sm text-paper/80">
                  Examen de passage : avec ton niveau B1, tu peux valider cette étape directement, à {BOSS_EARLY_PASS} %.
                </p>
              )}
              {access === "early" && !fastTrack(s, w.id) && (
                <p className="mt-4 text-sm text-paper/80">
                  Tu as terminé {p.done}/{p.total} leçons. Tu peux tenter
                  l&apos;examen dès maintenant, mais il faudra {BOSS_EARLY_PASS}{" "}
                  % au lieu de {BOSS_PASS} %.
                </p>
              )}
              {access !== "locked" && (
                <LinkButton
                  href={`/boss?world=${w.id}`}
                  variant={access === "passed" ? "secondary" : "sun"}
                  size="lg"
                  full
                  className="mt-5"
                  icon="flag"
                >
                  {access === "passed"
                    ? "Repasser l'examen"
                    : s.runs[`boss:${w.id}`]
                      ? "Reprendre l'examen"
                      : "Affronter l'examen"}
                </LinkButton>
              )}
            </Card>
          </section>

          {souvenir && (
            <Card className="mt-4 flex items-center gap-3.5 p-4">
              <Companion
                size={72}
                stage={stage}
                equipped={{ [souvenir.slot]: souvenir.id }}
                float={false}
                className={cx("shrink-0", !souvenirOwned && "opacity-70")}
                label={`${s.profile.companionName} avec ${souvenir.name}`}
              />
              <div className="min-w-0">
                <Kicker tone="orange">Souvenir de l&apos;étape</Kicker>
                <p className="text-[16px] font-extrabold">{souvenir.name}</p>
                <p className="text-[13.5px] leading-snug text-muted">
                  {souvenirOwned
                    ? `Rapporté ! Tu peux le faire porter à ${s.profile.companionName} dans la collection.`
                    : `${souvenir.description} À gagner en réussissant l'examen de l'étape.`}
                </p>
              </div>
            </Card>
          )}
        </Meadow>
      </div>

      <Sheet
        open={carnet}
        onClose={() => setCarnet(false)}
        title="Carnet de route"
      >
        <div className="space-y-4 pb-2">
          <div className="flex gap-3.5">
            <IconBadge
              icon={w.arrival.mode as IconName}
              tone="teal"
              size={42}
            />
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold">
                Arrivée en {TRANSPORT_LABELS[w.arrival.mode].toLowerCase()}
              </p>
              <p className="mt-0.5 text-[14px] leading-snug text-muted">
                {w.arrival.text}
              </p>
            </div>
          </div>
          <div className="flex gap-3.5">
            <span
              className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-orange-soft font-display text-[19px] font-bold text-orange-ink"
              aria-hidden
            >
              {w.guide.name.replace(/^Dr /, "").charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold">
                {w.guide.name},{" "}
                <span className="font-semibold text-muted">{w.guide.role}</span>
              </p>
              <p className="mt-0.5 text-[14px] leading-snug text-muted">
                {w.guide.intro}
              </p>
            </div>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink/90">
            {w.description}
          </p>
          <div className="rounded-2xl bg-sun-soft p-4">
            <p className="flex items-center gap-2 text-[15px] font-extrabold text-sun-ink">
              <Icon name="bulb" size={19} /> Le savais-tu ?
            </p>
            <ul className="mt-2 space-y-2">
              {w.facts.map((f) => (
                <li
                  key={f}
                  className="flex gap-2.5 text-[14px] leading-snug text-ink/85"
                >
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sun-ink/60"
                    aria-hidden
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Sheet>

      <Sheet open={!!story} onClose={() => setStory(null)} title={story?.title}>
        {story && (
          <div className="pb-2">
            <Kicker tone="orange">{story.place}</Kicker>
            <h2 className="mt-0.5 text-[24px] font-bold leading-tight">
              {story.title}
            </h2>
            <p className="text-[14px] text-muted">{story.titleFr}</p>
            <p className="mt-4 border-l-[3px] border-orange/50 pl-4 font-display text-[16.5px] italic leading-relaxed text-ink/85">
              {story.story}
            </p>
          </div>
        )}
      </Sheet>
    </div>
  );
}

function ChapterBanner({
  tone,
  index,
  chapter,
  done,
  onStory,
}: {
  tone: Tone;
  index: number;
  chapter: Chapter;
  done: number;
  onStory: () => void;
}) {
  const total = chapter.lessons.length;
  return (
    <motion.div
      className={cx(
        "edge flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-paper",
        tone.bg,
        tone.edge,
      )}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-extrabold text-paper/80">
          Chapitre {index} · {chapter.place}
        </p>
        <h2 className="mt-0.5 text-[21px] font-bold leading-tight text-paper">
          {chapter.title}
        </h2>
        <p className="mt-0.5 text-[13px] font-semibold text-paper/80">
          {chapter.titleFr} · {done}/{total}
        </p>
      </div>
      <button
        type="button"
        onClick={onStory}
        className="edge edge-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-paper/30 bg-paper/15 text-paper [--edge-c:rgba(0,0,0,0.18)]"
        aria-label={`Lire l'histoire du chapitre ${index}`}
      >
        <Icon name="book" size={22} strokeWidth={2.2} />
      </button>
    </motion.div>
  );
}

type NodeKind = "done" | "current" | "open" | "locked";

/** A big round, pressable stop on the path. */
function PathNode({
  tone,
  kind,
  stars,
  label,
  bubble,
  onClick,
}: {
  tone: Tone;
  kind: NodeKind;
  stars: number;
  label: string;
  bubble?: string;
  onClick: () => void;
}) {
  const look =
    kind === "done"
      ? "bg-sun edge-sun text-paper"
      : kind === "locked"
        ? "bg-locked edge-locked text-faint"
        : cx(tone.bg, tone.edge, "text-paper");
  return (
    <div className="relative flex flex-col items-center">
      {bubble && (
        <span className="bob absolute -top-12 z-10 whitespace-nowrap rounded-xl border-2 border-line bg-paper px-3 py-1.5 text-[13px] font-extrabold uppercase tracking-wide text-forest shadow-[0_3px_0_var(--color-line)]">
          {bubble}
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-line bg-paper" />
        </span>
      )}
      {kind === "current" && (
        <span
          className={cx(
            "absolute -inset-2.5 rounded-full ring-[7px]",
            tone.ring,
          )}
          aria-hidden
        />
      )}
      {kind === "current" && (
        <span
          className={cx(
            "ping-soft absolute inset-0 rounded-full opacity-40",
            tone.bg,
          )}
          aria-hidden
        />
      )}
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={label}
        data-node
        className={cx(
          "edge edge-lg relative grid h-[72px] w-[72px] place-items-center rounded-full",
          look,
        )}
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
      >
        <span className="gloss absolute inset-0 rounded-full" aria-hidden />
        <Icon
          name={kind === "done" ? "check" : kind === "locked" ? "lock" : "star"}
          size={kind === "locked" ? 26 : 32}
          strokeWidth={kind === "locked" ? 2.2 : 2.8}
          className="relative"
        />
      </motion.button>
      {kind === "done" && (
        <span className="mt-1.5 rounded-full bg-paper/90 px-1.5 py-0.5 shadow-[0_1px_0_var(--color-line)]">
          <Stars n={stars} size={14} />
        </span>
      )}
    </div>
  );
}

function LessonPopover({
  x,
  tone,
  kind,
  title,
  titleFr,
  stars,
  href,
  resume,
  index,
  total,
}: {
  x: number;
  tone: Tone;
  kind: NodeKind;
  title: string;
  titleFr: string;
  stars: number;
  href: string;
  resume: boolean;
  index: number;
  total: number;
}) {
  const locked = kind === "locked";
  return (
    <motion.div
      className="absolute left-1/2 top-[calc(100%+12px)] z-20 w-[300px]"
      style={{ marginLeft: -150 - x }}
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      <span
        className={cx(
          "absolute -top-2 h-4 w-4 rotate-45 rounded-sm",
          locked ? "bg-locked" : kind === "done" ? "bg-sun" : tone.bg,
        )}
        style={{ left: 150 + x - 8 }}
        aria-hidden
      />
      <div
        className={cx(
          "relative rounded-[22px] p-4",
          locked
            ? "bg-locked text-ink"
            : kind === "done"
              ? "bg-sun text-ink"
              : cx(tone.bg, "text-paper"),
        )}
      >
        <p
          className={cx(
            "text-[12.5px] font-extrabold",
            locked || kind === "done" ? "text-ink/60" : "text-paper/80",
          )}
        >
          Leçon {index} sur {total}
        </p>
        <p className="mt-0.5 text-[19px] font-extrabold leading-tight">
          {title}
        </p>
        <p
          className={cx(
            "text-[14px] font-semibold",
            locked || kind === "done" ? "text-ink/70" : "text-paper/85",
          )}
        >
          {titleFr}
        </p>
        {kind === "done" && (
          <div className="mt-1.5">
            <Stars n={stars} size={16} />
          </div>
        )}
        {locked ? (
          <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-paper/60 px-3 py-2.5 text-[13.5px] font-bold text-muted">
            <Icon name="lock" size={16} /> Termine les leçons précédentes pour
            l&apos;ouvrir.
          </p>
        ) : (
          <Link
            href={href}
            className={cx(
              "edge mt-3 flex h-12 w-full items-center justify-center rounded-2xl bg-paper text-[16px] font-extrabold",
              kind === "done"
                ? "text-sun-ink [--edge-c:var(--color-sun-edge)]"
                : cx(tone.text, "[--edge-c:rgba(0,0,0,0.2)]"),
            )}
          >
            {kind === "done"
              ? "Revoir la leçon"
              : resume
                ? "Reprendre la leçon"
                : "Commencer la leçon"}
          </Link>
        )}
      </div>
    </motion.div>
  );
}

function ChestNode({ state, onOpen }: { state: "locked" | "ready" | "opened"; onOpen: () => void }) {
  // opening plays in three beats: the chest shakes, the lid bursts open with light, coins fly out
  const [phase, setPhase] = useState<"idle" | "shake" | "burst">("idle");
  const ref = useRef<HTMLButtonElement>(null);
  const open = () => {
    if (phase !== "idle") return;
    setPhase("shake");
    haptic("light");
    window.setTimeout(() => {
      setPhase("burst");
      haptic("success");
      if (ref.current) flyCoins(ref.current, CHEST_COINS);
      onOpen();
    }, 650);
    window.setTimeout(() => setPhase("idle"), 2200);
  };
  const shown = phase === "burst" ? "opened" : state;
  return (
    <div className="flex flex-col items-center">
      <motion.button
        ref={ref}
        type="button"
        disabled={state !== "ready" || phase !== "idle"}
        onClick={open}
        aria-label={state === "ready" ? `Ouvrir le coffre : ${CHEST_COINS} pièces` : state === "opened" ? "Coffre déjà ouvert" : "Coffre : termine le chapitre pour l'ouvrir"}
        data-node
        className={cx("relative grid h-[68px] w-[76px] place-items-center disabled:opacity-100", state === "ready" && phase === "idle" && "bob")}
        animate={phase === "shake" ? { rotate: [0, -8, 8, -10, 10, -6, 0], scale: [1, 1.05, 1.05, 1.1, 1.1, 1.12, 1.15] } : phase === "burst" ? { scale: [1.15, 1.3, 1] } : { rotate: 0, scale: 1 }}
        transition={{ duration: phase === "shake" ? 0.65 : 0.5 }}
        whileTap={phase === "idle" ? { scale: 0.92 } : undefined}
      >
        {state === "ready" && <span className="absolute inset-0 rounded-full bg-sun/40 blur-xl" aria-hidden />}
        <AnimatePresence>
          {phase === "burst" && (
            <motion.span
              className="pointer-events-none absolute -inset-[76px]"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 1, 0], scale: [0.3, 1.1, 1.3] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.3 }}
              aria-hidden
            >
              <span className="chest-rays absolute inset-0 rounded-full" />
            </motion.span>
          )}
        </AnimatePresence>
        <ChestArt state={shown} />
      </motion.button>
      <span className={cx("mt-1 rounded-full bg-paper/90 px-2 py-0.5 text-[12px] font-extrabold shadow-[0_1px_0_var(--color-line)]", state === "ready" ? "text-sun-ink" : "text-muted")}>
        {state === "ready" ? `+${CHEST_COINS} pièces` : state === "opened" ? "Ouvert" : "Coffre"}
      </span>
    </div>
  );
}

function ChestArt({ state }: { state: "locked" | "ready" | "opened" }) {
  const grey = state === "locked";
  const wood = grey
    ? ["#DCD3C2", "#C9BEA9", "#B3A890"]
    : ["#C98B4E", "#A86A33", "#7A4A1F"];
  const band = grey ? "#B9AF9C" : "#F4B73C";
  return (
    <svg
      viewBox="0 0 76 64"
      width="76"
      height="64"
      className="relative"
      aria-hidden
    >
      <ellipse cx="38" cy="60" rx="28" ry="4" fill="#2A2925" opacity="0.12" />
      {/* body */}
      <rect x="10" y="28" width="56" height="30" rx="6" fill={wood[1]} />
      <rect x="10" y="50" width="56" height="8" rx="4" fill={wood[2]} />
      {/* lid: closed or tipped open */}
      {state === "opened" ? (
        <g>
          <path d="M12 26 L18 8 h40 l6 18Z" fill={wood[0]} />
          <rect
            x="12"
            y="24"
            width="52"
            height="8"
            rx="3"
            fill="#3A2414"
            opacity="0.5"
          />
        </g>
      ) : (
        <path d="M10 30c0-12 8-20 28-20s28 8 28 20Z" fill={wood[0]} />
      )}
      <rect x="10" y="27" width="56" height="5" fill={band} />
      <rect
        x="22"
        y={state === "opened" ? 28 : 12}
        width="5"
        height={state === "opened" ? 30 : 46}
        fill={band}
        opacity="0.9"
      />
      <rect
        x="49"
        y={state === "opened" ? 28 : 12}
        width="5"
        height={state === "opened" ? 30 : 46}
        fill={band}
        opacity="0.9"
      />
      {state !== "opened" && (
        <rect
          x="32"
          y="27"
          width="12"
          height="13"
          rx="3"
          fill={band}
          stroke={grey ? "#A39985" : "#C98A16"}
          strokeWidth="1.5"
        />
      )}
      {state !== "opened" && (
        <circle cx="38" cy="33" r="2" fill={grey ? "#8D8779" : "#7A5512"} />
      )}
      {state === "ready" && (
        <path
          d="M18 14q8-8 20-8"
          stroke="#FFFFFF"
          strokeWidth="3"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function BossNode({
  access,
  name,
  href,
}: {
  access: ReturnType<typeof bossAccess>;
  name: string;
  href: string;
}) {
  const locked = access === "locked";
  return (
    <Link
      href={locked ? "#" : href}
      aria-disabled={locked}
      aria-label={`Examen final : ${name}`}
      className={cx(
        "flex flex-col items-center",
        locked && "pointer-events-none",
      )}
    >
      <span
        className={cx(
          "edge edge-lg relative grid h-[96px] w-[96px] place-items-center rounded-[30px]",
          access === "passed"
            ? "bg-good edge-good text-paper"
            : locked
              ? "bg-locked edge-locked text-faint"
              : "bg-night edge-night text-sun",
        )}
      >
        <span className="gloss absolute inset-0 rounded-[30px]" aria-hidden />
        <Icon
          name={access === "passed" ? "trophy" : "flag"}
          size={42}
          strokeWidth={2.4}
          className="relative"
        />
      </span>
      <span className="mt-2 text-[14px] font-extrabold text-ink">
        Examen final
      </span>
    </Link>
  );
}
