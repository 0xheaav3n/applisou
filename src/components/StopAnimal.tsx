"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { speak } from "@/lib/audio/speech";
import { haptic } from "@/lib/haptics";

/**
 * A small animal hiding in each stop's landscape. Touch it: it hops, says its English name
 * out loud and shows the French word. Only real, typical animals of the place.
 */

const INK = "#3b2f2a";

type Animal = { en: string; fr: string; art: ReactNode };

const ANIMALS: Record<string, Animal> = {
  bretagne: {
    en: "a hedgehog",
    fr: "un hérisson",
    art: (
      <>
        <path d="M8 48c0-15 11-26 25-26 12 0 21 9 22 21l-47 5Z" fill="#7d5a3a" />
        {[12, 18, 24, 30, 36, 42].map((x, i) => (
          <path key={x} d={`M${x} ${38 - (i % 2) * 3 - (i > 1 && i < 5 ? 6 : 0)}l3.5 -9 3.5 9`} fill="#5e4229" />
        ))}
        <path d="M40 36c8-1 16 4 19 11l-19 3Z" fill="#f0d9b5" />
        <circle cx="59.5" cy="47" r="2.4" fill={INK} />
        <circle cx="49" cy="41" r="1.8" fill={INK} />
        <circle cx="49.6" cy="40.4" r="0.6" fill="#fff" />
        <path d="M16 50v4M30 50v4M42 50v4" stroke="#5e4229" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  gilford: {
    en: "a swan",
    fr: "un cygne",
    art: (
      <>
        <path d="M8 50h50" stroke="#7fb6c9" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M12 46c0-8 8-12 18-12 6 0 10 2 12 4 4-6 2-14-2-18-3-3-1-8 3-8 5 0 7 5 5 10-2 6-2 12 2 18 2 3 0 6-4 6H16c-2 0-4 0-4 0Z" fill="#fbfaf5" stroke="#c9c3b4" strokeWidth="1.2" />
        <path d="M45 13l7 2-6 2Z" fill="#e8742a" />
        <circle cx="44.5" cy="12.5" r="1.4" fill={INK} />
        <path d="M18 40c6-3 14-3 20 0" stroke="#dcd6c6" strokeWidth="1.4" fill="none" />
      </>
    ),
  },
  belfast: {
    en: "a seal",
    fr: "un phoque",
    art: (
      <>
        <path d="M8 50c4-14 18-22 32-22 10 0 16 6 16 12 0 7-6 11-14 11H14c-4 0-6-0-6-1Z" fill="#8e98a2" />
        <path d="M14 51c-6 0-8-4-6-6l6 2Z" fill="#7b858f" />
        <path d="M30 50c2-5 6-6 8-4" stroke="#6f7983" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="46" cy="36" r="2.2" fill={INK} />
        <circle cx="53" cy="37" r="2.2" fill={INK} />
        <ellipse cx="51" cy="42" rx="3" ry="2" fill="#5d666f" />
        <path d="M54 43l7-1M54 44l7 2" stroke="#5d666f" strokeWidth="0.9" />
      </>
    ),
  },
  w1: {
    en: "a sheep",
    fr: "un mouton",
    art: (
      <>
        <path d="M20 46v8M28 46v8M38 46v8M44 46v8" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {[
          [18, 36], [26, 31], [35, 30], [43, 34], [22, 43], [32, 42], [42, 42],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" fill="#f8f5ec" stroke="#d8d1c0" strokeWidth="1" />
        ))}
        <ellipse cx="52" cy="34" rx="6" ry="7.5" fill="#2f2a2a" />
        <path d="M47 29l-4-3M57 29l4-3" stroke="#2f2a2a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="33" r="1.2" fill="#fff" />
        <circle cx="55" cy="33" r="1.2" fill="#fff" />
      </>
    ),
  },
  cork: {
    en: "a cow",
    fr: "une vache",
    art: (
      <>
        <path d="M14 44v10M22 44v10M38 44v10M46 44v10" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="10" y="26" width="40" height="22" rx="9" fill="#fbfaf5" stroke="#cfc8b8" strokeWidth="1" />
        <path d="M16 28c4 0 8 4 6 9-2 4-8 3-10-1Zm18 2c5-2 9 2 8 6-2 4-8 4-9 0Z" fill="#2f2a2a" />
        <rect x="44" y="20" width="14" height="18" rx="6" fill="#fbfaf5" stroke="#cfc8b8" strokeWidth="1" />
        <rect x="45" y="31" width="13" height="8" rx="4" fill="#f0b4a8" />
        <path d="M45 21l-3-4M57 21l3-4" stroke="#d9c08a" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="48.5" cy="26" r="1.3" fill={INK} />
        <circle cx="54.5" cy="26" r="1.3" fill={INK} />
        <path d="M10 32c-4 2-5 8-3 11" stroke="#cfc8b8" strokeWidth="1.8" fill="none" />
      </>
    ),
  },
  wales: {
    en: "a puffin",
    fr: "un macareux",
    art: (
      <>
        <path d="M26 54h6M36 54h6" stroke="#e8742a" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 40c0-14 8-24 18-24s16 8 16 20c0 10-6 18-16 18S20 50 20 40Z" fill="#2a2a30" />
        <path d="M30 40c0-6 4-10 8-10s8 4 8 10c0 8-3 12-8 12s-8-4-8-12Z" fill="#fbfaf5" />
        <path d="M30 26c2-4 6-6 10-6 4 0 8 3 9 7l-6 3h-8Z" fill="#e9e6dc" />
        <path d="M48 26l10 3-10 5Z" fill="#e8742a" />
        <path d="M48 26l4 1.2v5L48 34Z" fill="#f4c542" />
        <circle cx="42" cy="27" r="1.6" fill={INK} />
      </>
    ),
  },
  w2: {
    en: "a chough",
    fr: "un crave à bec rouge",
    art: (
      <>
        <path d="M30 50l-2 6M36 50l1 6" stroke="#d63a2f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M12 40c6-10 16-16 26-16 8 0 14 5 14 12 0 8-8 14-18 14-8 0-16-4-22-10Z" fill="#23232a" />
        <path d="M14 40l-8 4 9-1Z" fill="#23232a" />
        <path d="M50 32c4 0 8 2 10 6-3-1-6-1-10 1Z" fill="#d63a2f" />
        <circle cx="45" cy="31" r="1.5" fill="#fbfaf5" />
        <path d="M22 38c6-4 12-4 16 0" stroke="#3a3a46" strokeWidth="1.6" fill="none" />
      </>
    ),
  },
  w3: {
    en: "a squirrel",
    fr: "un écureuil",
    art: (
      <>
        <path d="M18 52c-10-6-10-22-2-30 6-6 14-2 12 6-2 6-6 8-4 16Z" fill="#8f8f96" />
        <path d="M24 52c0-12 6-20 14-20s10 8 10 14c0 4-2 6-4 6Z" fill="#a4a4ab" />
        <circle cx="44" cy="28" r="8" fill="#a4a4ab" />
        <path d="M40 21l1-5 3 4" fill="#a4a4ab" />
        <circle cx="47" cy="27" r="1.5" fill={INK} />
        <circle cx="51.5" cy="30" r="1.1" fill={INK} />
        <ellipse cx="44" cy="42" rx="4" ry="4.5" fill="#b07a3c" />
        <path d="M40.5 39h7" stroke="#7a5228" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  scotland: {
    en: "a stag",
    fr: "un cerf",
    art: (
      <>
        <path d="M18 42v12M24 42v12M38 42v12M44 42v12" stroke="#5a3a24" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="30" width="34" height="16" rx="8" fill="#9a5f34" />
        <path d="M42 32l6-12h8l-2 14Z" fill="#9a5f34" />
        <path d="M48 20c-3-6-3-10 0-14M48 14l-4-3M48 10l3-4M56 20c3-6 4-10 2-14M57 13l4-3M57 9l-2-4" stroke="#d9c08a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="53" cy="24" r="1.4" fill={INK} />
        <ellipse cx="55" cy="31" rx="2.2" ry="1.6" fill="#3b2a20" />
        <path d="M14 34c-3 0-4 3-3 5" stroke="#9a5f34" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  w4: {
    en: "a pelican",
    fr: "un pélican",
    art: (
      <>
        <path d="M24 54v-6M30 54v-6" stroke="#5a4a3a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M12 38c4-10 14-14 22-12 6 2 8 8 6 14-2 6-10 10-18 8-6-1-10-4-10-10Z" fill="#8a8070" />
        <path d="M34 28c0-8 2-14 6-16 4-1 7 2 6 6-1 3-4 4-4 8v6Z" fill="#fbf3dc" />
        <path d="M44 14c6 0 14 2 18 6-6 0-12 1-16 2Z" fill="#c9a35a" />
        <path d="M44 22c4 0 10-1 16-2-2 5-8 8-14 8Z" fill="#b98a4a" />
        <circle cx="42" cy="15" r="1.3" fill={INK} />
        <path d="M16 36c6-3 12-3 18 0" stroke="#6e6556" strokeWidth="1.6" fill="none" />
      </>
    ),
  },
  w5: {
    en: "a sea lion",
    fr: "une otarie",
    art: (
      <>
        <path d="M14 54c0-14 6-26 14-32 6-4 10-4 12 0 2 3 0 8-2 12-2 6-2 12 0 20Z" fill="#7a5a3e" />
        <path d="M14 54h28l4 0c-2-4-6-6-10-6" fill="#6a4c33" />
        <path d="M36 22c2-6 8-8 12-6 3 2 2 6-2 7Z" fill="#7a5a3e" />
        <circle cx="40" cy="19" r="1.4" fill={INK} />
        <ellipse cx="48" cy="20" rx="1.6" ry="1.2" fill={INK} />
        <path d="M46 22l6 1M46 23l5 3" stroke="#4a3626" strokeWidth="0.8" />
        <path d="M30 44c-4 2-8 6-8 10" stroke="#6a4c33" strokeWidth="3.4" strokeLinecap="round" />
      </>
    ),
  },
};

export function StopAnimal({ worldId, className }: { worldId: string; className?: string }) {
  const a = ANIMALS[worldId];
  const reduce = useReducedMotion();
  const [hop, setHop] = useState(0);
  const [said, setSaid] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  if (!a) return null;
  const name = a.en.charAt(0).toUpperCase() + a.en.slice(1);
  const tap = () => {
    setHop((h) => h + 1);
    setSaid(true);
    haptic("light");
    void speak(`${name}!`).catch(() => {});
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaid(false), 2800);
  };
  return (
    <div className={className}>
      <button type="button" onClick={tap} aria-label={`Un animal se cache ici : ${a.fr}. Touche-le pour entendre son nom en anglais.`} className="relative block h-14 w-14">
        {hop === 0 && !reduce && <span className="absolute inset-1 animate-[ping-soft_2.4s_ease-out_3] rounded-full bg-white/40" aria-hidden />}
        <motion.svg
          key={hop}
          viewBox="0 0 64 64"
          className="relative h-full w-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
          aria-hidden
          style={{ transformOrigin: "50% 90%" }}
          animate={hop && !reduce ? { y: [0, -14, 0, -4, 0], scaleY: [1, 1.06, 0.94, 1, 1] } : undefined}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          {a.art}
        </motion.svg>
      </button>
      <AnimatePresence>
        {said && (
          <motion.p
            role="status"
            className="pointer-events-none absolute right-full top-2 mr-1 w-max rounded-xl border-2 border-line bg-paper px-2.5 py-1.5 text-[13px] font-bold leading-tight text-ink shadow-[0_2px_0_var(--color-line)]"
            initial={{ opacity: 0, x: 6, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 4 }}
            style={{ transformOrigin: "100% 50%" }}
          >
            {name}!<span className="ml-1.5 font-semibold text-muted">{a.fr}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
