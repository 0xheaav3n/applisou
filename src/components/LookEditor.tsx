"use client";

import { motion } from "framer-motion";
import { Companion, LookCtx } from "./Companion";
import { Sheet } from "./ui/Sheet";
import { Button, cx } from "./ui/primitives";
import { COATS, DEFAULT_LOOK, FACES, MANES, SOCKS, type Look } from "@/lib/look";
import { sfx } from "@/lib/audio/sfx";
import { update } from "@/lib/state/store";
import type { CompanionStage } from "@/lib/engine/gamification";

/** Lets the learner make the companion look like the real horse: coat, face marking, socks, mane. */
export function LookEditor({ open, onClose, look, stage, name }: { open: boolean; onClose: () => void; look?: Look; stage: CompanionStage; name: string }) {
  const cur = look ?? DEFAULT_LOOK;
  const set = (patch: Partial<Look>) => {
    sfx("tap");
    update((s) => void (s.profile.look = { ...cur, ...patch }), { skipAchievements: true });
  };
  return (
    <Sheet open={open} onClose={onClose} title={`L'apparence de ${name}`}>
      <div className="pb-2">
        <p className="text-[14px] leading-snug text-muted">Fais-le ressembler au vrai : sa robe, ses marques blanches et sa crinière. Il change partout dans le jeu.</p>
        <div className="mt-3 grid place-items-center rounded-[var(--radius-card)] bg-gradient-to-b from-teal-soft to-forest-soft py-2">
          <LookCtx.Provider value={cur}>
            <motion.div key={JSON.stringify(cur)} initial={{ scale: 0.92 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
              <Companion size={150} stage={stage} mood="happy" label={name} />
            </motion.div>
          </LookCtx.Provider>
        </div>

        <Group title="Robe">
          {(Object.keys(COATS) as (keyof typeof COATS)[]).map((k) => (
            <Choice key={k} active={cur.coat === k} onClick={() => set({ coat: k })}>
              <span className="h-4 w-4 rounded-full border border-ink/20" style={{ background: `linear-gradient(135deg, ${COATS[k].light}, ${COATS[k].coat} 55%, ${COATS[k].mane})` }} aria-hidden />
              {COATS[k].label}
            </Choice>
          ))}
        </Group>
        <Group title="Marque en tête">
          {(Object.keys(FACES) as (keyof typeof FACES)[]).map((k) => (
            <Choice key={k} active={cur.face === k} onClick={() => set({ face: k })}>
              {FACES[k]}
            </Choice>
          ))}
        </Group>
        <Group title="Balzanes (bas des jambes blancs)">
          {(Object.keys(SOCKS) as (keyof typeof SOCKS)[]).map((k) => (
            <Choice key={k} active={cur.socks === k} onClick={() => set({ socks: k })}>
              {SOCKS[k]}
            </Choice>
          ))}
        </Group>
        <Group title="Crinière et queue">
          {(Object.keys(MANES) as (keyof typeof MANES)[]).map((k) => (
            <Choice key={k} active={cur.mane === k} onClick={() => set({ mane: k })}>
              {MANES[k]}
            </Choice>
          ))}
        </Group>
        <Button full className="mt-6" onClick={onClose}>
          C&apos;est bien lui !
        </Button>
      </div>
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-4">
      <legend className="text-[13px] font-extrabold uppercase tracking-wide text-muted">{title}</legend>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        "press flex min-h-10 items-center gap-2 rounded-full border-2 px-3.5 text-[14px] font-bold transition-colors",
        active ? "border-forest bg-forest/10 text-forest" : "border-line bg-paper text-ink/80",
      )}
    >
      {children}
    </button>
  );
}
