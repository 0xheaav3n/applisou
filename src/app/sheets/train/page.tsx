"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AudioButton } from "@/components/run/audio";
import { Icon } from "@/components/ui/Icon";
import { Button, EmptyState, LinkButton, PageHeader, ProgressBar } from "@/components/ui/primitives";
import { normalize } from "@/lib/engine/answer";
import { sfx } from "@/lib/audio/sfx";
import { BOX_DAYS, dueEntries, gradeEntry } from "@/lib/state/sheets";
import { getState, update, useAppState } from "@/lib/state/store";

export default function SheetTrainPage() {
  return (
    <Suspense>
      <Train />
    </Suspense>
  );
}

/** "C___ y__ h___ h__?" — a hint when a line has neither translation nor note. */
function initials(en: string) {
  return en
    .split(" ")
    .map((w) => w.replace(/^([A-Za-z])([A-Za-z'’-]*)/, (_, a: string, b: string) => a + "_".repeat(Math.min(b.length, 6))))
    .join(" ");
}

function Train() {
  const params = useSearchParams();
  const sheetId = params.get("sheet") ?? undefined;
  const s = useAppState();
  // the queue is fixed when the page opens, so grading a line doesn't reshuffle what's left
  const [queue] = useState(() => {
    const st = getState();
    return st ? dueEntries(st, Date.now(), sheetId).map(({ sheet, entry }) => ({ sheetId: sheet.id, entryId: entry.id })) : [];
  });
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState("");
  const [known, setKnown] = useState(0);

  if (!s) return null;
  const back = sheetId ? `/sheets/view?id=${encodeURIComponent(sheetId)}` : "/sheets";
  const item = queue[i];
  const sheet = item ? s.sheets[item.sheetId] : undefined;
  const entry = sheet?.entries.find((e) => e.id === item?.entryId);

  if (!queue.length)
    return (
      <div>
        <PageHeader title="Réviser mes phrases" back={back} />
        <EmptyState icon="check" title="Rien à revoir pour l'instant" action={<LinkButton href={back}>Retour aux fiches</LinkButton>}>
          Les phrases de tes fiches reviennent ici à intervalles de plus en plus longs : 1, 3, 7, 16 puis 35 jours.
        </EmptyState>
      </div>
    );

  if (i >= queue.length || !entry || !sheet)
    return (
      <div>
        <PageHeader title="Révision terminée" back={back} />
        <div className="px-5 pt-6 text-center">
          <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-good-soft text-good">
            <Icon name="check" size={36} />
          </motion.span>
          <p className="mt-4 font-display text-[26px] font-semibold">
            {known} sur {queue.length}
          </p>
          <p className="mt-1 text-[14px] text-muted">{known === queue.length ? "Tout était là. Ces phrases reviendront plus tard." : "Les phrases à revoir reviennent dans dix minutes, les autres plus tard."}</p>
          <LinkButton href={back} full className="mt-6">
            Retour aux fiches
          </LinkButton>
        </div>
      </div>
    );

  const cue = entry.fr || entry.note;
  const close = typed.trim() && normalize(typed) === normalize(entry.en);
  const grade = (ok: boolean) => {
    update((st) => gradeEntry(st, sheet.id, entry.id, ok), { skipAchievements: true });
    sfx(ok ? "correct" : "tap");
    if (ok) setKnown((k) => k + 1);
    setShown(false);
    setTyped("");
    setI((n) => n + 1);
  };
  const nextBox = Math.min(entry.box + 1, BOX_DAYS.length - 1);

  return (
    <div className="pb-10">
      <PageHeader title="Réviser mes phrases" subtitle={sheet.title} back={back} />
      <div className="px-5">
        <ProgressBar value={i / queue.length} label="Progression de la révision" />
        <p className="tabular mt-1.5 text-right text-[12px] text-muted">
          {i + 1} / {queue.length}
        </p>
        <AnimatePresence mode="wait">
          <motion.div key={entry.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="mt-3 rounded-[var(--radius-sheet)] border border-line/80 bg-paper p-5 shadow-[var(--shadow-poster)]">
            <p className="text-[13px] font-semibold text-muted">{entry.fr ? "Comment dirais-tu en anglais :" : entry.note ? "Retrouve la phrase :" : "Retrouve la phrase à partir des initiales :"}</p>
            <p className="mt-2 font-display text-[22px] font-semibold leading-snug">{cue || initials(entry.en)}</p>
            {!shown ? (
              <>
                <textarea value={typed} onChange={(e) => setTyped(e.target.value)} rows={2} placeholder="Écris-la, ou dis-la à voix haute" aria-label="Ta réponse" className="mt-4 w-full rounded-xl border border-line bg-cream/60 px-3 py-2.5 text-[15px]" />
                <Button full className="mt-3" onClick={() => setShown(true)}>
                  Voir la réponse
                </Button>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-forest/8 p-3.5">
                  <p className="flex-1 text-[17px] font-semibold text-forest">{entry.en}</p>
                  <AudioButton text={entry.en} size="sm" autoPlay={s.settings.autoplayAudio} />
                </div>
                {typed.trim() && <p className={close ? "mt-2 text-[13px] font-semibold text-good" : "mt-2 text-[13px] text-muted"}>{close ? "Exactement ça !" : `Tu as écrit : ${typed}`}</p>}
                {entry.fr && entry.note && <p className="mt-2 text-[13px] text-muted">{entry.note}</p>}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Button variant="secondary" onClick={() => grade(false)}>
                    À revoir
                  </Button>
                  <Button onClick={() => grade(true)}>Je savais</Button>
                </div>
                <p className="mt-2 text-center text-[12px] text-muted">« Je savais » : elle reviendra dans {BOX_DAYS[nextBox]} {BOX_DAYS[nextBox] > 1 ? "jours" : "jour"}.</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
