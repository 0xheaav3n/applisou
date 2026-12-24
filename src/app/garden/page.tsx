"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getWord } from "@/content/vocab";
import { Companion } from "@/components/Companion";
import { Carrot, WholeCarrot } from "@/components/garden/Carrot";
import { SpeakInline } from "@/components/run/audio";
import { Icon } from "@/components/ui/Icon";
import { Button, Kicker, LinkButton, PageHeader, cx } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { sfx } from "@/lib/audio/sfx";
import { CARROT_STAGES, PLOTS, gardenCounts, gardenPlots, type Plot } from "@/lib/engine/garden";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { flyCoins } from "@/lib/fx";
import { haptic } from "@/lib/haptics";
import { HARVEST_COINS, basketCount, feedCarrot, harvestCarrot } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";

/** Come Back's carrot patch: every word learned grows into a carrot, pulled up once the word is mastered. */
export default function GardenPage() {
  const s = useAppState();
  const reduce = useReducedMotion();
  const [info, setInfo] = useState<Plot | null>(null);
  const [pulled, setPulled] = useState<{ id: string; x: number; y: number; key: number } | null>(null);
  const [lastHarvest, setLastHarvest] = useState<string | null>(null);
  const [munch, setMunch] = useState(0);
  const basketRef = useRef<HTMLDivElement>(null);
  if (!s) return null;

  const name = s.profile.companionName;
  const plots = gardenPlots(s.srs, s.garden.harvested);
  const counts = gardenCounts(s.srs, s.garden.harvested);
  const basket = basketCount(s);
  const stage = companionStage(levelInfo(s.xp).level);
  const harvestedTotal = Object.keys(s.garden.harvested).length;
  const empty = Object.keys(s.srs).length === 0;

  const pull = (p: Plot, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    let ok = false;
    update((st) => void (ok = harvestCarrot(st, p.wordId)));
    if (!ok) return;
    sfx("pop");
    haptic("success");
    flyCoins(el, HARVEST_COINS);
    setPulled({ id: p.wordId, x: r.left + r.width / 2, y: r.top + r.height / 2, key: munch * 1000 + harvestedTotal });
    setLastHarvest(p.wordId);
  };

  const feed = () => {
    let ok = false;
    update((st) => void (ok = feedCarrot(st)));
    if (!ok) return;
    sfx("crunch");
    haptic("light");
    setMunch((m) => m + 1);
  };

  const word = info ? getWord(info.wordId) : undefined;
  const last = lastHarvest ? getWord(lastHarvest) : undefined;

  return (
    <div className="pb-nav">
      <PageHeader title="Le potager" subtitle={`Chaque mot que tu apprends pousse en carotte pour ${name}`} back="/vocabulary" />
      <div className="px-5">
        <section className="edge overflow-hidden rounded-[var(--radius-sheet)] border-2 border-line" aria-label={`Le potager de ${name}`}>
          {/* the edge of the field: Come Back over the fence, the basket by the gate */}
          <div className="relative h-[150px] overflow-hidden bg-[linear-gradient(180deg,#BFE0F0_0%,#E4F1E4_62%,#9CC77F_62%,#86B86B_100%)]">
            <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <path d="M0 94C40 82 80 86 120 90C170 95 220 80 270 84C310 87 340 92 360 90V96H0Z" fill="#6FA35A" />
              {[[36, 78, 18], [302, 74, 22], [334, 82, 14]].map(([x, y, r], i) => (
                <g key={i}>
                  <rect x={x - 2} y={y} width="4" height="18" fill="#6B4A2E" />
                  <circle cx={x} cy={y - r * 0.4} r={r} fill={i % 2 ? "#4F8C46" : "#5C9A4E"} />
                  <circle cx={x - r * 0.35} cy={y - r * 0.75} r={r * 0.55} fill="#78B062" />
                </g>
              ))}
              {/* a post-and-rail fence */}
              {Array.from({ length: 10 }, (_, i) => (
                <rect key={i} x={10 + i * 38} y="104" width="5" height="40" rx="1.5" fill="#F4ECDD" stroke="#CFC2A9" strokeWidth="0.8" />
              ))}
              <rect x="0" y="110" width="360" height="5" fill="#F4ECDD" stroke="#CFC2A9" strokeWidth="0.8" />
              <rect x="0" y="126" width="360" height="5" fill="#F4ECDD" stroke="#CFC2A9" strokeWidth="0.8" />
            </svg>
            <motion.div
              key={munch}
              className="absolute bottom-1 left-2"
              animate={munch && !reduce ? { y: [0, -10, 0, -4, 0], rotate: [0, -3, 2, 0] } : undefined}
              transition={{ duration: 0.8 }}
            >
              <Companion size={112} stage={stage} mood={munch ? "cheer" : "happy"} equipped={s.inventory.equipped} label={name} />
            </motion.div>
            <AnimatePresence>
              {munch > 0 && (
                <motion.p
                  key={munch}
                  className="absolute left-[118px] top-4 rounded-2xl rounded-bl-sm bg-paper px-3 py-1.5 text-[14px] font-bold text-ink shadow-md"
                  lang="en"
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Crunch! Thank you, {s.profile.name || "friend"}!
                </motion.p>
              )}
            </AnimatePresence>
            <div ref={basketRef} className="absolute bottom-2 right-3 flex flex-col items-center" aria-live="polite">
              <Basket count={basket} />
              <span className="mt-0.5 rounded-full bg-paper/95 px-2 py-0.5 text-[12px] font-extrabold text-ink">
                {basket} carotte{basket > 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {/* the beds */}
          <div className="bg-[#7A5232] px-2.5 pb-3 pt-2.5">
            {empty ? (
              <div className="rounded-2xl bg-[#8A5C38] p-5 text-center text-paper">
                <p className="text-[15px] font-bold">Le potager attend ses premières graines.</p>
                <p className="mt-1 text-[13.5px] text-paper/85">Chaque nouveau mot que tu découvres y est semé.</p>
                <LinkButton href="/vocabulary/discover" variant="sun" className="mt-4" icon="sparkle">
                  Découvrir des mots
                </LinkButton>
              </div>
            ) : (
              <div className="grid gap-2">
                {Array.from({ length: PLOTS / 6 }, (_, row) => (
                  <div key={row} className="grid grid-cols-6 rounded-2xl bg-[#8A5C38] px-1 py-1 shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]">
                    {Array.from({ length: 6 }, (_, col) => {
                      const p = plots[row * 6 + col];
                      if (!p) return <span key={col} className="grid h-[58px] place-items-center" aria-hidden><span className="h-2 w-6 rounded-full bg-[#6B4428]" /></span>;
                      const w = getWord(p.wordId);
                      const ready = p.stage === 3;
                      return (
                        <button
                          key={p.wordId}
                          type="button"
                          onClick={(e) => (ready ? pull(p, e.currentTarget) : setInfo(p))}
                          aria-label={`${w?.en ?? p.wordId} : ${ready ? "prête à récolter" : CARROT_STAGES[p.stage].label.toLowerCase()}`}
                          className={cx("press relative grid h-[58px] place-items-end justify-center rounded-xl", ready && "bg-[#FFE28A]/15")}
                        >
                          <Carrot stage={p.stage} size={46} sway={!reduce} />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <AnimatePresence>
          {last && (
            <motion.div key={lastHarvest} className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-good/30 bg-good-soft p-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <WholeCarrot size={26} />
              <p className="min-w-0 flex-1 text-[14px] leading-snug">
                <span className="font-extrabold text-good">Récoltée !</span>{" "}
                <span className="font-bold" lang="en">
                  {last.en}
                </span>{" "}
                <span className="text-muted">· {last.fr} · +{HARVEST_COINS} pièces</span>
              </p>
              <SpeakInline text={last.en} />
            </motion.div>
          )}
        </AnimatePresence>

        <Button full size="lg" icon="heart" className="mt-4" disabled={basket === 0} onClick={feed}>
          Donner une carotte à {name}
        </Button>
        <p className="mt-2 text-center text-[13px] text-muted">
          {basket === 0 ? "Récolte une carotte prête pour remplir le panier." : `Il en reste ${basket} dans le panier.`}
          {s.garden.fed > 0 && ` ${name} en a déjà mangé ${s.garden.fed}.`}
        </p>

        <section className="mt-6 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4" aria-label="Comment poussent les carottes">
          <Kicker tone="forest">Comment ça pousse</Kicker>
          <ul className="mt-2 divide-y divide-line-soft">
            {CARROT_STAGES.map((st, i) => (
              <li key={st.label} className="flex items-center gap-3 py-2">
                <Carrot stage={i as 0 | 1 | 2 | 3} size={34} sway={false} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold">{st.label}</span>
                  <span className="block text-[13px] leading-snug text-muted">{st.rule}</span>
                </span>
                <span className="tabular text-[17px] font-black text-ink">{counts[i]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[13px] leading-snug text-muted">
            Les révisions font pousser les carottes. Le potager montre les {PLOTS} plus avancées.
            {harvestedTotal > 0 && ` Déjà ${harvestedTotal} récoltée${harvestedTotal > 1 ? "s" : ""}.`}
          </p>
          <LinkButton href="/vocabulary/review" variant="secondary" full className="mt-3" icon="repeat">
            Arroser : faire mes révisions
          </LinkButton>
        </section>
      </div>

      {/* the carrot coming out of the ground */}
      <AnimatePresence>
        {pulled && !reduce && (
          <motion.div
            key={pulled.key}
            className="pointer-events-none fixed z-50"
            style={{ left: pulled.x - 16, top: pulled.y - 40 }}
            initial={{ y: 10, opacity: 1, rotate: 0, scale: 0.9 }}
            animate={{ y: -70, opacity: 0, rotate: -18, scale: 1.25 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.3, 1] }}
            onAnimationComplete={() => setPulled(null)}
            aria-hidden
          >
            <WholeCarrot size={32} />
          </motion.div>
        )}
      </AnimatePresence>

      <Sheet open={!!info} onClose={() => setInfo(null)} title={word?.en}>
        {info && word && (
          <div className="pb-2">
            <div className="flex items-center gap-3">
              <Carrot stage={info.stage} size={64} sway={false} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[20px] font-bold" lang="en">
                  {word.en} <SpeakInline text={word.en} />
                </p>
                <p className="text-[15px] text-muted">{word.fr}</p>
              </div>
            </div>
            <p className="mt-3 text-[15px] italic leading-snug" lang="en">
              {word.ex}
            </p>
            <p className="text-[13.5px] text-muted">{word.exFr}</p>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-cream p-3 text-[14px] leading-snug">
              <Icon name="leaf" size={18} className="mt-0.5 shrink-0 text-forest" />
              <span>
                <span className="font-bold">{CARROT_STAGES[info.stage].label}</span> · {CARROT_STAGES[info.stage].rule}. Elle sera prête quand le mot sera maîtrisé : continue tes révisions.
              </span>
            </p>
          </div>
        )}
      </Sheet>
    </div>
  );
}

/** A wicker basket, with a carrot showing for each one inside (up to four). */
function Basket({ count }: { count: number }) {
  const shown = Math.min(4, count);
  return (
    <svg viewBox="0 0 64 48" width="64" height="48" aria-hidden>
      {Array.from({ length: shown }, (_, i) => (
        <g key={i} transform={`translate(${14 + i * 9} ${4 + (i % 2) * 3}) rotate(${-14 + i * 10})`}>
          <path d="M3 4C3 2.5 5 2 6 2S9 2.5 9 4C9 10 7 16 6 19C5 16 3 10 3 4Z" fill="#EE8A2F" />
          <path d="M6 2C5 -1 3 -3 1 -4M6 2C6 -1 6.5 -3 7.5 -5M6 2C7.5 -1 9.5 -2 11 -3" stroke="#4E9A52" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M6 22h52l-5 22a3 3 0 0 1-3 2.4H14a3 3 0 0 1-3-2.4Z" fill="#C89A5C" />
      <path d="M8 28h48M9.5 34h45M11 40h42" stroke="#A67A42" strokeWidth="1.6" />
      <path d="M18 22v24M28 22v24M38 22v24M48 22v24" stroke="#B5884E" strokeWidth="1.2" opacity="0.7" />
      <rect x="4" y="19" width="56" height="5" rx="2.5" fill="#D9AE70" />
      <path d="M14 20C14 8 50 8 50 20" stroke="#A67A42" strokeWidth="3" fill="none" />
    </svg>
  );
}
