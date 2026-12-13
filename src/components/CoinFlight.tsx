"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { CoinFlightDetail } from "@/lib/fx";

type Burst = CoinFlightDetail & { id: number; tx: number; ty: number };

/** Coins fly from where they were won to the coin counter (or the top corner), which then pulses. */
export function CoinFlight() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<CoinFlightDetail>).detail;
      const target = Array.from(document.querySelectorAll<HTMLElement>("[data-coin-target]")).find((el) => el.getBoundingClientRect().width > 0);
      const r = target?.getBoundingClientRect();
      const tx = r ? r.left + 20 : window.innerWidth - 56;
      const ty = r ? r.top + r.height / 2 : 36;
      const id = Date.now() + Math.random();
      setBursts((b) => [...b, { ...d, id, tx, ty }]);
      window.setTimeout(() => {
        if (target) {
          target.classList.remove("bump");
          void target.offsetWidth; // restart the animation
          target.classList.add("bump");
        }
      }, 900);
      window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1700);
    };
    window.addEventListener("eo:coins", on);
    return () => window.removeEventListener("eo:coins", on);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]" aria-hidden>
      <AnimatePresence>
        {bursts.map((b) => {
          const n = Math.min(10, Math.max(4, Math.round(b.amount / 5)));
          return (
            <div key={b.id}>
              {Array.from({ length: reduce ? 1 : n }, (_, i) => {
                const a = (i / n) * Math.PI * 2;
                const spread = 34 + (i % 3) * 10;
                return (
                  <motion.span
                    key={i}
                    className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-sun-edge bg-sun text-[11px] font-black text-sun-ink shadow-[0_2px_0_var(--color-sun-edge)]"
                    initial={{ x: b.x - 12, y: b.y - 12, scale: 0.4, opacity: 0 }}
                    animate={{
                      x: [b.x - 12, b.x - 12 + Math.cos(a) * spread, b.tx - 12],
                      y: [b.y - 12, b.y - 12 + Math.sin(a) * spread, b.ty - 12],
                      scale: [0.4, 1.1, 0.7],
                      opacity: [0, 1, 1],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.95, delay: i * 0.045, times: [0, 0.35, 1], ease: "easeInOut" }}
                  >
                    $
                  </motion.span>
                );
              })}
              <motion.span
                className="absolute left-0 top-0 rounded-full bg-paper px-2.5 py-1 text-[15px] font-black text-sun-ink shadow-[0_3px_0_var(--color-line)]"
                initial={{ x: b.x - 24, y: b.y - 20, opacity: 0, scale: 0.6 }}
                animate={{ y: b.y - 64, opacity: [0, 1, 1, 0], scale: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                +{b.amount}
              </motion.span>
            </div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
