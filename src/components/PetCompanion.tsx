"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { sfx } from "@/lib/audio/sfx";
import type { CompanionStage } from "@/lib/engine/gamification";
import { Companion } from "./Companion";

/** Come Back on the home poster: tap him and he jumps and says something (simple English). */
export function PetCompanion({ stage, equipped, name, learner, bubble, celebrate, asleep = false }: { stage: CompanionStage; equipped: Record<string, string>; name: string; learner: string; bubble: string; celebrate: boolean; asleep?: boolean }) {
  const lines = [`Hi ${learner || "there"}!`, "Neigh! Let's go!", "I love carrots!", "Ready for a lesson?", "You're doing great!", "One more word?"];
  const [say, setSay] = useState<string | null>(null);
  const [jump, setJump] = useState(0);
  const n = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const tap = () => {
    setSay(lines[n.current++ % lines.length]);
    setJump((j) => j + 1);
    sfx("tap");
    haptic("light");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSay(null), 2600);
  };
  const text = say ?? bubble;
  return (
    <>
      <motion.button
        type="button"
        onClick={tap}
        aria-label={`Caresser ${name}`}
        className="absolute bottom-6 right-1"
        initial={{ opacity: 0, y: 26, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.75 }}
      >
        <motion.span key={jump} className="block" animate={jump ? { y: [0, -22, 0, -8, 0], rotate: [0, -4, 3, 0] } : undefined} transition={{ duration: 0.7, ease: "easeOut" }}>
          <Companion size={138} stage={stage} mood={say || celebrate ? "cheer" : asleep ? "sleepy" : "happy"} equipped={equipped} className="drop-shadow-[0_10px_12px_rgba(0,0,0,0.3)]" label={name} />
        </motion.span>
        {asleep && !say && !celebrate && (
          <span className="pointer-events-none absolute left-[58%] top-2 font-display font-bold text-paper drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="zzz absolute" style={{ animationDelay: `${i}s`, fontSize: 18 + i * 5, left: i * 9, top: -i * 12 }}>
                z
              </span>
            ))}
          </span>
        )}
      </motion.button>
      <AnimatePresence mode="wait">
        <motion.p
          key={text}
          aria-live="polite"
          className="pointer-events-none absolute right-4 top-[84px] max-w-[190px] rounded-2xl border-2 border-line bg-paper px-3.5 py-2.5 text-[14px] font-bold leading-snug text-ink shadow-[0_3px_0_var(--color-line)]"
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 4 }}
          transition={{ type: "spring", stiffness: 380, damping: 20, delay: say ? 0 : 1.1 }}
          style={{ transformOrigin: "80% 100%" }}
        >
          {text}
          <span className="absolute -bottom-[8px] right-12 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-line bg-paper" aria-hidden />
        </motion.p>
      </AnimatePresence>
    </>
  );
}
