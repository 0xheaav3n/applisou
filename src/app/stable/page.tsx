"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { WORLDS } from "@/content";
import { Companion, ItemThumb } from "@/components/Companion";
import { Sheet } from "@/components/ui/Sheet";
import { LookEditor } from "@/components/LookEditor";
import { Icon } from "@/components/ui/Icon";
import { Button, Kicker, LinkButton, PageHeader, ProgressBar, cx } from "@/components/ui/primitives";
import { useAmbience, type DayPhase } from "@/lib/ambience";
import { HangingRosette, Rosette, ROSETTES } from "@/components/rewards/Rosette";
import { ITEM_BY_ID, companionStage, itemAvailability, levelInfo } from "@/lib/engine/gamification";
import { useAppState } from "@/lib/state/store";

/**
 * Come Back's stall at the stable. Each stop of the journey brings back a souvenir (won by
 * passing that stop's final exam) which takes its place on the wall, the shelf or the straw.
 */

/** Where each souvenir hangs, in % of the scene, in journey order. */
const SLOTS = [
  { x: 14, y: 14 },
  { x: 86, y: 14 },
  { x: 34, y: 41.4 },
  { x: 50, y: 41.4 },
  { x: 66, y: 41.4 },
  { x: 14, y: 37 },
  { x: 86, y: 37 },
  { x: 12, y: 51.5 },
  { x: 88, y: 51.5 },
  { x: 12, y: 66 },
  { x: 88, y: 66 },
];

