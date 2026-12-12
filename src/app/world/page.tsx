"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { TRANSPORT_LABELS, WORLD_BY_ID, WORLDS, worldLessons } from "@/content";
import { Companion } from "@/components/Companion";
import { Stars } from "@/components/run/ResultScreen";
import { Icon } from "@/components/ui/Icon";
import { Card, EmptyState, IconBadge, Kicker, LinkButton, ListGroup, Pill, ProgressBar, Stamp, cx } from "@/components/ui/primitives";
import { ITEM_BY_ID, companionStage, itemAvailability, levelInfo } from "@/lib/engine/gamification";
import { WorldScene } from "@/components/WorldScene";
import { BOSS_EARLY_PASS, BOSS_PASS, bossAccess, isLessonUnlocked, isWorldUnlocked, worldProgress, worldRequirement } from "@/lib/engine/progression";
import { useAppState } from "@/lib/state/store";

export default function WorldPage() {
  return (
    <Suspense>
      <World />
    </Suspense>
  );
}

/** The hero illustration drifts slower than the page and gently zooms: a sense of depth. */
function Hero({ worldId, locked, children }: { worldId: string; locked: boolean; children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 320], [0, 110]);
  const scale = useTransform(scrollY, [-120, 0, 320], [1.18, 1, 1.08]);
  const fade = useTransform(scrollY, [0, 220], [1, 0]);
  return (
    <div className="relative h-[272px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 origin-bottom">
        <WorldScene worldId={worldId} locked={locked} enter className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[rgba(22,24,30,0.75)] via-[rgba(22,24,30,0.3)] to-transparent" />
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-5 bottom-11 text-paper"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function World() {
  const id = useSearchParams().get("id") ?? WORLDS[0].id;
  const s = useAppState();
  const w = WORLD_BY_ID[id];
  if (!s) return null;
  if (!w)
    return (
      <EmptyState icon="map" title="Monde introuvable" action={<LinkButton href="/adventure">Retour à la carte</LinkButton>}>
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

  return (
    <div>
      <div className="relative">
        <Hero worldId={w.id} locked={!unlocked}>
          <p className="text-[13.5px] font-semibold text-paper/85">
            Étape {w.index} du voyage, {w.country}, niveau {w.cefr}
          </p>
          <h1 className="mt-1 text-[40px] font-semibold leading-[1.02] text-paper">{w.region}</h1>
        </Hero>
        <div className="pt-safe absolute inset-x-0 top-0 px-3">
          <Link href="/adventure" aria-label="Retour" className="mt-1 grid h-11 w-11 place-items-center rounded-full bg-paper/95 shadow-[var(--shadow-soft)] transition-colors active:bg-cream-2">
            <Icon name="left" />
          </Link>
        </div>
      </div>
      <div className="px-5">
        <motion.div
          className="relative -mx-5 -mt-7 rounded-t-[var(--radius-sheet)] bg-cream px-5 pt-6"
          initial={{ y: 28, opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="text-[16px] text-muted">
            <span className="font-display italic">{w.name}</span> : {w.subtitle}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">{w.description}</p>
          {unlocked && (
            <div className="mt-5 flex items-center gap-3">
              <ProgressBar value={p.done / p.total} label="Progression du monde" color={p.bossPassed ? "bg-good" : "bg-forest"} />
              <span className="tabular shrink-0 text-[13px] font-semibold text-muted">
                {p.done} sur {p.total} leçons
              </span>
            </div>
          )}
        </motion.div>

        {!unlocked && (
          <Card className="mt-5 flex gap-3 p-4">
            <Icon name="lock" className="shrink-0 text-muted" />
            <p className="text-sm">{worldRequirement(s, w.id)}</p>
          </Card>
        )}

        <section className="mt-9" aria-labelledby="carnet">
          <h2 id="carnet" className="text-[22px] font-semibold leading-tight">
            Carnet de route
          </h2>
          <ListGroup className="mt-4">
            <div className="flex gap-3.5 p-4">
              <IconBadge icon={w.arrival.mode as "ferry"} tone="teal" size={40} />
              <div className="min-w-0">
                <p className="text-[15px] font-semibold">Arrivée en {TRANSPORT_LABELS[w.arrival.mode].toLowerCase()}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-muted">{w.arrival.text}</p>
              </div>
            </div>
            <div className="flex gap-3.5 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-soft font-display text-[18px] font-semibold text-orange-ink" aria-hidden>
                {w.guide.name.replace(/^Dr /, "").charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold">
                  {w.guide.name}, <span className="font-normal text-muted">{w.guide.role}</span>
                </p>
                <p className="mt-0.5 text-[14px] leading-snug text-muted">{w.guide.intro}</p>
              </div>
            </div>
            <div className="flex gap-3.5 p-4">
              <IconBadge icon="map" tone="forest" size={40} />
              <div className="min-w-0">
                <p className="text-[15px] font-semibold">Les lieux de l&apos;étape</p>
                <p className="mt-0.5 text-[14px] leading-snug text-muted">{w.chapters.map((c) => c.place).join(", ")}, puis l&apos;examen final.</p>
              </div>
            </div>
          </ListGroup>

          <div className="mt-4 rounded-[var(--radius-card)] bg-sun-soft/60 p-4">
            <p className="flex items-center gap-2 text-[15px] font-semibold text-sun-ink">
              <Icon name="bulb" size={19} /> Le savais-tu ?
            </p>
            <ul className="mt-2 space-y-2">
              {w.facts.map((f) => (
                <li key={f} className="flex gap-2.5 text-[14px] leading-snug text-ink/85">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sun-ink/60" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {w.chapters.map((c, ci) => (
          <section key={c.id} className="mt-9">
            <Kicker>
              Chapitre {ci + 1}, {c.place}
            </Kicker>
            <h2 className="mt-0.5 text-[22px] font-semibold leading-tight">{c.title}</h2>
            <p className="text-[14px] text-muted">{c.titleFr}</p>
            <p className="mt-3 border-l-2 border-orange/50 pl-3.5 font-display text-[15px] italic leading-relaxed text-ink/80">{c.story}</p>
            <ListGroup className="mt-4">
              {c.lessons.map((L) => {
                const ref = lessons.find((x) => x.lesson.id === L.id)!;
                const open = isLessonUnlocked(s, L.id);
                const rec = s.lessons[L.id];
                const inProgress = !!s.runs[`lesson:${L.id}`];
                const isNext = open && !rec?.completed;
                const content = (
                  <div className={cx("flex min-h-[72px] items-center gap-3.5 px-4 py-3 transition-colors", open ? "active:bg-cream-2/60" : "opacity-60")}>
                    <span className={cx("relative grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-[17px] font-semibold", rec?.completed ? "bg-good-soft text-good" : isNext ? "bg-orange text-paper" : open ? "bg-orange-soft text-orange-ink" : "bg-cream-2 text-faint")}>
                      {isNext && <span className="ping-soft absolute inset-0 rounded-full bg-orange/50" aria-hidden />}
                      <span className="relative">{rec?.completed ? <Icon name="check" /> : open ? ref.indexInWorld + 1 : <Icon name="lock" size={18} />}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold leading-snug">{L.title}</p>
                      <p className="text-[13px] text-muted">{L.titleFr}</p>
                      {inProgress && !rec?.completed && <p className="mt-0.5 text-[12px] font-semibold text-orange-ink">En cours</p>}
                    </div>
                    {rec?.completed ? <Stars n={rec.stars} size={16} /> : open ? <Icon name="right" size={18} className="text-faint" /> : null}
                  </div>
                );
                return open ? (
                  <Link key={L.id} href={`/lesson?id=${L.id}`} className="block">
                    {content}
                  </Link>
                ) : (
                  <div key={L.id} aria-disabled="true" title="Termine la leçon précédente pour débloquer celle-ci">
                    {content}
                  </div>
                );
              })}
            </ListGroup>
          </section>
        ))}

        <section className="mt-10">
          <Card className={cx("overflow-hidden rounded-[var(--radius-sheet)] p-5", access === "passed" ? "border-good/20 bg-good-soft" : "border-transparent bg-night text-paper shadow-[var(--shadow-lift)]")}>
            {access === "passed" && <Stamp label="Réussi" sub={boss ? `${boss.bestScore} %` : undefined} size={72} rotate={12} tone="forest" className="absolute right-4 top-4" />}
            <Kicker tone={access === "passed" ? "good" : "paper"}>Examen final</Kicker>
            <h2 className={cx("mt-1 pr-20 text-[26px] font-semibold leading-tight", access !== "passed" && "text-paper")}>{w.boss.name}</h2>
            <p className={cx("mt-2 text-sm", access === "passed" ? "text-ink/80" : "text-paper/80")}>{w.boss.intro}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {boss && <Pill tone={access === "passed" ? "good" : "sun"} className={access === "passed" ? "bg-paper" : undefined}>Meilleur score : {boss.bestScore} %</Pill>}
              {boss && <Pill tone="neutral" className={access === "passed" ? "bg-paper" : undefined}>{boss.attempts} tentative{boss.attempts > 1 ? "s" : ""}</Pill>}
            </div>
            {access === "locked" && <p className="mt-4 text-sm text-paper/80">Débloque d&apos;abord ce monde.</p>}
            {access === "early" && (
              <p className="mt-4 text-sm text-paper/80">
                Tu as terminé {p.done}/{p.total} leçons. Tu peux tenter l&apos;examen dès maintenant, mais il faudra {BOSS_EARLY_PASS} % au lieu de {BOSS_PASS} %.
              </p>
            )}
            {access !== "locked" && (
              <LinkButton href={`/boss?world=${w.id}`} variant={access === "passed" ? "secondary" : "sun"} full className="mt-4" icon="flag">
                {access === "passed" ? "Repasser l'examen" : s.runs[`boss:${w.id}`] ? "Reprendre l'examen" : "Affronter l'examen"}
              </LinkButton>
            )}
          </Card>
        </section>
        {souvenir && (
          <Card className="mt-4 flex items-center gap-3.5 p-4">
            <Companion size={64} stage={stage} equipped={{ [souvenir.slot]: souvenir.id }} float={false} className={cx("shrink-0", !souvenirOwned && "opacity-70")} label={`${s.profile.companionName} avec ${souvenir.name}`} />
            <div className="min-w-0">
              <Kicker tone="orange">Souvenir de l&apos;étape</Kicker>
              <p className="text-[15px] font-semibold">{souvenir.name}</p>
              <p className="text-[13.5px] leading-snug text-muted">
                {souvenirOwned ? `Rapporté ! Tu peux le faire porter à ${s.profile.companionName} dans la collection.` : `${souvenir.description} À gagner en réussissant l'examen de l'étape.`}
              </p>
            </div>
          </Card>
        )}
        <div className="h-6" />
      </div>
    </div>
  );
}
