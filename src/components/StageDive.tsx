"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ComponentProps } from "react";
import { motion } from "framer-motion";
import { WORLDS } from "@/content";
import { diveAllowed, endDive, startDive, useDive, type Dive } from "@/lib/dive";
import { useAmbience } from "@/lib/ambience";
import { SkyTint } from "./Ambience";
import { WorldScene } from "./WorldScene";

/** Above every page: the landscape of the stop opens in a circle from where Lisa touched, then hands over to the stop's page. */
export function StageDiveLayer() {
  const dive = useDive();
  if (!dive) return null;
  return <DiveOverlay key={dive.key} dive={dive} />;
}

const EASE = [0.75, 0, 0.3, 1] as const;

function DiveOverlay({ dive }: { dive: Dive }) {
  const router = useRouter();
  const pathname = usePathname();
  const ambience = useAmbience();
  const [out, setOut] = useState(false);
  const w = WORLDS.find((x) => x.id === dive.worldId);
  const [{ vw, vh }] = useState(() => ({ vw: window.innerWidth, vh: window.innerHeight }));
  const D = 2 * Math.hypot(Math.max(dive.x, vw - dive.x), Math.max(dive.y, vh - dive.y));

  // once the stop's page is there, let it show through
  useEffect(() => {
    if (pathname !== "/world") return;
    const t = setTimeout(() => setOut(true), 380);
    return () => clearTimeout(t);
  }, [pathname]);
  // never leave the layer stuck if the page does not come
  useEffect(() => {
    const t = setTimeout(endDive, 4000);
    return () => clearTimeout(t);
  }, []);

  if (!w) return null;
  return (
    <motion.div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden initial={{ opacity: 1 }} animate={{ opacity: out ? 0 : 1 }} transition={{ duration: 0.45, ease: "easeOut" }} onAnimationComplete={() => out && endDive()}>
      <motion.div className="absolute inset-0 bg-[rgba(22,24,30,0.35)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />
      <motion.div
        className="absolute overflow-hidden rounded-full"
        style={{ left: dive.x - D / 2, top: dive.y - D / 2, width: D, height: D }}
        initial={{ scale: 0.012 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, ease: EASE }}
        onAnimationComplete={() => router.push(`/world?id=${w.id}`)}
      >
        {/* the top of the stop's page, as it will appear */}
        <div className="absolute bg-cream" style={{ left: D / 2 - dive.x, top: D / 2 - dive.y, width: vw, height: vh }}>
          <div className="relative mx-auto h-[340px] max-w-[560px] overflow-hidden md:max-w-[820px]">
            <WorldScene worldId={w.id} depth className="absolute inset-0 h-full w-full" />
            <SkyTint ambience={ambience} worldId={w.id} />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[rgba(22,24,30,0.84)] from-15% via-[rgba(22,24,30,0.46)] via-50% to-transparent" />
            <div className="absolute bottom-12 left-5 right-5">
              <p className="text-[14px] font-bold text-paper">
                Étape {w.index} du voyage · {w.country} · niveau {w.cefr}
              </p>
              <p className="font-display mt-1 text-[44px] font-bold leading-[1] text-paper">{w.region}</p>
            </div>
          </div>
        </div>
      </motion.div>
      {/* a ring of gold light at the edge of the opening */}
      <motion.div
        className="absolute rounded-full border-[10px] border-[#F7D58A]"
        style={{ left: dive.x - D / 2, top: dive.y - D / 2, width: D, height: D }}
        initial={{ scale: 0.012, opacity: 1 }}
        animate={{ scale: 1, opacity: 0 }}
        transition={{ duration: 1, ease: EASE, opacity: { duration: 1, ease: [0.6, 0, 1, 1] } }}
      />
    </motion.div>
  );
}

/** Open a stop with the dive, from a point on screen (or simply go there if motion is reduced). */
export function useOpenStage() {
  const router = useRouter();
  return (worldId: string, from?: { x: number; y: number } | null) => {
    if (!from || !diveAllowed()) return router.push(`/world?id=${worldId}`);
    startDive(worldId, from.x, from.y);
  };
}

/** A link to a stop that dives into it from where it was touched. */
export function StageLink({ worldId, dive = true, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { worldId: string; dive?: boolean }) {
  const open = useOpenStage();
  return (
    <Link
      href={`/world?id=${worldId}`}
      onClick={(e) => {
        onClick?.(e);
        if (!dive || e.defaultPrevented || e.metaKey || e.ctrlKey || !diveAllowed()) return;
        e.preventDefault();
        open(worldId, { x: e.clientX || e.currentTarget.getBoundingClientRect().left + 24, y: e.clientY || e.currentTarget.getBoundingClientRect().top + 24 });
      }}
      {...rest}
    />
  );
}
