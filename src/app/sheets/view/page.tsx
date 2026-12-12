"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LESSON_BY_ID, TAG_LABELS } from "@/content";
import { VOCAB_BY_ID } from "@/content/vocab";
import { SpeakInline } from "@/components/run/audio";
import { GrammarCard, Rich } from "@/components/run/steps";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, EmptyState, LinkButton, PageHeader, Toggle, cx } from "@/components/ui/primitives";
import { Sheet as BottomSheet } from "@/components/ui/Sheet";
import { addEntry, deleteSheet, lessonSheetId, MISTAKES_ID, mistakeToSheet, openMistakes, removeEntry, renameSheet, setMistakeResolved, toggleStar, updateEntry } from "@/lib/state/sheets";
import type { AppState, Mistake, SheetEntry } from "@/lib/state/types";
import { update, useAppState } from "@/lib/state/store";

export default function SheetViewPage() {
  return (
    <Suspense>
      <SheetView />
    </Suspense>
  );
}

const KIND_LABELS: Record<SheetEntry["kind"], string> = { example: "Exemple", heard: "Entendu", note: "Note" };

function SheetView() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const s = useAppState();
  if (!s) return null;
  if (id === MISTAKES_ID) return <MistakesSheet s={s} />;
  const lessonRef = id.startsWith("lesson:") ? LESSON_BY_ID[id.slice(7)] : undefined;
  const stored = s.sheets[id];
  if (!lessonRef && !stored)
    return (
      <div className="pt-safe">
        <EmptyState icon="book" title="Fiche introuvable" action={<LinkButton href="/sheets">Toutes les fiches</LinkButton>}>
          Elle a peut-être été supprimée.
        </EmptyState>
      </div>
    );
  return <OwnSheet s={s} id={id} fresh={params.get("new") === "1"} />;
}