export default function StablePage() {
  const s = useAppState();
  const ambience = useAmbience();
  const [open, setOpen] = useState<number | null>(null);
  const [looking, setLooking] = useState(false);
  if (!s) return null;
  const stage = companionStage(levelInfo(s.xp).level);
  const items = WORLDS.map((w) => {
    const item = ITEM_BY_ID[w.souvenir];
    return { w, item, owned: item ? itemAvailability(item, s).owned : false };
  });
  const got = items.filter((x) => x.owned).length;
  const sel = open === null ? null : items[open];
  const night = ambience.phase === "night";
  const best = Math.max(s.streak.best, s.streak.current);
  const won = ROSETTES.filter((r) => best >= r.days);

  return (
    <div className="pb-8">
      <PageHeader title={`Le box de ${s.profile.companionName}`} subtitle="À l'écurie, entre deux étapes" back="/profile" />
      <div className="px-5">
        <div className="relative mx-auto aspect-[360/440] w-full max-w-[420px] overflow-hidden rounded-[var(--radius-sheet)] border-2 border-[#7b4a28] shadow-[0_6px_0_#5e3820,0_18px_30px_-14px_rgba(60,30,10,0.5)]">
          <StableArt phase={ambience.phase} />
          {/* the shelf under the window */}
          <div className="absolute left-[27%] right-[27%] top-[47%] h-[2.4%] rounded-sm bg-[#7b4a28] shadow-[0_4px_0_#5e3820]" aria-hidden />
          {/* flots (rosettes) won with the streak of days, pinned under the shelf */}
          <div className="pointer-events-none absolute left-1/2 top-[48.6%] flex -translate-x-1/2 gap-[3%]" aria-hidden>
            {won.map((r, i) => (
              <HangingRosette key={r.days} r={r} delay={0.5 + i * 0.15} />
            ))}
          </div>
          {night && <NightLantern />}
          <motion.div className="absolute bottom-[3%] left-1/2 -translate-x-1/2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
            <Companion size={176} stage={stage} mood={night ? "sleepy" : "happy"} equipped={s.inventory.equipped} label={night ? `${s.profile.companionName} dort` : s.profile.companionName} />
            {night && (
              <span className="pointer-events-none absolute left-[64%] top-[2%] font-display font-bold text-[#fff3d6] drop-shadow-[0_1px_5px_rgba(0,0,0,0.85)]" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <span key={i} className="zzz absolute" style={{ animationDelay: `${i}s`, fontSize: 16 + i * 5, left: i * 9, top: -i * 12 }}>
                    z
                  </span>
                ))}
              </span>
            )}
          </motion.div>
          {items.map((x, i) => {
            const p = SLOTS[i];
            if (!p || !x.item) return null;
            return (
              <motion.button
                key={x.w.id}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={x.owned ? `${x.item.name}, souvenir de ${x.w.region}` : `Souvenir de l'étape ${x.w.index} : pas encore rapporté`}
                className={cx(
                  "absolute grid aspect-square w-[14.5%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px]",
                  x.owned ? "border-[#e0b25a] bg-[#fff6e3] shadow-[0_3px_0_#8a5a2b]" : "border-dashed border-[#f3dcb4]/60 bg-black/10",
                )}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.15 + i * 0.05 }}
                whileTap={{ scale: 0.9 }}
              >
                {x.owned ? <ItemThumb slot={x.item.slot} id={x.item.id} size={46} /> : <span className="text-[15px] font-black text-[#fbe8c6]/80">{x.w.index}</span>}
              </motion.button>
            );
          })}
        </div>

        <Button variant="secondary" full icon="heart" className="mt-4" onClick={() => setLooking(true)}>
          Le faire ressembler au vrai {s.profile.companionName}
        </Button>
        <LinkButton href="/garden" variant="secondary" full icon="leaf" className="mt-3">
          Son potager de carottes
        </LinkButton>
        <LookEditor open={looking} onClose={() => setLooking(false)} look={s.profile.look} stage={stage} name={s.profile.companionName} />

        <div className="mt-5 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4 shadow-[0_3px_0_var(--color-line)]">
          <div className="flex items-baseline justify-between">
            <p className="text-[16px] font-extrabold">Flots de concours</p>
            <p className="tabular text-[15px] font-black text-sun-ink">
              {won.length}/{ROSETTES.length}
            </p>
          </div>
          <ul className="mt-3 grid grid-cols-4 gap-2">
            {ROSETTES.map((r) => {
              const ok = best >= r.days;
              return (
                <li key={r.days} className="flex flex-col items-center text-center">
                  <Rosette r={r} won={ok} size={44} label={`${r.name} : ${ok ? "gagné" : "pas encore gagné"}`} />
                  <span className={cx("mt-1 text-[12px] font-bold leading-tight", ok ? "text-ink" : "text-muted")}>{r.place}</span>
                  <span className="text-[11.5px] leading-tight text-muted">{r.days} jours</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[13.5px] leading-snug text-muted">
            Un flot par série de jours d&apos;affilée où tu as appris quelque chose. Ta meilleure série : {best} {best > 1 ? "jours" : "jour"}. Les flots gagnés sont épinglés dans le box.
          </p>
        </div>

        <div className="mt-4 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4 shadow-[0_3px_0_var(--color-line)]">
          <div className="flex items-baseline justify-between">
            <p className="text-[16px] font-extrabold">Souvenirs rapportés</p>
            <p className="tabular text-[15px] font-black text-sun-ink">
              {got}/{items.length}
            </p>
          </div>
          <ProgressBar value={got / items.length} color="bg-sun" className="mt-2 h-3" label="Souvenirs rapportés" />
          <p className="mt-2.5 text-[13.5px] leading-snug text-muted">Chaque examen final d&apos;étape réussi rapporte un souvenir, qui vient décorer le box. Touche une place pour voir ce qui l&apos;attend.</p>
        </div>
      </div>

      <Sheet open={!!sel} onClose={() => setOpen(null)} title={sel?.owned ? sel.item?.name : `Étape ${sel?.w.index} : ${sel?.w.region}`}>
        {sel?.item && (
          <div className="flex flex-col items-center pb-2 text-center">
            <div className={cx("grid h-32 w-32 place-items-center rounded-full border-4", sel.owned ? "border-[#e0b25a] bg-[#fff6e3]" : "border-dashed border-line bg-cream-2")}>
              {sel.owned ? <ItemThumb slot={sel.item.slot} id={sel.item.id} size={96} /> : <Icon name="lock" size={36} className="text-faint" />}
            </div>
            <Kicker tone="orange" className="mt-4">
              Souvenir de l&apos;étape {sel.w.index} · {sel.w.region}
            </Kicker>
            <p className="mt-2 text-[15px] leading-snug text-ink/85">{sel.owned ? sel.item.description : `À rapporter en réussissant l'examen final de l'étape ${sel.w.index}, ${sel.w.boss.name}.`}</p>
            {sel.owned && (
              <LinkButton href="/collection" variant="secondary" className="mt-5" icon="hat">
                Le faire porter
              </LinkButton>
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
}

const SKY: Record<DayPhase, [string, string]> = {
  dawn: ["#f7b9a1", "#ffe3c2"],
  day: ["#8fc6ea", "#d6ecf8"],
  dusk: ["#e9805a", "#f6c27e"],
  night: ["#1b2550", "#34407a"],
};

/** The stall itself: plank walls, a window on the outside world, straw, a hay rack and a bucket. */
function StableArt({ phase }: { phase: DayPhase }) {
  const [top, bottom] = SKY[phase];
  const night = phase === "night";
  return (
    <svg viewBox="0 0 360 440" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b47a4a" />
          <stop offset="1" stopColor="#9b6339" />
        </linearGradient>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <linearGradient id="st-straw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcb45c" />
          <stop offset="1" stopColor="#efd07c" />
        </linearGradient>
        <radialGradient id="st-light" cx="0.5" cy="0.2" r="0.7">
          <stop offset="0" stopColor={night ? "#ffd98a" : "#fff3d6"} stopOpacity={night ? 0.28 : 0.35} />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* plank wall */}
      <rect width="360" height="320" fill="url(#st-wall)" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={i * 30} y="0" width="2.5" height="320" fill="#86522c" opacity="0.7" />
          <rect x={i * 30 + 3} y="0" width="1.5" height="320" fill="#d39a66" opacity="0.35" />
          <circle cx={i * 30 + 15} cy={60 + ((i * 53) % 200)} r="1.8" fill="#86522c" opacity="0.6" />
        </g>
      ))}
      {/* beam */}
      <rect width="360" height="20" fill="#7b4a28" />
      <rect y="20" width="360" height="5" fill="#5e3820" opacity="0.6" />
      {/* window */}
      <path d="M128 134 V62 Q180 22 232 62 V134 Z" fill="url(#st-sky)" />
      {night ? (
        <g fill="#fff">
          <circle cx="206" cy="66" r="9" fill="#f8efc8" />
          <circle cx="210" cy="63" r="8" fill={top} />
          {[
            [150, 70],
            [170, 52],
            [190, 90],
            [216, 104],
            [146, 108],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" className="star-dot" />
          ))}
        </g>
      ) : (
        <g>
          <circle cx="206" cy="70" r="10" fill={phase === "day" ? "#fff6c9" : "#ffe1a0"} opacity="0.9" />
          <path d="M140 98 q8 -10 18 -4 q6 -8 16 -2 q10 0 10 8 h-44 Z" fill="#fff" opacity="0.85" />
        </g>
      )}
      {/* far fields through the window */}
      <path d="M128 120 Q160 108 190 116 T232 112 V134 H128 Z" fill={night ? "#25334a" : "#7fae6a"} />
      <path d="M128 62 Q180 22 232 62 V134 H128 Z" fill="none" stroke="#6d4123" strokeWidth="8" strokeLinejoin="round" />
      <path d="M180 38 V134 M128 92 H232" stroke="#6d4123" strokeWidth="5" />
      <rect x="120" y="132" width="120" height="9" rx="2" fill="#6d4123" />
      {/* warm light falling from the window */}
      <rect width="360" height="440" fill="url(#st-light)" />
      {/* hay rack, low on the left wall */}
      <path d="M46 250 L78 250 L72 284 L52 284 Z" fill="#7b4a28" />
      <path d="M44 252 q8 -16 18 -6 q6 -14 16 -2 q6 -8 4 6 Z" fill="#e3bd5e" />
      <path d="M52 250 l2 -10 M62 250 l-1 -12 M70 250 l2 -9" stroke="#c49a3c" strokeWidth="2" strokeLinecap="round" />
      {/* horseshoe for luck, low on the right wall */}
      <path d="M292 236 a9 10 0 1 0 18 0" fill="none" stroke="#c9c2b4" strokeWidth="5" strokeLinecap="round" />
      <circle cx="301" cy="231" r="1.6" fill="#6d4123" />
      {/* baseboard and straw */}
      <rect y="314" width="360" height="10" fill="#6d4123" />
      <rect y="322" width="360" height="118" fill="url(#st-straw)" />
      {Array.from({ length: 70 }, (_, i) => {
        const x = (i * 97) % 360;
        const y = 330 + ((i * 37) % 104);
        const a = ((i * 41) % 60) - 30;
        return <path key={i} d={`M${x} ${y} l${Math.cos((a * Math.PI) / 180) * 14} ${Math.sin((a * Math.PI) / 180) * 5}`} stroke={i % 3 ? "#c99a3e" : "#f7e2a2"} strokeWidth="1.8" strokeLinecap="round" />;
      })}
      {/* water bucket */}
      <g transform="translate(286 360)">
        <path d="M0 0 H34 L30 34 H4 Z" fill="#8d9aa6" />
        <rect x="-2" y="-3" width="38" height="6" rx="3" fill="#6f7c88" />
        <path d="M2 -2 Q17 -22 32 -2" fill="none" stroke="#6f7c88" strokeWidth="2.5" />
        <ellipse cx="17" cy="0" rx="15" ry="2.5" fill="#7cc3e6" />
        <rect x="0" y="12" width="34" height="3" fill="#6f7c88" />
      </g>
      {/* a pile of hay on the floor */}
      <path d="M30 420 q10 -34 40 -30 q26 -10 40 14 q10 8 6 16 Z" fill="#e8c467" />
      <path d="M44 404 l6 -10 M62 398 l2 -12 M84 400 l6 -9 M98 408 l8 -7" stroke="#c99a3e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** At night the stall goes dark and a lantern glows on its hook while Come Back sleeps. */
function NightLantern() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 71% 12%, rgba(255,214,130,0.42), rgba(255,190,100,0.1) 24%, rgba(14,18,38,0.5) 62%, rgba(10,12,28,0.62))" }} aria-hidden />
      <svg viewBox="0 0 40 70" className="pointer-events-none absolute left-[67%] top-[1.5%] w-[8%]" aria-hidden>
        <path d="M20 0V10M12 10H28" stroke="#3a3330" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="20" cy="36" r="20" fill="#ffd98a" opacity="0.35" className="lantern-glow" />
        <path d="M11 14H29L27 52H13Z" fill="#2f2a26" />
        <rect x="14.5" y="18" width="11" height="30" rx="2" fill="#ffd98a" />
        <path d="M20 26c-2.4 3-2.4 6.4 0 9 2.4-2.6 2.4-6 0-9Z" fill="#fff6d8" />
        <path d="M9 53H31" stroke="#2f2a26" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
    </>
  );
}
