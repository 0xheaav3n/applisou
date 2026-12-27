"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useDeferredValue, useMemo, useState } from "react";
import { CEFR_LEVELS, TOPICS, TOPIC_LABELS, type Cefr, type Topic } from "@/content/schema";
import { VOCAB } from "@/content/vocab";
import { WordCard } from "@/components/run/steps";
import { SpeakInline } from "@/components/run/audio";
import { Icon } from "@/components/ui/Icon";
import { WholeCarrot } from "@/components/garden/Carrot";
import { MasteryPlant, PLANT_ORDER } from "@/components/MasteryPlant";
import { Button, Card, LinkButton, ListGroup, ListRow, PageHeader, cx } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { normalize } from "@/lib/engine/answer";
import { vocabCounts } from "@/lib/engine/gamification";
import { discoverableWords } from "@/lib/engine/runs";
import { dueCards, forecast, masteryOf, MASTERY_LABELS, type MasteryState } from "@/lib/engine/srs";
import { introduceWords } from "@/lib/state/actions";
import { useNow } from "@/lib/hooks";
import { update, useAppState } from "@/lib/state/store";

type StatusFilter = "all" | MasteryState | "fav" | "difficult";
const STATUS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "new", label: "Nouveaux" },
  { id: "learning", label: "En apprentissage" },
  { id: "review", label: "En révision" },
  { id: "almost", label: "Presque maîtrisés" },
  { id: "mastered", label: "Maîtrisés" },
  { id: "fav", label: "Favoris" },
  { id: "difficult", label: "Difficiles" },
];

const GROWTH: Record<MasteryState, string> = { new: "Graines", learning: "Pousses", review: "Tiges", almost: "Boutons", mastered: "En fleurs" };

