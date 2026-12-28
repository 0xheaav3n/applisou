"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { COUNTRIES, JOURNEY, TRANSPORT_LABELS, WORLDS } from "@/content";
import { Companion } from "@/components/Companion";
import { Icon } from "@/components/ui/Icon";
import { Button, IconBadge, PageHeader, ProgressBar, Stamp, cx } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { Postcard } from "@/components/Postcard";
import { TravelMap, type StopState } from "@/components/TravelMap";
import { StageLink, useOpenStage } from "@/components/StageDive";
import { WorldScene } from "@/components/WorldScene";
import { ParallaxMedia, ScrollCard } from "@/components/ScrollFx";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { currentWorld, isWorldUnlocked, provisionalLevel, worldProgress, worldRequirement } from "@/lib/engine/progression";
import { useAppState } from "@/lib/state/store";

/** One row of the itinerary: a marker on the route line, and its content. */
function Leg({ marker, children, first, last, done }: { marker: ReactNode; children: ReactNode; first?: boolean; last?: boolean; done?: boolean }) {
  return (
    <li className="relative flex gap-3.5">
      <div className="relative flex w-8 shrink-0 justify-center" aria-hidden>
        <span className={cx("absolute w-0.5", done ? "route-done" : "route-line", first ? "top-5" : "top-0", last ? "h-5" : "bottom-0")} />
        <span className="relative z-10 mt-2">{marker}</span>
      </div>
      <motion.div
        className="min-w-0 flex-1 pb-5"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -40px 0px" }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </li>
  );
}

