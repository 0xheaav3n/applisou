"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, useSyncExternalStore } from "react";
import { shortPlace, WORLDS } from "@/content";
import type { World } from "@/content/schema";
import { SouvenirCard, type SouvenirInfo } from "@/components/SouvenirCard";
import { Icon } from "@/components/ui/Icon";
import { Button, PageHeader, ProgressBar } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { companionStage, levelInfo } from "@/lib/engine/gamification";
import { canShareImages, shareOrSave, souvenirPng } from "@/lib/souvenirImage";
import { useAppState } from "@/lib/state/store";

/** The souvenir album: one postcard per stop whose exam is passed, with Come Back in the landscape. */
export default function AlbumPage() {
  const s = useAppState();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<World | null>(null);
  if (!s) return null;
  const stage = companionStage(levelInfo(s.xp).level);
  const name = s.profile.companionName;
  const info = (w: World): SouvenirInfo => {
    const b = s.bosses[w.id];
    return { world: w, stage, equipped: s.inventory.equipped, name, date: b?.last?.passed ? b.last.date : undefined };
  };
  const got = WORLDS.filter((w) => s.bosses[w.id]?.passed);

  return (
    <div className="pb-nav">
      <PageHeader title="Album souvenir" subtitle={`Une carte postale par étape réussie, avec ${name}`} back="/profile" />
      <div className="px-5">
        <div className="flex items-center gap-3">
          <ProgressBar value={got.length / WORLDS.length} className="flex-1" color="bg-orange" label="Cartes collectionnées" />
          <span className="tabular shrink-0 text-[14px] font-bold text-ink">
            {got.length}/{WORLDS.length}
          </span>
        </div>
        {got.length === 0 && <p className="mt-4 text-[14px] leading-snug text-muted">Ta première carte arrive quand tu réussis l&apos;examen de la Bretagne. Chaque étape réussie en ajoute une.</p>}

        <ol className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3">
          {WORLDS.map((w, i) => {
            const have = !!s.bosses[w.id]?.passed;
            return (
              <motion.li
                key={w.id}
                initial={reduce ? false : { opacity: 0, y: 18, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: have ? (i % 2 ? 1.6 : -1.8) : 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 20, delay: reduce ? 0 : 0.05 * i }}
              >
                {have ? (
                  <button type="button" onClick={() => setOpen(w)} className="block w-full text-left transition-transform active:scale-[0.97]" aria-label={`Carte postale de ${shortPlace(w.region)}, étape ${w.index}`}>
                    <SouvenirCard {...info(w)} compact />
                  </button>
                ) : (
                  <div className="flex aspect-[4/3.9] flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-line bg-paper/60 p-2 text-center">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-2 text-[15px] font-black text-faint">{w.index}</span>
                    <span className="mt-1.5 text-[13px] font-bold leading-tight text-ink/80">{shortPlace(w.region)}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-[11.5px] text-muted">
                      <Icon name="lock" size={13} /> à gagner
                    </span>
                  </div>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open ? `Étape ${open.index} : ${shortPlace(open.region)}` : undefined}>
        {open && <Detail info={info(open)} />}
      </Sheet>
    </div>
  );
}

const noop = () => () => {};

function Detail({ info }: { info: SouvenirInfo }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  // the share sheet only exists on some devices: read it once on the client
  const canShare = useSyncExternalStore(noop, canShareImages, () => false);
  const place = shortPlace(info.world.region);
  const go = async (prefer: "share" | "save") => {
    if (!ref.current || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const blob = await souvenirPng(ref.current, info);
      const r = await shareOrSave(blob, `carte-postale-${info.world.index}-${info.world.id}.png`, `Greetings from ${place}! Étape ${info.world.index} du voyage de ${info.name}.`, prefer);
      if (r === "saved") setMsg("Image enregistrée dans tes téléchargements.");
    } catch {
      setMsg("L'image n'a pas pu être créée sur cet appareil.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="pb-4">
      <SouvenirCard ref={ref} {...info} />
      <div className="mt-5 grid gap-2.5">
        {canShare && (
          <Button size="lg" full icon="share" onClick={() => void go("share")} disabled={busy}>
            {busy ? "Préparation…" : "Partager la carte"}
          </Button>
        )}
        <Button size="lg" full variant={canShare ? "secondary" : "primary"} icon="download" onClick={() => void go("save")} disabled={busy}>
          {busy && !canShare ? "Préparation…" : "Enregistrer l'image"}
        </Button>
      </div>
      {msg && (
        <p className="mt-3 text-center text-[13px] text-muted" role="status">
          {msg}
        </p>
      )}
    </div>
  );
}
