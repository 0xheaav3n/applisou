"use client";

import { forwardRef } from "react";
import { shortPlace } from "@/content";
import type { World } from "@/content/schema";
import type { CompanionStage } from "@/lib/engine/gamification";
import { Companion } from "./Companion";
import { WorldScene } from "./WorldScene";

export interface SouvenirInfo {
  world: World;
  stage: CompanionStage;
  equipped: Record<string, string>;
  name: string;
  /** when the stop's exam was passed, if known */
  date?: number;
}

export const souvenirDate = (t?: number) => (t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : undefined);

/**
 * A souvenir postcard: the stop's landscape with Come Back standing in it, the place, the stamp of the stop.
 * `data-souvenir-*` marks the two drawings the image export reads back (see lib/souvenirImage.ts).
 */
export const SouvenirCard = forwardRef<HTMLDivElement, SouvenirInfo & { compact?: boolean; className?: string }>(function SouvenirCard({ world, stage, equipped, name, date, compact, className }, ref) {
  const when = souvenirDate(date);
  return (
    <div ref={ref} className={["relative rounded-[10px] bg-[#fffdf6] shadow-[0_10px_24px_-10px_rgba(60,40,10,0.45),0_2px_0_#e6d8bf]", compact ? "p-1.5" : "p-2.5", className].filter(Boolean).join(" ")}>
      <div className="relative overflow-hidden rounded-[6px]" data-souvenir-photo>
        <div data-souvenir-scene>
          <WorldScene lazy worldId={world.id} animated={false} className={compact ? "block aspect-[4/3] w-full" : "block aspect-[16/13] w-full"} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[rgba(20,22,30,0.78)] to-transparent" />
        <div className="absolute bottom-[-2%] right-[2%] w-[42%]" data-souvenir-horse>
          <Companion stage={stage} equipped={equipped} mood="happy" float={false} size={200} className="block h-auto w-full" label={name} />
        </div>
        <p className={["absolute isolate text-paper", compact ? "bottom-1.5 left-2 right-[30%]" : "bottom-3 left-3 right-[42%]"].join(" ")}>
          {/* a soft dark pool under the words keeps them readable on the brightest skies */}
          <span aria-hidden className="absolute -inset-x-6 -inset-y-5 -z-10 bg-[radial-gradient(closest-side,rgba(22,24,30,0.9),rgba(22,24,30,0.76)_60%,rgba(22,24,30,0)_100%)]" />
          <span className={["block font-display italic leading-none text-paper", compact ? "text-[10px]" : "text-[15px]"].join(" ")}>Greetings from</span>
          <span className={["block font-display font-bold leading-tight text-paper", compact ? "text-[13px]" : "text-[26px]"].join(" ")}>{shortPlace(world.region)}</span>
        </p>
      </div>
      {/* the stamp, with a perforated edge */}
      <div className={["absolute rotate-6 border-2 border-dashed border-[#e6d8bf] bg-[#fffdf6] p-[3px]", compact ? "right-2.5 top-2.5 scale-[0.62] origin-top-right" : "right-4 top-4"].join(" ")}>
        <div className="grid h-[50px] w-[42px] place-items-center bg-[#a24a1c] text-center text-[#fffdf8]">
          <span className="mt-1 text-[7px] font-extrabold uppercase tracking-wider">Étape</span>
          <span className="-mt-1.5 text-[22px] font-black leading-none">{world.index}</span>
        </div>
      </div>
      {compact ? (
        <p className="truncate px-0.5 pt-1.5 text-[11px] font-bold text-ink/80">{world.country}</p>
      ) : (
        <div className="flex items-end justify-between gap-3 px-1 pb-0.5 pt-2.5">
          <p className="min-w-0 font-display text-[14px] italic leading-snug text-ink/80">
            {name} et toi{when ? `, le ${when}` : ""}
          </p>
          <p className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-muted">Étape {world.index}</p>
        </div>
      )}
    </div>
  );
});