export default function VocabularyPage() {
  const s = useAppState();
  const [q, setQ] = useState("");
  const query = useDeferredValue(q);
  const [level, setLevel] = useState<Cefr | "all">("all");
  const [topic, setTopic] = useState<Topic | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [limit, setLimit] = useState(40);
  const [open, setOpen] = useState<string | null>(null);
  const now = useNow();

  const list = useMemo(() => {
    if (!s) return [];
    const nq = normalize(query);
    return VOCAB.filter((v) => {
      if (level !== "all" && v.level !== level) return false;
      if (topic !== "all" && v.topic !== topic) return false;
      const m = masteryOf(s.srs[v.id]);
      if (status === "fav" && !s.wordFlags[v.id]?.fav) return false;
      if (status === "difficult" && !s.wordFlags[v.id]?.difficult) return false;
      if (status !== "all" && status !== "fav" && status !== "difficult" && m !== status) return false;
      if (nq && !normalize(v.en).includes(nq) && !normalize(v.fr).includes(nq)) return false;
      return true;
    });
  }, [s, query, level, topic, status]);

  if (!s) return null;
  const counts = vocabCounts(s);
  const due = dueCards(s.srs, now, s.wordFlags, 500).length;
  const fc = forecast(s.srs, now, 7);
  const remaining = discoverableWords(s).length;
  const openFlags = open ? s.wordFlags[open] : undefined;

  return (
    <div>
      <PageHeader title="Vocabulaire" subtitle={`${counts.total} mots rencontrés sur ${VOCAB.length}`} />
      <div className="px-5">
        <div className="grid grid-cols-2 gap-3">
          <Card className="edge edge-line border-2 p-4">
            <span className="flex items-center justify-between">
              <span className="tabular font-display text-[30px] font-semibold leading-none">{due}</span>
              <Icon name="repeat" size={22} className="text-teal-ink" />
            </span>
            <p className="mt-1.5 text-[13px] text-muted">à revoir maintenant</p>
            <LinkButton href="/vocabulary/review" size="sm" full className="mt-3" variant={due ? "primary" : "secondary"}>
              Réviser
            </LinkButton>
          </Card>
          <Card className="edge edge-line border-2 p-4">
            <span className="flex items-center justify-between">
              <span className="tabular font-display text-[30px] font-semibold leading-none">{remaining}</span>
              <Icon name="sparkle" size={22} className="text-orange-ink" />
            </span>
            <p className="mt-1.5 text-[13px] text-muted">mots à découvrir</p>
            <LinkButton href="/vocabulary/discover" size="sm" full className="mt-3" variant="secondary">
              Découvrir
            </LinkButton>
          </Card>
        </div>

        <ListGroup className="mt-4">
          <ListRow href="/yard" icon="horse" tone="orange" title="Anglais de l'écurie" detail="Les mots et les consignes du travail avec les chevaux" />
        </ListGroup>

        <Card className="edge edge-line mt-4 border-2 p-4">
          <h2 className="text-[17px] font-extrabold">Ton jardin de mots</h2>
          <p className="mt-0.5 text-[13px] text-muted">Chaque mot pousse à chaque révision réussie.</p>
          <ol className="relative mt-3 grid grid-cols-5 gap-1 rounded-2xl bg-[linear-gradient(#eaf4e1,#dcebcf)] px-1 pb-2 pt-3">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 rounded-b-2xl bg-[#c9a57a]/45" />
            {PLANT_ORDER.map((k) => (
              <li key={k} className="relative flex flex-col items-center text-center">
                <motion.span
                  className="block origin-bottom"
                  initial={{ scaleY: 0.2, scaleX: 0.6, opacity: 0 }}
                  whileInView={{ scaleY: 1, scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.15 + PLANT_ORDER.indexOf(k) * 0.12 }}
                >
                  <MasteryPlant state={k} size={46} />
                </motion.span>
                <span className="tabular mt-0.5 text-[17px] font-black leading-none">{k === "new" ? VOCAB.length - counts.total : counts[k]}</span>
                <span className="mt-1 text-[10.5px] font-bold leading-tight text-muted">{GROWTH[k]}</span>
              </li>
            ))}
          </ol>
          <Link href="/garden" className="mt-3 flex items-center gap-2 rounded-xl bg-orange-soft px-3 py-2.5 text-[14px] font-bold text-ink">
            <WholeCarrot size={16} />
            <span className="flex-1">Les mots maîtrisés deviennent des carottes pour {s.profile.companionName}</span>
            <Icon name="right" size={18} className="text-muted" />
          </Link>
          <div className="mt-4 border-t border-line-soft pt-4">
            <p className="text-[13px] font-semibold text-ink">Révisions prévues sur 7 jours</p>
            <ol className="mt-3 flex h-20 items-end gap-2" aria-label="Révisions prévues par jour">
              {fc.map((n, i) => {
                const max = Math.max(1, ...fc);
                const d = new Date(now + i * 86_400_000);
                const day = i === 0 ? "auj." : d.toLocaleDateString("fr-FR", { weekday: "short" }).replace(".", "");
                return (
                  <li key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1" aria-label={`${day} : ${n}`}>
                    <span className="tabular text-[11px] font-semibold text-muted">{n}</span>
                    <span className={cx("w-full rounded-md", i === 0 ? "bg-teal" : "bg-teal/35")} style={{ height: `${Math.max(4, (n / max) * 44)}px` }} />
                    <span className="text-[11px] text-muted">{day}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </Card>

        <div className="sticky top-0 z-20 -mx-5 mt-5 bg-cream/95 px-5 pb-3 pt-safe backdrop-blur">
          <label className="flex h-12 items-center gap-2 rounded-[var(--radius-control)] border border-line bg-paper px-3.5 transition focus-within:border-forest focus-within:ring-4 focus-within:ring-forest/10">
            <Icon name="search" size={19} className="text-faint" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher en anglais ou en français" className="h-full flex-1 bg-transparent outline-none" aria-label="Rechercher un mot" />
            {q && (
              <button type="button" aria-label="Effacer" onClick={() => setQ("")} className="-mr-2 grid h-10 w-10 place-items-center text-muted">
                <Icon name="x" size={18} />
              </button>
            )}
          </label>
          <div className="scrollbar-none -mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5">
            {(["all", ...CEFR_LEVELS] as const).map((l) => (
              <Chip key={l} active={level === l} onClick={() => setLevel(l)}>
                {l === "all" ? "Tous niveaux" : l}
              </Chip>
            ))}
            <select value={topic} onChange={(e) => setTopic(e.target.value as Topic | "all")} aria-label="Thème" className="h-10 shrink-0 rounded-full border border-line bg-paper px-3.5 text-sm font-medium">
              <option value="all">Tous les thèmes</option>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {TOPIC_LABELS[t]}
                </option>
              ))}
            </select>
          </div>
          <div className="scrollbar-none -mx-5 mt-2 flex gap-2 overflow-x-auto px-5">
            {STATUS.map((st) => (
              <Chip key={st.id} active={status === st.id} onClick={() => setStatus(st.id)}>
                {st.label}
              </Chip>
            ))}
          </div>
        </div>

        <p className="mb-2 mt-1 text-[13px] font-medium text-muted">
          {list.length} mot{list.length > 1 ? "s" : ""}
        </p>
        <ul className="divide-y divide-line-soft overflow-hidden rounded-[var(--radius-card)] border-2 border-line/80 bg-paper">
          {list.slice(0, limit).map((v) => {
            const m = masteryOf(s.srs[v.id]);
            return (
              <li key={v.id} className="flex items-center [contain-intrinsic-size:auto_61px] [content-visibility:auto]">
                <button type="button" onClick={() => setOpen(v.id)} className="flex min-h-[60px] min-w-0 flex-1 items-center gap-3 px-4 py-2.5 text-left transition-colors active:bg-cream-2/60">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eef5e6]" title={MASTERY_LABELS[m]}>
                    <MasteryPlant state={m} size={36} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold">{v.en}</span>
                    <span className="block truncate text-[13px] text-muted">{v.fr}</span>
                  </span>
                  {s.wordFlags[v.id]?.fav && <Icon name="heart" size={16} className="text-orange-ink" fill="currentColor" />}
                  <span className="rounded-md bg-cream-2 px-1.5 py-0.5 text-[11px] font-bold text-muted">{v.level}</span>
                </button>
                <SpeakInline text={v.en} className="mr-2" />
              </li>
            );
          })}
          {!list.length && <li className="p-6 text-center text-sm text-muted">Aucun mot ne correspond à ces filtres.</li>}
        </ul>
        {list.length > limit && (
          <Button variant="secondary" full className="mt-4" onClick={() => setLimit(limit + 100)}>
            Afficher plus ({list.length - limit} restants)
          </Button>
        )}
      </div>

      <Sheet open={!!open} onClose={() => setOpen(null)} title="Mot">
        {open && (
          <>
            <WordCard wordId={open} compact />
            {(() => {
              const m = masteryOf(s.srs[open]);
              return (
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#eef5e6] p-3">
                  <MasteryPlant state={m} size={48} />
                  <p className="min-w-0 text-[13px] leading-snug text-muted">
                    <span className="block text-[15px] font-extrabold text-ink">{s.srs[open] ? MASTERY_LABELS[m] : "Pas encore semé"}</span>
                    {m === "mastered" ? "Ce mot a fleuri : il est bien ancré." : "Il grandit à chaque bonne réponse en révision."}
                  </p>
                </div>
              );
            })()}
            <div className="mt-5 flex gap-3">
              <Button
                variant={openFlags?.difficult ? "danger" : "secondary"}
                icon="flag"
                full
                onClick={() => update((st) => void (st.wordFlags[open] = { ...st.wordFlags[open], difficult: !st.wordFlags[open]?.difficult }), { skipAchievements: true })}
              >
                {openFlags?.difficult ? "Marqué difficile" : "Marquer difficile"}
              </Button>
              {!s.srs[open] && (
                <Button
                  full
                  icon="plus"
                  onClick={() =>
                    update((st) => introduceWords(st, [open]))
                  }
                >
                  Ajouter aux révisions
                </Button>
              )}
            </div>
          </>
        )}
      </Sheet>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cx("h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors", active ? "border-forest bg-forest text-paper" : "border-line bg-paper text-ink active:bg-cream-2")}>
      {children}
    </button>
  );
}
