"use client";

import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * A travel notebook whose pages turn: swipe, or use the two buttons. The turn is a 2D fold
 * around the spine (scaleX and a shadow), so it stays light and works with reduced motion.
 */
export function FlipBook({ pages, label }: { pages: ReactNode[]; label: string }) {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{ from: number; dir: 1 | -1 } | null>(null);
  const last = pages.length - 1;

  const go = (dir: 1 | -1) => {
    const to = page + dir;
    if (to < 0 || to > last || turn) return;
    if (reduce) return setPage(to);
    setTurn({ from: page, dir });
    setPage(to);
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 50 || info.velocity.x > 400) go(-1);
  };

  // forward: the old page folds away to the left over the new one;
  // backward: the earlier page unfolds from the spine over the current one
  const base = turn ? (turn.dir === 1 ? page : turn.from) : page;
  const flap = turn ? (turn.dir === 1 ? turn.from : page) : null;

  return (
    <section aria-label={label} aria-roledescription="carnet">
      <div className="relative mx-auto max-w-[420px]">
        {/* the spine and the stacked page edges */}
        <div className="absolute -left-1.5 bottom-1 top-1 w-3 rounded-l-md bg-[#8a5a2b] shadow-[inset_-2px_0_0_rgba(0,0,0,0.25)]" aria-hidden />
        <div className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-r-[14px] bg-[#e9dcc0]" aria-hidden />
        <div className="absolute inset-0 translate-x-[2.5px] translate-y-[2.5px] rounded-r-[14px] bg-[#f1e6cd]" aria-hidden />
        <motion.div className="relative touch-pan-y" drag={reduce ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.12} onDragEnd={onDragEnd}>
          <Page n={base} total={pages.length}>
            {pages[base]}
          </Page>
          {flap !== null && turn && (
            <motion.div
              key={`${turn.from}-${turn.dir}`}
              className="absolute inset-0"
              style={{ transformOrigin: "0% 50%" }}
              initial={{ scaleX: turn.dir === 1 ? 1 : 0 }}
              animate={{ scaleX: turn.dir === 1 ? 0 : 1 }}
              transition={{ duration: 0.55, ease: [0.45, 0, 0.3, 1] }}
              onAnimationComplete={() => setTurn(null)}
            >
              <Page n={flap} total={pages.length}>
                {pages[flap]}
              </Page>
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-r-[14px] bg-[linear-gradient(to_right,rgba(60,35,10,0.35),rgba(60,35,10,0.05))]"
                initial={{ opacity: turn.dir === 1 ? 0 : 1 }}
                animate={{ opacity: turn.dir === 1 ? 1 : 0 }}
                transition={{ duration: 0.55 }}
                aria-hidden
              />
            </motion.div>
          )}
        </motion.div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(-1)} disabled={page === 0} className="grid h-12 w-12 place-items-center rounded-full border-2 border-line bg-paper text-ink shadow-[0_3px_0_var(--color-line)] disabled:opacity-40" aria-label="Page précédente">
          <Icon name="left" size={22} />
        </button>
        <p className="tabular text-[14px] font-bold text-muted" aria-live="polite">
          Page {page + 1} sur {pages.length}
        </p>
        <button type="button" onClick={() => go(1)} disabled={page === last} className="grid h-12 w-12 place-items-center rounded-full border-2 border-line bg-paper text-ink shadow-[0_3px_0_var(--color-line)] disabled:opacity-40" aria-label="Page suivante">
          <Icon name="right" size={22} />
        </button>
      </div>
    </section>
  );
}

function Page({ n, total, children }: { n: number; total: number; children: ReactNode }) {
  return (
    <div className="relative min-h-[560px] overflow-hidden rounded-r-[14px] bg-[#fbf4e4] p-4 pl-6 shadow-[0_10px_24px_-12px_rgba(60,40,10,0.5)] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,rgba(150,120,80,0.12)_27px,rgba(150,120,80,0.12)_28px)]">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-[linear-gradient(to_right,rgba(90,60,20,0.18),transparent)]" aria-hidden />
      {children}
      <span className="absolute bottom-2 right-4 font-display text-[12px] italic text-muted" aria-hidden>
        {n + 1} / {total}
      </span>
    </div>
  );
}
