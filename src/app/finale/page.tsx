"use client";

import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY, shortPlace, WORLDS } from "@/content";
import { Companion } from "@/components/Companion";
import { StopPicture } from "@/components/StopPicture";
import { WorldScene } from "@/components/WorldScene";
import { EmptyState, LinkButton } from "@/components/ui/primitives";
import { companionStage, levelInfo, sumDays, vocabCounts } from "@/lib/engine/gamification";
import { useAppState } from "@/lib/state/store";

const LAST = WORLDS[WORLDS.length - 1];

/**
 * The end of the journey, once the last exam is passed: the Pacific at sunset, Come Back,
 * and the eleven postcards of the road fanned out around them.
 */
export default function FinalePage() {
  const s = useAppState();
  const reduce = useReducedMotion();
  if (!s) return null;
  if (!s.bosses[LAST.id]?.passed)
    return (
      <div className="pb-nav pt-10">
        <h1 className="sr-only">La fin du voyage</h1>
        <EmptyState icon="flag" title="La fin du voyage t'attend" level={2} action={<LinkButton href="/adventure">Voir la carte du voyage</LinkButton>}>
          Cet écran s&apos;ouvre quand tu réussis l&apos;examen de la dernière étape, {shortPlace(LAST.region)}.
        </EmptyState>
      </div>
    );

  const stage = companionStage(levelInfo(s.xp).level);
  const name = s.profile.companionName;
  const all = sumDays(s);
  const words = vocabCounts(s).total;
  const hours = Math.floor(all.seconds / 3600);
  const mins = Math.floor((all.seconds % 3600) / 60);
  const n = WORLDS.length;

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#2a1f3d] pb-nav text-[#fffdf8]">
      <div className="fixed inset-0 bg-[#2a1f3d]" aria-hidden />
      {/* the Pacific at sunset */}
      <div className="absolute inset-x-0 top-0 h-[430px]" aria-hidden>
        <WorldScene worldId={LAST.id} className="h-full w-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,140,70,0.35),rgba(190,70,110,0.3)_55%,#2a1f3d)] mix-blend-multiply" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#2a1f3d] to-transparent" />
      </div>

      <div className="relative px-5 pt-[max(env(safe-area-inset-top),20px)]">
        <motion.p className="text-center text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#f6c768]" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          Fin du voyage
        </motion.p>
        <motion.h1 className="mt-1 text-center font-display text-[36px] font-bold leading-[1.05] drop-shadow-[0_2px_10px_rgba(40,10,30,0.6)]" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
          What a journey, {s.profile.name || "Lisa"}!
        </motion.h1>

        {/* Come Back in the middle of the fan of postcards */}
        <div className="relative mx-auto mt-6 h-[300px] max-w-[390px]">
          {WORLDS.map((w, i) => {
            const t = n === 1 ? 0 : i / (n - 1);
            const angle = -78 + t * 156;
            const rad = (angle * Math.PI) / 180;
            const x = Math.sin(rad) * 140;
            const y = -Math.cos(rad) * 120 + 150;
            return (
              <motion.div
                key={w.id}
                className="absolute left-1/2 top-0 -ml-[29px] w-[58px]"
                initial={reduce ? false : { opacity: 0, x: 0, y: 190, rotate: 0, scale: 0.4 }}
                animate={{ opacity: 1, x, y, rotate: angle * 0.5, scale: 1 }}
                transition={{ type: "spring", stiffness: 90, damping: 14, delay: reduce ? 0 : 0.9 + i * 0.12 }}
              >
                <div className="rounded-[4px] bg-[#fffdf6] p-1 pb-2.5 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.5)]">
                  <svg viewBox="0 0 24 24" className="block aspect-square w-full rounded-[2px] bg-[#cfe6ee]" role="img" aria-label={`Carte postale de ${shortPlace(w.region)}`}>
                    <StopPicture id={w.id} />
                  </svg>
                </div>
              </motion.div>
            );
          })}
          <motion.div className="absolute bottom-0 left-1/2 -ml-[85px]" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, type: "spring", stiffness: 140, damping: 14 }}>
            <Companion size={170} stage={stage} mood="cheer" equipped={s.inventory.equipped} label={`${name}, heureux`} className="drop-shadow-[0_12px_14px_rgba(0,0,0,0.45)]" />
          </motion.div>
        </div>

        <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4 }}>
          <p className="mx-auto mt-6 max-w-sm text-center text-[16px] leading-snug text-[#fffdf8]/90">{JOURNEY.epilogue}</p>

          <dl className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-2 text-center">
            {[
              [`${n}`, "étapes"],
              [`${words}`, "mots rencontrés"],
              [`${hours} h ${String(mins).padStart(2, "0")}`, "d'anglais"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white/10 px-2 py-3">
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="block font-display text-[22px] font-bold leading-none">{v}</span>
                  <span className="mt-1 block text-[12.5px] text-[#fffdf8]/80">{l}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3">
            <LinkButton href="/album" size="lg" full icon="album" variant="sun">
              Feuilleter l&apos;album
            </LinkButton>
            <LinkButton href="/" variant="secondary" full>
              Retour à l&apos;accueil
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
