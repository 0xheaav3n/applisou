"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, useSyncExternalStore } from "react";
import { shortPlace, WORLDS } from "@/content";
import type { World } from "@/content/schema";
import { SouvenirCard, type SouvenirInfo } from "@/components/SouvenirCard";
import { Icon } from "@/components/ui/Icon";
import { Button, LinkButton, PageHeader, ProgressBar } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import {
  companionStage,
  levelInfo,
  type CompanionStage,
} from "@/lib/engine/gamification";
import { Companion } from "@/components/Companion";
import { FlipBook } from "@/components/rewards/FlipBook";
import { canShareImages, shareOrSave, souvenirPng } from "@/lib/souvenirImage";
import { useAppState } from "@/lib/state/store";

/** The souvenir album: one postcard per stop whose exam is passed, with Come Back in the landscape. */
export default function AlbumPage() {
  const s = useAppState();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<World | null>(null);
  const [view, setView] = useState<"book" | "grid">("book");
  if (!s) return null;
  const stage = companionStage(levelInfo(s.xp).level);
  const name = s.profile.companionName;
  const info = (w: World): SouvenirInfo => {
    const b = s.bosses[w.id];
    return {
      world: w,
      stage,
      equipped: s.inventory.equipped,
      name,
      date: b?.last?.passed ? b.last.date : undefined,
    };
  };
  const got = WORLDS.filter((w) => s.bosses[w.id]?.passed);

  return (
    <div className="pb-nav">
      <PageHeader
        title="Album souvenir"
        subtitle={`Une carte postale par étape réussie, avec ${name}`}
        back="/profile"
      />
      <div className="px-5">
        <div className="flex items-center gap-3">
          <ProgressBar
            value={got.length / WORLDS.length}
            className="flex-1"
            color="bg-orange"
            label="Cartes collectionnées"
          />
          <span className="tabular shrink-0 text-[14px] font-bold text-ink">
            {got.length}/{WORLDS.length}
          </span>
        </div>
        {s.bosses[WORLDS[WORLDS.length - 1].id]?.passed && (
          <LinkButton href="/finale" variant="secondary" full icon="flag" className="mt-4">
            Revoir la fin du voyage
          </LinkButton>
        )}
        {got.length === 0 && (
          <p className="mt-4 text-[14px] leading-snug text-muted">
            Ta première carte arrive quand tu réussis l&apos;examen de la
            Bretagne. Chaque étape réussie en ajoute une.
          </p>
        )}

        <div
          className="mt-5 flex rounded-full border-2 border-line bg-paper p-1"
          role="group"
          aria-label="Affichage de l'album"
        >
          {(
            [
              ["book", "Carnet"],
              ["grid", "Vue d'ensemble"],
            ] as const
          ).map(([k, t]) => (
            <button
              key={k}
              type="button"
              aria-pressed={view === k}
              onClick={() => setView(k)}
              className={[
                "min-h-10 flex-1 rounded-full text-[14px] font-bold transition-colors",
                view === k ? "bg-forest text-[#fffdf8]" : "text-muted",
              ].join(" ")}
            >
              {t}
            </button>
          ))}
        </div>

        {view === "book" && (
          <div className="mt-5">
            <FlipBook
              label="Carnet de voyage"
              pages={[
                <Cover
                  key="cover"
                  name={name}
                  learner={s.profile.name}
                  got={got.length}
                  stage={stage}
                  equipped={s.inventory.equipped}
                />,
                ...Array.from(
                  { length: Math.ceil(WORLDS.length / 2) },
                  (_, k) => (
                    <div key={k} className="grid gap-5 pt-1">
                      {WORLDS.slice(k * 2, k * 2 + 2).map((w, j) => {
                        const b = s.bosses[w.id];
                        const when = b?.last?.passed
                          ? new Date(b.last.date).toLocaleDateString("fr-FR", {
                              day: "numeric",
                              month: "long",
                            })
                          : null;
                        return b?.passed ? (
                          <figure
                            key={w.id}
                            className={
                              j ? "rotate-[1.4deg]" : "-rotate-[1.6deg]"
                            }
                          >
                            <button
                              type="button"
                              onClick={() => setOpen(w)}
                              className="relative block w-full text-left"
                              aria-label={`Carte postale de ${shortPlace(w.region)}, étape ${w.index}`}
                            >
                              <SouvenirCard {...info(w)} compact />
                              <span
                                className="absolute -top-2 left-6 h-4 w-12 -rotate-6 bg-[#f3e3b5]/90 shadow-sm"
                                aria-hidden
                              />
                              <span
                                className="absolute -top-2 right-6 h-4 w-12 rotate-6 bg-[#f3e3b5]/90 shadow-sm"
                                aria-hidden
                              />
                            </button>
                            <figcaption className="mt-1.5 font-display text-[15px] italic text-ink/80">
                              Étape {w.index}, {shortPlace(w.region)}
                              {when ? ` · ${when}` : ""}
                            </figcaption>
                          </figure>
                        ) : (
                          <div
                            key={w.id}
                            className="flex aspect-[4/2.6] flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-[#d8c9a8] text-center"
                          >
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-2 text-[15px] font-black text-muted">
                              {w.index}
                            </span>
                            <span className="mt-1.5 text-[14px] font-bold text-ink/80">
                              {shortPlace(w.region)}
                            </span>
                            <span className="mt-0.5 flex items-center gap-1 text-[12px] text-muted">
                              <Icon name="lock" size={13} /> place réservée
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ),
                ),
              ]}
            />
          </div>
        )}

        {view === "grid" && (
          <ol className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3">
            {WORLDS.map((w, i) => {
              const have = !!s.bosses[w.id]?.passed;
              return (
                <motion.li
                  key={w.id}
                  initial={reduce ? false : { opacity: 0, y: 18, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: have ? (i % 2 ? 1.6 : -1.8) : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 20,
                    delay: reduce ? 0 : 0.05 * i,
                  }}
                >
                  {have ? (
                    <button
                      type="button"
                      onClick={() => setOpen(w)}
                      className="block w-full text-left transition-transform active:scale-[0.97]"
                      aria-label={`Carte postale de ${shortPlace(w.region)}, étape ${w.index}`}
                    >
                      <SouvenirCard {...info(w)} compact />
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3.9] flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-line bg-paper/60 p-2 text-center">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-2 text-[15px] font-black text-muted">
                        {w.index}
                      </span>
                      <span className="mt-1.5 text-[13px] font-bold leading-tight text-ink/80">
                        {shortPlace(w.region)}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-[11.5px] text-muted">
                        <Icon name="lock" size={13} /> à gagner
                      </span>
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>

      <Sheet
        open={!!open}
        onClose={() => setOpen(null)}
        title={
          open ? `Étape ${open.index} : ${shortPlace(open.region)}` : undefined
        }
      >
        {open && <Detail info={info(open)} />}
      </Sheet>
    </div>
  );
}

const noop = () => () => {};

/** The notebook's cover: a leather-look page with Come Back and how many cards are in. */
function Cover({
  name,
  learner,
  got,
  stage,
  equipped,
}: {
  name: string;
  learner: string;
  got: number;
  stage: CompanionStage;
  equipped: Record<string, string>;
}) {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
      <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#8a5a2b]">
        Carnet de voyage
      </p>
      <h2 className="mt-2 font-display text-[30px] font-bold leading-tight text-ink">
        Le voyage de {learner || "Lisa"}
        <br />
        et {name}
      </h2>
      <div className="mt-4 rounded-full bg-[#efe2c4] p-3">
        <Companion
          size={150}
          stage={stage}
          equipped={equipped}
          mood="happy"
          label={name}
        />
      </div>
      <p className="mt-4 text-[15px] text-ink/80">
        {got === 0
          ? "Les pages attendent leur première carte postale."
          : `${got} ${got > 1 ? "cartes postales collées" : "carte postale collée"} sur ${WORLDS.length}.`}
      </p>
      <p className="mt-6 flex items-center gap-1.5 text-[13px] font-semibold text-muted">
        Fais glisser la page pour la tourner <Icon name="right" size={15} />
      </p>
    </div>
  );
}

function Detail({ info }: { info: SouvenirInfo }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  // the share sheet only exists on some devices: read it once on the client
  const canShare = useSyncExternalStore(noop, canShareImages, () => false);
  const place = shortPlace(info.world.region);
  const go = async (prefer: "share" | "save") => {
    if (!ref.current || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const blob = await souvenirPng(ref.current, info);
      const r = await shareOrSave(
        blob,
        `carte-postale-${info.world.index}-${info.world.id}.png`,
        `Greetings from ${place}! Étape ${info.world.index} du voyage de ${info.name}.`,
        prefer,
      );
      if (r === "saved") setMsg("Image enregistrée dans tes téléchargements.");
    } catch {
      setMsg("L'image n'a pas pu être créée sur cet appareil.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="pb-4">
      <SouvenirCard ref={ref} {...info} />
      <div className="mt-5 grid gap-2.5">
        {canShare && (
          <Button
            size="lg"
            full
            icon="share"
            onClick={() => void go("share")}
            disabled={busy}
          >
            {busy ? "Préparation…" : "Partager la carte"}
          </Button>
        )}
        <Button
          size="lg"
          full
          variant={canShare ? "secondary" : "primary"}
          icon="download"
          onClick={() => void go("save")}
          disabled={busy}
        >
          {busy && !canShare ? "Préparation…" : "Enregistrer l'image"}
        </Button>
      </div>
      {msg && (
        <p className="mt-3 text-center text-[13px] text-muted" role="status">
          {msg}
        </p>
      )}
    </div>
  );
}
