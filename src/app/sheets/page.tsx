"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, EmptyState, PageHeader, cx } from "@/components/ui/primitives";
import { normalize } from "@/lib/engine/answer";
import { useNow } from "@/lib/hooks";
import { createSheet, dueEntries, lessonSheetId, MISTAKES_ID, openMistakes, reachedLessons } from "@/lib/state/sheets";
import { update, useAppState } from "@/lib/state/store";

type Filter = "all" | "starred" | "mine" | "lessons";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Toutes" },
  { id: "starred", label: "Favorites" },
  { id: "lessons", label: "Leçons" },
  { id: "mine", label: "Mes fiches" },
];

type Row = { id: string; title: string; detail: string; starred: boolean; own: number; errors: number; mine: boolean; search: string; region?: string };

export default function SheetsPage() {
  const s = useAppState();
  const now = useNow();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);

  const rows = useMemo<Row[]>(() => {
    if (!s) return [];
    const lessonRows: Row[] = reachedLessons(s).map(({ lesson, world }) => {
      const sh = s.sheets[lessonSheetId(lesson.id)];
      return {
        id: lessonSheetId(lesson.id),
        title: lesson.titleFr,
        detail: lesson.grammar.title,
        starred: !!sh?.starred,
        own: sh?.entries.length ?? 0,
        errors: openMistakes(s, lesson.tag).length,
        mine: false,
        region: world.region,
        search: normalize(`${lesson.titleFr} ${lesson.title} ${lesson.grammar.title} ${world.region} ${sh?.entries.map((e) => `${e.en} ${e.fr} ${e.note}`).join(" ") ?? ""}`),
      };
    });
    const mine: Row[] = Object.values(s.sheets)
      .filter((x) => !x.lessonId)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .map((x) => ({
        id: x.id,
        title: x.title,
        detail: x.entries.length ? x.entries[x.entries.length - 1].en || x.entries[x.entries.length - 1].note : "Fiche vide",
        starred: x.starred,
        own: x.entries.length,
        errors: 0,
        mine: true,
        search: normalize(`${x.title} ${x.entries.map((e) => `${e.en} ${e.fr} ${e.note}`).join(" ")}`),
      }));
    return [...mine, ...lessonRows];
  }, [s]);

  if (!s) return null;
  const due = dueEntries(s, now).length;
  const mistakes = openMistakes(s).length;
  const nq = normalize(dq);
  const shown = rows.filter((r) => (filter === "starred" ? r.starred : filter === "mine" ? r.mine : filter === "lessons" ? !r.mine : true) && (!nq || r.search.includes(nq)));

  const newSheet = () => {
    let id = "";
    update((st) => {
      id = createSheet(st, "Nouvelle fiche").id;
    });
    if (id) router.push(`/sheets/view?id=${encodeURIComponent(id)}&new=1`);
  };

  return (
    <div>
      <PageHeader title="Fiches de révision" subtitle="Tes règles, tes exemples, tes erreurs" back="/vocabulary" />
      <div className="px-5">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <span className="flex items-center justify-between">
              <span className="tabular font-display text-[30px] font-semibold leading-none">{due}</span>
              <Icon name="repeat" size={22} className="text-teal-ink" />
            </span>
            <p className="mt-1.5 text-[13px] leading-snug text-muted">{due > 1 ? "phrases à revoir" : "phrase à revoir"}</p>
            {due ? (
              <Link href="/sheets/train" className="press mt-3 flex h-10 items-center justify-center rounded-xl bg-forest text-sm font-semibold text-paper">
                Réviser
              </Link>
            ) : (
              <p className="mt-3 flex h-10 items-center justify-center rounded-xl bg-cream-2 px-2 text-center text-[12px] font-medium leading-tight text-muted">Ajoute tes phrases dans une fiche</p>
            )}
          </Card>
          <Card className="p-4">
            <span className="flex items-center justify-between">
              <span className="tabular font-display text-[30px] font-semibold leading-none">{mistakes}</span>
              <Icon name="target" size={22} className="text-orange-ink" />
            </span>
            <p className="mt-1.5 text-[13px] leading-snug text-muted">{mistakes > 1 ? "erreurs à reprendre" : "erreur à reprendre"}</p>
            <Link href={`/sheets/view?id=${MISTAKES_ID}`} className="press mt-3 flex h-10 items-center justify-center rounded-xl border border-line bg-paper text-sm font-semibold">
              Mes erreurs
            </Link>
          </Card>
        </div>

        <Button full icon="plus" variant="quiet" className="mt-4" onClick={newSheet}>
          Nouvelle fiche
        </Button>

        <label className="mt-5 flex h-12 items-center gap-2 rounded-[var(--radius-control)] border border-line bg-paper px-3.5 text-[15px]">
          <Icon name="search" size={18} className="text-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher une règle, une phrase…" className="h-full flex-1 bg-transparent outline-none" aria-label="Rechercher dans les fiches" />
        </label>
        <div className="scrollbar-none -mx-5 mt-3 flex gap-2 overflow-x-auto px-5" role="tablist">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} className={cx("h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors", filter === f.id ? "border-forest/30 bg-forest/10 text-forest" : "border-line bg-paper")}>
              {f.label}
            </button>
          ))}
        </div>

        {rows.length === 0 ? (
          <EmptyState icon="book" title="Pas encore de fiche">
            Chaque leçon commencée ajoute sa fiche ici. Tu peux aussi créer une fiche libre, par exemple pour les phrases entendues au travail.
          </EmptyState>
        ) : shown.length === 0 ? (
          <p className="mt-8 text-center text-sm text-muted">Aucune fiche ne correspond.</p>
        ) : (
          <motion.ul className="mt-4 space-y-2.5" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.03 } } }}>
            {shown.map((r) => (
              <motion.li key={r.id} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                <Link href={`/sheets/view?id=${encodeURIComponent(r.id)}`} className="press flex items-center gap-3.5 rounded-[var(--radius-card)] border border-line/80 bg-paper p-4">
                  <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-2xl", r.mine ? "bg-teal-soft text-teal-ink" : "bg-forest/10 text-forest")}>
                    <Icon name={r.mine ? "pen" : "book"} size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="truncate text-[15px] font-semibold">{r.title}</span>
                      {r.starred && <Icon name="star" size={14} className="shrink-0 text-sun" />}
                    </span>
                    <span className="block truncate text-[13px] text-muted">{r.region ? `${r.detail}, ${r.region}` : r.detail}</span>
                    {(r.own > 0 || r.errors > 0) && (
                      <span className="mt-1 flex gap-1.5">
                        {r.own > 0 && <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[11px] font-semibold text-teal-ink">{r.own > 1 ? `${r.own} lignes perso` : "1 ligne perso"}</span>}
                        {r.errors > 0 && <span className="rounded-full bg-orange-soft px-2 py-0.5 text-[11px] font-semibold text-orange-ink">{r.errors > 1 ? `${r.errors} erreurs` : "1 erreur"}</span>}
                      </span>
                    )}
                  </span>
                  <Icon name="right" size={18} className="shrink-0 text-faint" />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  );
}