export default function AdventurePage() {
  const s = useAppState();
  const [card, setCard] = useState<string | null>(null);
  const openStage = useOpenStage();
  if (!s) return null;
  const lvl = provisionalLevel(s);
  const stage = companionStage(levelInfo(s.xp).level);
  const allDone = WORLDS.every((w) => s.bosses[w.id]?.passed);
  const cards = WORLDS.filter((w) => s.bosses[w.id]?.passed).length;
  const here = currentWorld(s);
  const states: Record<string, StopState> = Object.fromEntries(
    WORLDS.map((w) => [w.id, s.bosses[w.id]?.passed ? "done" : w.id === here.id ? "current" : isWorldUnlocked(s, w.id) ? "open" : "locked"]),
  );
  const cardWorld = card ? WORLDS.find((w) => w.id === card) : undefined;
  return (
    <div>
      <PageHeader title="Aventure" subtitle="Sept pays, onze étapes, de A2 à C1" />
      <div className="px-5">
        <section className="edge overflow-hidden rounded-[var(--radius-sheet)] border-2 border-line bg-paper" aria-label="Le voyage">
          <TravelMap states={states} stage={stage} equipped={s.inventory.equipped} onStop={setCard} />
          <div className="flex gap-3 border-t-2 border-line-soft p-4">
            <div className="min-w-0">
              <h2 className="text-[19px] font-bold leading-tight">{JOURNEY.title}</h2>
              <p className="mt-1 text-[13.5px] leading-snug text-ink/80">{JOURNEY.prologue}</p>
              <p className="mt-2 text-[12.5px] font-bold text-muted">Touche une étape pour voir sa carte postale.</p>
            </div>
          </div>
          <JourneyStrip />
          <Link href="/album" className="flex items-center gap-3 border-t-2 border-line-soft px-4 py-3 transition-colors hover:bg-cream/60 active:bg-cream-2/70">
            <IconBadge icon="album" tone="teal" size={36} />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-ink">Album souvenir</span>
              <span className="block text-[13px] text-muted">
                {cards} carte{cards > 1 ? "s" : ""} postale{cards > 1 ? "s" : ""} sur {WORLDS.length}, avec {s.profile.companionName}
              </span>
            </span>
            <Icon name="right" size={18} className="shrink-0 text-faint" />
          </Link>
        </section>

        <div className="edge mt-4 flex items-start gap-3 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4">
          <IconBadge icon="target" tone="forest" size={36} />
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">Niveau estimé : {lvl.label}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-muted">{lvl.detail}</p>
          </div>
        </div>

        <Link href="/everyday" className="edge press mt-4 flex items-center gap-3 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4">
          <IconBadge icon="chat" tone="orange" size={36} />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">L&apos;anglais de tous les jours</span>
            <span className="mt-0.5 block text-[13px] leading-snug text-muted">Chapitre bonus : 6 leçons à faire quand tu veux, dans l&apos;ordre que tu veux</span>
          </span>
          <Icon name="right" size={18} className="shrink-0 text-faint" />
        </Link>

        <ol className="mt-7" aria-label="Itinéraire">
          {COUNTRIES.map((country, ci) => (
            <CountryBlock
              key={country.name}
              name={country.name}
              first={ci === 0}
              regions={country.worlds.length}
              done={isWorldUnlocked(s, country.worlds[0].id)}
            >
              {country.worlds.map((w) => {
                const unlocked = isWorldUnlocked(s, w.id);
                const p = worldProgress(s, w.id);
                const req = worldRequirement(s, w.id);
                const current = unlocked && !p.bossPassed && w.id === here.id;
                const best = s.bosses[w.id]?.bestScore;
                const arrived = unlocked;
                return [
                  <Leg
                    key={`${w.id}-leg`}
                    done={arrived}
                    marker={
                      <span className={cx("grid h-8 w-8 place-items-center rounded-full border", arrived ? "border-teal/30 bg-teal-soft text-teal-ink" : "border-line bg-cream text-faint")}>
                        <Icon name={w.arrival.mode} size={17} />
                      </span>
                    }
                  >
                    <p className="pt-1 text-[12.5px] leading-snug text-muted">
                      <span className="font-semibold text-ink/80">{TRANSPORT_LABELS[w.arrival.mode]}.</span> {w.arrival.text}
                    </p>
                  </Leg>,
                  <Leg
                    key={w.id}
                    done={p.bossPassed}
                    marker={
                      <span
                        className={cx(
                          "grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold",
                          p.bossPassed ? "bg-forest text-paper" : current ? "h-11 w-11 -ml-1.5 -mt-1.5 border-[2.5px] border-orange bg-paper text-orange-ink shadow-[var(--shadow-soft)]" : "border-2 border-line bg-cream text-faint",
                        )}
                      >
                        {p.bossPassed ? <Icon name="check" size={16} strokeWidth={2.6} /> : current ? null : unlocked ? w.index : <Icon name="lock" size={14} />}
                        {current && (
                          <span className="relative grid h-full w-full place-items-center">
                            <span className="ping-soft absolute inset-0 rounded-full bg-orange/40" />
                            <Companion size={40} stage={stage} equipped={s.inventory.equipped} mood="happy" className="relative -mt-1" label="Tu es ici" />
                          </span>
                        )}
                      </span>
                    }
                  >
                    <ScrollCard>
                    <StageLink
                      worldId={w.id}
                      dive={unlocked}
                      className={cx("edge group block overflow-hidden rounded-[22px] border-2 bg-paper", current ? "border-forest/40 [--edge-c:var(--color-forest)]" : "border-line")}
                      aria-label={`Étape ${w.index} : ${w.region}, ${w.name}${unlocked ? "" : " (verrouillée)"}`}
                    >
                      <div className="relative">
                        <ParallaxMedia className={cx("relative", current ? "h-52" : unlocked ? "h-40" : "h-32")}>
                          <WorldScene lazy worldId={w.id} locked={!unlocked} className="block h-full w-full" />
                        </ParallaxMedia>
                        <div className={cx("absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent", unlocked ? "h-28 from-[rgba(22,24,30,0.7)]" : "h-24 from-[rgba(60,58,54,0.55)]")} />
                        <div className="absolute bottom-3 left-4 right-4 text-paper">
                          <p className="text-[12.5px] font-semibold text-paper/85">
                            Étape {w.index}, niveau {w.cefr}
                          </p>
                          <h3 className={cx("font-semibold leading-none text-paper", current ? "mt-1 text-[32px]" : "mt-0.5 text-[26px]")}>{w.region}</h3>
                        </div>
                        {p.bossPassed && <Stamp label="Réussi" sub={best !== undefined ? `${best} %` : undefined} rotate={-14} size={74} className="absolute right-3 top-3 bg-paper/90" />}
                        {current && (
                          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-paper/90 px-2.5 py-1 text-[12px] font-bold text-forest shadow-[var(--shadow-soft)] backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                              <span className="ping-soft absolute inset-0 rounded-full bg-orange" />
                              <span className="relative h-2 w-2 rounded-full bg-orange" />
                            </span>
                            Tu es ici
                          </span>
                        )}
                        {!unlocked && (
                          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-paper/90 text-muted shadow-[var(--shadow-soft)]">
                            <Icon name="lock" size={16} />
                          </span>
                        )}
                      </div>
                      <div className="px-4 pb-4 pt-3">
                        <p className="text-[13.5px] leading-snug text-muted">
                          <span className="font-display italic text-ink/80">{w.name}</span> : {w.subtitle}
                        </p>
                        {unlocked ? (
                          <div className="mt-3 flex items-center gap-3">
                            <ProgressBar value={p.done / p.total} label={`Progression ${w.region}`} color={p.bossPassed ? "bg-good" : "bg-forest"} />
                            <span className="tabular shrink-0 text-[12px] font-semibold text-muted">
                              {p.done}/{p.total} leçons
                            </span>
                          </div>
                        ) : (
                          <p className="mt-2 text-[13px] leading-snug text-faint">{req}</p>
                        )}
                      </div>
                    </StageLink>
                    </ScrollCard>
                  </Leg>,
                ];
              })}
            </CountryBlock>
          ))}
          <Leg
            last
            done={allDone}
            marker={
              <span className={cx("grid h-8 w-8 place-items-center rounded-full border", allDone ? "border-forest bg-forest text-paper" : "border-line bg-cream text-faint")}>
                <Icon name="home" size={17} />
              </span>
            }
          >
            <p className="pt-1 text-[14px] font-semibold">Retour à Gilford</p>
            <p className="text-[12.5px] leading-snug text-muted">{JOURNEY.epilogue}</p>
          </Leg>
        </ol>
        <p className="mt-1 px-2 text-center text-[13px] text-muted">L&apos;étape suivante s&apos;ouvre en réussissant l&apos;examen du monde, jamais avec l&apos;XP seule.</p>
      </div>

      <Sheet open={!!cardWorld} onClose={() => setCard(null)} title={cardWorld ? `Étape ${cardWorld.index} : ${cardWorld.region}` : undefined}>
        {cardWorld && (
          <div className="pb-2">
            {states[cardWorld.id] === "locked" ? (
              <div className="flex flex-col items-center text-center">
                <div className="grayscale-[0.85] opacity-70">
                  <Postcard world={cardWorld} tilt={1.5} />
                </div>
                <p className="mt-4 flex items-start gap-2 text-left text-[14px] leading-snug text-muted">
                  <Icon name="lock" size={18} className="mt-0.5 shrink-0" />
                  {worldRequirement(s, cardWorld.id)}
                </p>
              </div>
            ) : (
              <>
                <Postcard world={cardWorld} />
                <p className="mt-4 text-[14px] leading-snug text-ink/80">
                  <span className="font-extrabold">{TRANSPORT_LABELS[cardWorld.arrival.mode]}.</span> {cardWorld.arrival.text}
                </p>
                <Button
                  full
                  size="lg"
                  className="mt-5"
                  icon="map"
                  onClick={() => {
                    const id = cardWorld.id;
                    setCard(null);
                    // dive from the stop on the map, once the card has slid away
                    setTimeout(() => {
                      const r = document.querySelector(`[data-stop="${id}"]`)?.getBoundingClientRect();
                      openStage(id, r && r.top > 0 && r.bottom < window.innerHeight ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null);
                    }, 280);
                  }}
                >
                  Ouvrir l&apos;étape
                </Button>
              </>
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
}

function CountryBlock({ name, first, regions, done, children }: { name: string; first: boolean; regions: number; done: boolean; children: ReactNode }) {
  return (
    <>
      <Leg first={first} done={done} marker={<span className={cx("block h-3.5 w-3.5 translate-y-2 rounded-full border-2 border-forest", done ? "bg-forest" : "bg-cream")} />}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[26px] font-semibold leading-tight text-forest">{name}</h2>
          <span className="shrink-0 text-[13px] text-muted">
            {regions} région{regions > 1 ? "s" : ""}
          </span>
        </div>
      </Leg>
      {children}
    </>
  );
}

/** The whole route at a glance: eleven stops, the travelled part drawn in, Come Back where you are. */
function JourneyStrip() {
  const s = useAppState();
  if (!s) return null;
  const idx = WORLDS.findIndex((w) => isWorldUnlocked(s, w.id) && !s.bosses[w.id]?.passed);
  const here = idx === -1 ? WORLDS.length - 1 : idx;
  const stage = companionStage(levelInfo(s.xp).level);
  const pct = (here / (WORLDS.length - 1)) * 100;
  return (
    <div className="border-t border-line/60 bg-cream-2/40 px-5 pb-4 pt-5">
      <div className="relative h-8">
        <div className="absolute inset-x-1 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-line" />
        <motion.div
          className="absolute left-1 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-forest"
          initial={{ width: 0 }}
          animate={{ width: `calc(${pct}% - ${(pct / 100) * 8}px)` }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 0.9, 0.3, 1] }}
        />
        <ol className="absolute inset-0 flex items-center justify-between">
          {WORLDS.map((w, i) => (
            <li key={w.id} className="relative grid h-8 w-2 place-items-center">
              <span className={cx("block h-2.5 w-2.5 rounded-full ring-2 ring-paper", i < here ? "bg-forest" : i === here ? "bg-orange" : "bg-line")} />
              <span className="sr-only">
                Étape {w.index}, {w.region}
                {i < here ? " : terminée" : i === here ? " : en cours" : ""}
              </span>
            </li>
          ))}
        </ol>
        <motion.div
          className="pointer-events-none absolute -top-7"
          initial={{ left: "0%" }}
          animate={{ left: `calc(${pct}% - 18px)` }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 0.9, 0.3, 1] }}
          aria-hidden
        >
          <Companion size={36} stage={stage} equipped={s.inventory.equipped} mood="happy" />
        </motion.div>
      </div>
      <div className="mt-1 flex justify-between text-[12px] font-medium text-muted">
        <span>{WORLDS[0].region}</span>
        <span className="font-semibold text-ink">
          Étape {here + 1} sur {WORLDS.length} : {WORLDS[here].region}
        </span>
        <span>{WORLDS[WORLDS.length - 1].region.replace(/^La /, "")}</span>
      </div>
    </div>
  );
}
