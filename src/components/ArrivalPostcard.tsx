"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { World } from "@/content/schema";
import { Postcard } from "./Postcard";
import { Button } from "./ui/primitives";

/** The first time a stop is opened, its postcard arrives. Not blocking: one tap puts it away. */
export function ArrivalPostcard({ world }: { world: World }) {
  const key = `eo-postcard-${world.id}`;
  const [show, setShow] = useState(() => typeof window !== "undefined" && !localStorage.getItem(key));
  const close = () => {
    localStorage.setItem(key, "1");
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.section className="mt-6" aria-label="Nouvelle carte postale" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
          <p className="mb-3 text-center text-[13px] font-black uppercase tracking-[0.16em] text-orange-ink">Nouvelle carte postale</p>
          <Postcard world={world} />
          <Button variant="secondary" full className="mt-4" icon="check" onClick={close}>
            La ranger dans le carnet
          </Button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