function OwnSheet({ s, id, fresh }: { s: AppState; id: string; fresh: boolean }) {
  const router = useRouter();
  const ref = id.startsWith("lesson:") ? LESSON_BY_ID[id.slice(7)] : undefined;
  const sheet = s.sheets[id];
  const entries = sheet?.entries ?? [];
  const [editing, setEditing] = useState<SheetEntry | "new" | null>(null);
  const [renaming, setRenaming] = useState(fresh && !ref);
  const [title, setTitle] = useState(sheet?.title ?? "");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const tag = ref?.lesson.tag;
  const errors = tag ? openMistakes(s, tag) : [];
  const stat = tag ? s.stats.tags[tag] : undefined;
  const trainable = entries.filter((e) => e.train && e.en).length;

  return (
    <div className="pb-10">
      <PageHeader
        title={ref ? ref.lesson.titleFr : sheet!.title}
        subtitle={ref ? `Leçon ${ref.indexInWorld + 1}, ${ref.world.region}` : `${entries.length} ${entries.length > 1 ? "lignes" : "ligne"}`}
        back="/sheets"
        right={
          <button
            type="button"
            onClick={() => update((st) => toggleStar(st, id), { skipAchievements: true })}
            className={cx("press mb-1 grid h-10 w-10 place-items-center rounded-full border border-line/80 bg-paper print:hidden", sheet?.starred ? "text-sun" : "text-faint")}
            aria-pressed={!!sheet?.starred}
            aria-label={sheet?.starred ? "Retirer des favorites" : "Ajouter aux favorites"}
          >
            <Icon name="star" size={19} />
          </button>
        }
      />
      <div className="px-5">
        {!ref && (
          <div className="mb-4 print:hidden">
            {renaming ? (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  update((st) => renameSheet(st, id, title), { skipAchievements: true });
                  setRenaming(false);
                }}
              >
                <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} maxLength={60} aria-label="Titre de la fiche" placeholder="Ex. : Phrases de l'écurie" className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3" />
                <Button size="sm" type="submit" className="h-11">
                  OK
                </Button>
              </form>
            ) : (
              <button type="button" onClick={() => setRenaming(true)} className="flex items-center gap-1.5 text-sm font-medium text-forest">
                <Icon name="pen" size={15} /> Renommer
              </button>
            )}
          </div>
        )}

        {ref && (
          <>
            {stat && stat.n > 0 && (
              <p className="mb-3 text-[13px] text-muted">
                {Math.round((stat.c / stat.n) * 100)} % de réussite sur ce point ({stat.n} {stat.n > 1 ? "réponses" : "réponse"})
              </p>
            )}
            <Card className="p-5">
              <GrammarCard lessonId={ref.lesson.id} />
            </Card>
            <h2 className="mt-6 text-[17px] font-semibold">Mots de la leçon</h2>
            <Card className="mt-2 divide-y divide-line/70 p-0">
              {ref.lesson.vocab.map((v) => {
                const w = VOCAB_BY_ID[v];
                if (!w) return null;
                return (
                  <p key={v} className="flex items-center gap-2 px-4 py-2.5">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium">{w.en}</span>
                      <span className="block text-[13px] text-muted">{w.fr}</span>
                    </span>
                    <SpeakInline text={w.en} className="print:hidden" />
                  </p>
                );
              })}
            </Card>
          </>
        )}

        {ref && errors.length > 0 && (
          <>
            <h2 className="mt-6 text-[17px] font-semibold">Mes erreurs sur ce point</h2>
            <div className="mt-2 space-y-2.5">
              {errors.slice(0, 6).map((m) => (
                <MistakeCard key={m.id} m={m} />
              ))}
            </div>
          </>
        )}

        <div className="mt-6 flex items-end justify-between gap-3">
          <h2 className="text-[17px] font-semibold">{ref ? "Mes exemples et notes" : "Contenu"}</h2>
          <button type="button" onClick={() => setEditing("new")} className="flex items-center gap-1 text-sm font-semibold text-forest print:hidden">
            <Icon name="plus" size={16} /> Ajouter
          </button>
        </div>
        {entries.length === 0 ? (
          <button type="button" onClick={() => setEditing("new")} className="press mt-2 w-full rounded-[var(--radius-card)] border-2 border-dashed border-line p-5 text-left text-[14px] leading-relaxed text-muted print:hidden">
            {ref
              ? "Écris ta propre phrase avec cette règle, ou une phrase entendue dans la journée. Les phrases que tu ajoutes reviennent dans « Réviser mes phrases »."
              : "Ajoute des phrases utiles, entendues au travail ou ailleurs, avec leur traduction. Elles reviendront à intervalles de plus en plus longs."}
          </button>
        ) : (
          <motion.ul className="mt-2 space-y-2" layout>
            <AnimatePresence initial={false}>
              {entries.map((e) => (
                <motion.li key={e.id} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}>
                  <div className="flex w-full items-start gap-2 rounded-[var(--radius-card)] border border-line/80 bg-paper p-4">
                    <button type="button" onClick={() => setEditing(e)} className="press min-w-0 flex-1 text-left" aria-label={`Modifier : ${e.en || e.note}`}>
                      {e.en && <span className="block text-[15px] font-medium">{e.en}</span>}
                      {e.fr && <span className="block text-[13px] text-muted">{e.fr}</span>}
                      {e.note && <span className={cx("block text-[13px] leading-snug", e.en ? "mt-1 text-ink/75" : "text-[15px]")}>{e.note}</span>}
                      <span className="mt-1.5 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-cream-2 px-2 py-0.5 text-[11px] font-semibold text-muted">{KIND_LABELS[e.kind]}</span>
                        {e.train && e.en && <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[11px] font-semibold text-teal-ink">{e.box ? `Révision, palier ${e.box}/5` : "En révision"}</span>}
                      </span>
                    </button>
                    {e.en && <SpeakInline text={e.en} className="print:hidden" />}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}

        <div className="mt-6 space-y-2.5 print:hidden">
          {trainable > 0 && (
            <LinkButton href={`/sheets/train?sheet=${encodeURIComponent(id)}`} full icon="repeat">
              Réviser mes phrases de cette fiche
            </LinkButton>
          )}
          {tag && (
            <LinkButton href={`/practice?tag=${encodeURIComponent(tag)}`} full variant="secondary" icon="target">
              M&apos;entraîner sur ce point
            </LinkButton>
          )}
          <Button full variant="ghost" icon="download" onClick={() => window.print()}>
            Imprimer ou enregistrer en PDF
          </Button>
          {!ref &&
            (confirmDelete ? (
              <div className="flex gap-2">
                <Button
                  full
                  variant="danger"
                  onClick={() => {
                    update((st) => deleteSheet(st, id), { skipAchievements: true });
                    router.push("/sheets");
                  }}
                >
                  Supprimer définitivement
                </Button>
                <Button full variant="secondary" onClick={() => setConfirmDelete(false)}>
                  Annuler
                </Button>
              </div>
            ) : (
              <Button full variant="ghost" icon="x" className="text-bad" onClick={() => setConfirmDelete(true)}>
                Supprimer la fiche
              </Button>
            ))}
        </div>
      </div>

      <BottomSheet open={!!editing} onClose={() => setEditing(null)} title={editing === "new" ? "Nouvelle ligne" : "Modifier la ligne"}>
        {editing && <EntryForm key={editing === "new" ? "new" : editing.id} sheetId={id} entry={editing === "new" ? null : editing} onDone={() => setEditing(null)} />}
      </BottomSheet>
    </div>
  );
}

function EntryForm({ sheetId, entry, onDone }: { sheetId: string; entry: SheetEntry | null; onDone: () => void }) {
  const [en, setEn] = useState(entry?.en ?? "");
  const [fr, setFr] = useState(entry?.fr ?? "");
  const [note, setNote] = useState(entry?.note ?? "");
  const [kind, setKind] = useState<SheetEntry["kind"]>(entry?.kind ?? "example");
  const [train, setTrain] = useState(entry?.train ?? true);
  const canSave = !!en.trim() || !!note.trim();
  const field = "w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-[15px]";
  return (
    <form
      className="space-y-3.5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSave) return;
        update(
          (st) => {
            if (entry) updateEntry(st, sheetId, entry.id, { en, fr, note, kind, train });
            else addEntry(st, sheetId, { en, fr, note, kind, train });
          },
          { skipAchievements: true },
        );
        onDone();
      }}
    >
      <div className="grid grid-cols-3 gap-1 rounded-full border border-line/80 bg-paper p-1" role="radiogroup" aria-label="Type de ligne">
        {(Object.keys(KIND_LABELS) as SheetEntry["kind"][]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={cx("h-9 rounded-full text-[13px] font-semibold", kind === k ? "bg-forest text-paper" : "text-muted")}>
            {KIND_LABELS[k]}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="mb-1 block text-[13px] font-semibold text-muted">En anglais</span>
        <textarea value={en} onChange={(e) => setEn(e.target.value)} rows={2} maxLength={300} className={field} placeholder="Could you hold him while I check his hoof?" />
      </label>
      <label className="block">
        <span className="mb-1 block text-[13px] font-semibold text-muted">Traduction (facultatif)</span>
        <textarea value={fr} onChange={(e) => setFr(e.target.value)} rows={2} maxLength={300} className={field} placeholder="Tu peux le tenir pendant que je vérifie son sabot ?" />
      </label>
      <label className="block">
        <span className="mb-1 block text-[13px] font-semibold text-muted">Note (facultatif)</span>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={400} className={field} placeholder="Où tu l'as entendue, un piège, un rappel…" />
      </label>
      {en.trim() && <Toggle checked={train} onChange={setTrain} label="À réviser" description="La phrase reviendra : tu verras la traduction ou la note, et tu devras la retrouver en anglais." />}
      <Button type="submit" full disabled={!canSave}>
        {entry ? "Enregistrer" : "Ajouter à la fiche"}
      </Button>
      {entry && (
        <Button
          type="button"
          full
          variant="ghost"
          className="text-bad"
          onClick={() => {
            update((st) => removeEntry(st, sheetId, entry.id), { skipAchievements: true });
            onDone();
          }}
        >
          Supprimer la ligne
        </Button>
      )}
    </form>
  );
}

function MistakeCard({ m }: { m: Mistake }) {
  const router = useRouter();
  return (
    <Card className={cx("p-4", m.resolved && "opacity-70")}>
      <p className="text-[14px] font-medium leading-snug">{m.prompt}</p>
      {m.given && (
        <p className="mt-2 text-[13.5px]">
          <span className="text-muted">Ta réponse : </span>
          <span className="font-medium text-bad line-through decoration-bad/40">{m.given}</span>
        </p>
      )}
      {m.expected && (
        <p className="mt-0.5 text-[13.5px]">
          <span className="text-muted">Bonne réponse : </span>
          <span className="font-semibold text-good">{m.expected}</span> <SpeakInline text={m.expected} className="-my-1.5 align-middle print:hidden" />
        </p>
      )}
      {m.sentence && m.sentence !== m.expected && <p className="mt-1 text-[13.5px] text-ink/80">{m.sentence}</p>}
      {m.explanation && (
        <p className="mt-2 rounded-xl bg-cream-2/70 p-3 text-[13px] leading-relaxed">
          <Rich text={m.explanation} />
        </p>
      )}
      <p className="mt-2 text-[12px] text-muted">{m.count > 1 ? `Ratée ${m.count} fois, la dernière le ${new Date(m.at).toLocaleDateString("fr-FR")}` : `Le ${new Date(m.at).toLocaleDateString("fr-FR")}`}</p>
      <div className="mt-3 flex gap-2 print:hidden">
        <Button size="sm" variant={m.resolved ? "secondary" : "primary"} className="flex-1" onClick={() => update((st) => setMistakeResolved(st, m.id, !m.resolved), { skipAchievements: true })}>
          {m.resolved ? "Remettre à revoir" : "Compris"}
        </Button>
        {m.expected && (
          <Button
            size="sm"
            variant="secondary"
            className="flex-1"
            onClick={() => {
              let target: string | undefined;
              update((st) => {
                target = mistakeToSheet(st, m.id);
                if (target) setMistakeResolved(st, m.id, true);
              }, { skipAchievements: true });
              if (target) router.push(`/sheets/view?id=${encodeURIComponent(target)}`);
            }}
          >
            Dans ma fiche
          </Button>
        )}
      </div>
    </Card>
  );
}

function MistakesSheet({ s }: { s: AppState }) {
  const [showResolved, setShowResolved] = useState(false);
  const open = openMistakes(s);
  const resolved = s.mistakes.filter((m) => m.resolved).sort((a, b) => b.at - a.at);
  const list = showResolved ? resolved : open;
  // group open mistakes by grammar point so the most frequent one stands out
  const byTag = new Map<string, number>();
  for (const m of open) if (m.tag) byTag.set(m.tag, (byTag.get(m.tag) ?? 0) + m.count);
  const top = [...byTag.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const lessonOf = (tag: string) => Object.values(LESSON_BY_ID).find((l) => l.lesson.tag === tag);

  return (
    <div className="pb-10">
      <PageHeader title="Mes erreurs" subtitle={`${open.length} à reprendre, ${resolved.length} corrigées`} back="/sheets" />
      <div className="px-5">
        <p className="text-[13.5px] leading-relaxed text-muted">
          Chaque réponse ratée arrive ici. Elle disparaît d&apos;elle-même quand tu réussis le même exercice plus tard, ou quand tu la marques comme comprise. « Dans ma fiche » la copie, corrigée, dans la fiche de la leçon pour la réviser.
        </p>
        {top.length > 0 && !showResolved && (
          <>
            <h2 className="mt-5 text-[17px] font-semibold">Les points qui reviennent</h2>
            <div className="mt-2 space-y-2">
              {top.map(([tag, n]) => {
                const l = lessonOf(tag);
                return (
                  <Link key={tag} href={l ? `/sheets/view?id=${encodeURIComponent(lessonSheetId(l.lesson.id))}` : `/practice?tag=${encodeURIComponent(tag)}`} className="press flex items-center gap-3 rounded-[var(--radius-card)] border border-line/80 bg-paper p-3.5">
                    <span className="tabular grid h-9 min-w-9 place-items-center rounded-full bg-orange-soft px-2 text-sm font-bold text-orange-ink">{n}</span>
                    <span className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{l ? l.lesson.grammar.title : (TAG_LABELS[tag] ?? tag)}</span>
                    <Icon name="right" size={17} className="text-faint" />
                  </Link>
                );
              })}
            </div>
          </>
        )}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-line/80 bg-paper p-1" role="tablist">
          {[
            [false, "À reprendre"],
            [true, "Corrigées"],
          ].map(([v, label]) => (
            <button key={String(v)} type="button" role="tab" aria-selected={showResolved === v} onClick={() => setShowResolved(v as boolean)} className={cx("h-9 rounded-full text-[13.5px] font-semibold", showResolved === v ? "bg-forest text-paper" : "text-muted")}>
              {label as string}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <EmptyState icon="check" title={showResolved ? "Rien pour l'instant" : "Aucune erreur à reprendre"}>
            {showResolved ? "Les erreurs que tu corriges apparaîtront ici." : "Les réponses ratées dans les leçons et les entraînements apparaîtront ici."}
          </EmptyState>
        ) : (
          <div className="mt-4 space-y-2.5">
            {list.slice(0, 80).map((m) => (
              <MistakeCard key={m.id} m={m} />
            ))}
          </div>
        )}
        {open.length > 0 && !showResolved && (
          <Button full variant="ghost" icon="download" className="mt-5 print:hidden" onClick={() => window.print()}>
            Imprimer ou enregistrer en PDF
          </Button>
        )}
      </div>
    </div>
  );
}
