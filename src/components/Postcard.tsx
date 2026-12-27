"use client";

import { motion } from "framer-motion";
import type { World } from "@/content/schema";
import { shortPlace } from "@/content";
import { WorldScene } from "./WorldScene";

/** A postcard from a stop of the journey: its illustration, framed and stamped like the real thing. */
export function Postcard({ world, tilt = -2.5, className }: { world: World; tilt?: number; className?: string }) {
  return (
    <motion.div
      className={["relative rounded-[10px] bg-[#fffdf6] p-2.5 shadow-[0_10px_24px_-10px_rgba(60,40,10,0.45),0_2px_0_#e6d8bf]", className].filter(Boolean).join(" ")}
      initial={{ rotate: tilt * 3, y: 30, opacity: 0, scale: 0.9 }}
      animate={{ rotate: tilt, y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
    >
      <div className="relative overflow-hidden rounded-[6px]">
        <WorldScene lazy worldId={world.id} className="block h-40 w-full" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(20,22,30,0.65)] to-transparent" />
        <p className="absolute bottom-2 left-3 right-16 text-paper">
          <span className="block font-display text-[15px] italic leading-none text-paper/90">Greetings from</span>
          <span className="block truncate font-display text-[27px] font-bold leading-tight text-paper">{shortPlace(world.region)}</span>
        </p>
      </div>
      {/* the stamp, with a perforated edge */}
      <div className="absolute right-4 top-4 rotate-6 border-2 border-dashed border-[#e6d8bf] bg-[#fffdf6] p-[3px]">
        <div className="grid h-[50px] w-[42px] place-items-center bg-[#a24a1c] text-center text-[#fffdf8]">
          <span className="mt-1 text-[7px] font-extrabold uppercase tracking-wider">Étape</span>
          <span className="-mt-1.5 text-[22px] font-black leading-none">{world.index}</span>
        </div>
      </div>
      <div className="flex items-end justify-between gap-3 px-1 pb-0.5 pt-2.5">
        <p className="min-w-0 font-display text-[14px] italic leading-snug text-ink/80">{world.name}</p>
        <p className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-muted">Niveau {world.cefr}</p>
      </div>
    </motion.div>
  );
}
