"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { shortPlace } from "@/content";
import type { World } from "@/content/schema";
import { Companion } from "./Companion";
import { FerryVoyage } from "./journey/FerryVoyage";
import { PlaneVoyage } from "./journey/PlaneVoyage";
import { TrainVoyage } from "./journey/TrainVoyage";
import { WorldScene } from "./WorldScene";
import { Button } from "./ui/primitives";
import type { CompanionStage } from "@/lib/engine/gamification";

type Phase = "depart" | "travel" | "arrive";
type Mode = World["arrival"]["mode"];

/**
 * The little film played when a stop's final exam is passed: Come Back trots out of the stop,
 * rides the real leg of the journey (ferry, train or plane), then arrives in the next landscape.
 * After the last stop, the plane takes them both home to Brittany.
 */
export function JourneyCutscene({
  from,
  to,
  home = false,
  text,
  stage,
  equipped,
  name,
  onDone,
}: {
  from: World;
  to: World;
  home?: boolean;
  text: string;
  stage: CompanionStage;
  equipped?: Record<string, string>;
  name: string;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(reduce ? "arrive" : "depart");
  /** the crossing ended in the sun: the new stop appears out of white light */
  const [bright, setBright] = useState(false);
  const mode: Mode = home ? "plane" : to.arrival.mode === "start" ? "ferry" : to.arrival.mode;

  useEffect(() => {
    if (phase === "depart") {
      const t = window.setTimeout(() => setPhase("travel"), 2700);
      return () => window.clearTimeout(t);
    }
    if (phase === "travel") {
      const t = window.setTimeout(() => {
        setBright(true);
        setPhase("arrive");
      }, 4300);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  const place = shortPlace(to.region);
  return (
    <motion.div
      className="fixed inset-0 z-[70] overflow-hidden bg-[#16202e] text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={home ? `Retour à la maison` : `Voyage vers ${to.region}`}
    >
      <div className="relative mx-auto flex h-full max-w-[720px] flex-col">
        {phase !== "arrive" && (
          <button type="button" onClick={() => setPhase("arrive")} className="pt-safe absolute right-4 top-3 z-20 rounded-full bg-black/35 px-4 py-2 text-[14px] font-bold backdrop-blur">
            Passer
          </button>
        )}
        <AnimatePresence mode="wait">
          {phase === "depart" && (
            <motion.div key="depart" className="relative flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
              <WorldScene worldId={from.id} depth className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16202e] via-transparent to-transparent" />
              <motion.div className="absolute bottom-[26%] left-[34%]" initial={{ x: 0 }} animate={{ x: "120vw" }} transition={{ duration: 2.6, ease: [0.5, 0, 0.75, 0.4], delay: 0.5 }}>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 0.32, repeat: Infinity }}>
                  <Companion size={120} stage={stage} equipped={equipped} mood="happy" />
                </motion.div>
              </motion.div>
              <Caption kicker={`Étape ${from.index} réussie`} title={`Goodbye, ${shortPlace(from.region)}!`} sub="On reprend la route." />
            </motion.div>
          )}
          {phase === "travel" && (
            <motion.div key="travel" className="relative flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0 } }}>
              {mode === "ferry" ? (
                <FerryVoyage stage={stage} equipped={equipped} flashAt={2.85} />
              ) : mode === "train" ? (
                <TrainVoyage stage={stage} equipped={equipped} flashAt={2.85} />
              ) : (
                <PlaneVoyage stage={stage} equipped={equipped} flashAt={2.85} />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#16202e] from-30% via-[#16202e]/80 to-transparent" />
              <Caption kicker={mode === "ferry" ? "En ferry" : mode === "train" ? "En train" : "En avion"} title={home ? "Direction la maison" : `Direction ${place}`} sub={text} />
            </motion.div>
          )}
          {phase === "arrive" && (
            <motion.div key="arrive" className="relative flex-1" initial={{ opacity: bright ? 1 : 0 }} animate={{ opacity: 1 }}>
              <WorldScene worldId={to.id} depth enter className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16202e] via-[#16202e]/30 to-transparent" />
              <motion.div className="absolute bottom-[34%] left-1/2 -translate-x-1/2" initial={reduce ? false : { x: "-80vw" }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.6 }}>
                <Companion size={132} stage={stage} equipped={equipped} mood="cheer" />
              </motion.div>
              {bright && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{ background: "radial-gradient(circle at 40% 45%, #fffdf4 0%, #fff4dc 45%, rgba(255,240,210,0.9) 100%)" }}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.2, 0.7, 0.3, 1] }}
                />
              )}
              <div className="pb-safe absolute inset-x-0 bottom-0 px-6 pb-8 text-center">
                <motion.p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-sun" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
                  {home ? "Fin du voyage" : `Étape ${to.index} · ${to.country}`}
                </motion.p>
                <motion.h2 className="mt-1 font-display text-[38px] font-bold leading-[1.05]" initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 1.15, duration: 0.6 }}>
                  {home ? `Welcome home, ${name}!` : `Welcome to ${place}!`}
                </motion.h2>
                {home && (
                  <motion.p className="mx-auto mt-2 max-w-sm text-[15px] leading-snug text-paper/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                    {text}
                  </motion.p>
                )}
                <motion.div className="mx-auto mt-6 flex max-w-sm flex-col gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 }}>
                  {home && (
                    <Link href="/finale" className="edge flex h-14 items-center justify-center rounded-[var(--radius-control)] bg-sun text-[17px] font-extrabold text-ink [--edge-c:var(--color-sun-edge)]">
                      Voir la fin du voyage
                    </Link>
                  )}
                  {!home && (
                    <Link href={`/world?id=${to.id}`} className="edge flex h-14 items-center justify-center rounded-[var(--radius-control)] bg-sun text-[17px] font-extrabold text-ink [--edge-c:var(--color-sun-edge)]">
                      Découvrir l&apos;étape
                    </Link>
                  )}
                  <Button variant="secondary" full onClick={onDone}>
                    Voir mes résultats
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Caption({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="pb-safe absolute inset-x-0 bottom-0 px-6 pb-12 text-center">
      <motion.p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-sun" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        {kicker}
      </motion.p>
      <motion.h2 className="mt-1 font-display text-[34px] font-bold leading-tight" initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.35, duration: 0.6 }}>
        {title}
      </motion.h2>
      <motion.p className="mx-auto mt-2 max-w-md text-[15px] leading-snug text-paper/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        {sub}
      </motion.p>
    </div>
  );
}

