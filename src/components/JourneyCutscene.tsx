"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { shortPlace } from "@/content";
import type { World } from "@/content/schema";
import { Companion } from "./Companion";
import { FerryVoyage } from "./journey/FerryVoyage";
import { WorldScene } from "./WorldScene";
import { Button } from "./ui/primitives";
import { cue, playAmbience } from "@/lib/audio/ambient";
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
      cue("hooves");
      const t = window.setTimeout(() => setPhase("travel"), 2700);
      return () => window.clearTimeout(t);
    }
    if (phase === "travel") {
      if (mode === "ferry") {
        cue("horn");
        cue("waves");
        window.setTimeout(() => cue("gull"), 1600);
      } else cue(mode === "train" ? "train" : "plane");
      const t = window.setTimeout(() => {
        setBright(mode === "ferry");
        setPhase("arrive");
      }, 4300);
      return () => window.clearTimeout(t);
    }
    playAmbience(to.id);
  }, [phase, mode, to.id]);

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
            <motion.div key="travel" className="relative flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: mode === "ferry" ? 0 : 0.5 } }}>
              {mode === "ferry" ? <FerryVoyage stage={stage} equipped={equipped} flashAt={2.85} /> : <TravelStrip mode={mode} stage={stage} equipped={equipped} />}
              {mode === "ferry" && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#16202e] from-30% via-[#16202e]/80 to-transparent" />}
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

/** The leg itself: the landscape scrolls behind the vehicle, Come Back looks out. */
function TravelStrip({ mode, stage, equipped }: { mode: Mode; stage: CompanionStage; equipped?: Record<string, string> }) {
  const sky = mode === "plane" ? ["#5D8FC4", "#BFD9EE"] : mode === "train" ? ["#9CC8DE", "#F3E3C0"] : ["#86B9D6", "#E8EEE6"];
  return (
    <div className="absolute inset-x-0 top-0 h-[68%]">
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="ts-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} />
            <stop offset="1" stopColor={sky[1]} />
          </linearGradient>
          <linearGradient id="ts-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4F8FAE" />
            <stop offset="1" stopColor="#24546E" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#ts-sky)" />
        {/* clouds drift past (faster in the plane) */}
        <g className={mode === "plane" ? "ts-scroll-fast" : "ts-scroll-slow"}>
          {[20, 120, 220, 340, 440, 540].map((x, i) => (
            <g key={x} transform={`translate(${x} ${mode === "plane" ? 40 + (i % 3) * 50 : 30 + (i % 2) * 18})`} opacity="0.9">
              <ellipse cx="0" cy="0" rx="26" ry="9" fill="#FFFDF8" />
              <ellipse cx="12" cy="-6" rx="14" ry="9" fill="#FFFDF8" />
            </g>
          ))}
        </g>
        {mode === "ferry" && (
          <>
            <path d="M0 150 Q40 144 80 150 T160 150 T240 150 T320 150 V240 H0Z" fill="url(#ts-sea)" />
            <g className="ts-scroll-mid" stroke="#CFE8F0" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <path key={i} d={`M${i * 80 + 10} ${170 + (i % 3) * 18} q10 -4 20 0`} />
              ))}
            </g>
            <g transform="translate(70 104)">
            <g className="ts-bob">
              <path d="M0 46 h180 l-18 24 H16 Z" fill="#2E3B48" />
              <rect x="10" y="40" width="166" height="8" fill="#C6453A" />
              <rect x="30" y="16" width="120" height="26" rx="3" fill="#F6F1E6" />
              {[40, 58, 76, 94, 112, 130].map((x) => (
                <rect key={x} x={x} y="23" width="10" height="7" rx="1.5" fill="#7FA8C0" />
              ))}
              <rect x="70" y="2" width="16" height="16" fill="#C6453A" />
              <rect x="70" y="2" width="16" height="4" fill="#2E3B48" />
            </g>
            </g>
          </>
        )}
        {mode === "train" && (
          <>
            <g className="ts-scroll-slow">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M${i * 120 - 20} 160 q60 -50 120 0Z`} fill={i % 2 ? "#7FAE6E" : "#95C07F"} />
              ))}
            </g>
            <rect y="158" width="320" height="82" fill="#6E9F5C" />
            <rect y="186" width="320" height="6" fill="#8B7B66" />
            <g className="ts-scroll-fast" stroke="#5E4E3A" strokeWidth="3">
              {Array.from({ length: 24 }, (_, i) => (
                <path key={i} d={`M${i * 28} 184v10`} />
              ))}
            </g>
            <g transform="translate(47 120)">
            <g className="ts-rattle">
              <rect x="0" y="10" width="110" height="52" rx="10" fill="#2B7A4B" />
              <rect x="116" y="14" width="110" height="48" rx="8" fill="#2B7A4B" />
              <rect x="0" y="30" width="226" height="5" fill="#F4B73C" />
              {[14, 40, 66, 130, 156, 182].map((x) => (
                <rect key={x} x={x} y="16" width="18" height="12" rx="2" fill="#CFE6EF" />
              ))}
              {[18, 90, 134, 206].map((x) => (
                <circle key={x} cx={x} cy="64" r="7" fill="#2A2925" />
              ))}
            </g>
            </g>
          </>
        )}
        {mode === "plane" && (
          <g transform="translate(58 100)">
          <g className="ts-bob">
            <path d="M0 30 Q10 14 40 14 H170 Q196 14 204 30 Q196 44 170 44 H40 Q10 44 0 30Z" fill="#F6F1E6" />
            <path d="M80 30 L120 -10 H136 L112 30Z" fill="#D9D2C3" />
            <path d="M80 34 L120 74 H136 L112 34Z" fill="#C9C1B0" />
            <path d="M176 16 L196 -8 H206 L198 22Z" fill="#C6453A" />
            {[40, 56, 72, 120, 136, 152].map((x) => (
              <circle key={x} cx={x} cy="26" r="4" fill="#7FA8C0" />
            ))}
          </g>
          </g>
        )}
      </svg>
      <div className="absolute inset-x-0 -bottom-px h-1/3 bg-gradient-to-t from-[#16202e] to-transparent" />
      {/* Come Back on deck, on the roof of the carriage or at the plane's window */}
      <motion.div
        className={`absolute left-1/2 -translate-x-1/2 ${mode === "ferry" ? "bottom-[38%]" : mode === "train" ? "bottom-[44.5%]" : "bottom-[50%]"}`}
        animate={{ y: mode === "train" ? [0, -2, 0] : [0, -5, 0], rotate: mode === "ferry" ? [-2, 2, -2] : 0 }}
        transition={{ duration: mode === "train" ? 0.4 : 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Companion size={96} stage={stage} equipped={equipped} mood="happy" />
      </motion.div>
    </div>
  );
}
