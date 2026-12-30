"use client";

import { BONUS_LESSONS } from "@/content";
import { EVERYDAY } from "@/content/everyday";
import type { IconName } from "@/components/ui/Icon";
import { Card, ListGroup, ListRow, PageHeader } from "@/components/ui/primitives";
import { useAppState } from "@/lib/state/store";

const ICONS: Record<string, IconName> = {
  "ev-l1": "ear",
  "ev-l2": "pen",
  "ev-l3": "chat",
  "ev-l4": "repeat",
  "ev-l5": "heart",
  "ev-l6": "translate",
};

/** The bonus chapter: six everyday lessons, open from the start, done in any order. */
export default function EverydayPage() {
  const s = useAppState();
  if (!s) return null;
  const chapter = EVERYDAY.chapters[0];
  const done = BONUS_LESSONS.filter((l) => s.lessons[l.lesson.id]?.completed).length;
  return (
    <div className="pb-nav">
      <PageHeader title={chapter.titleFr} subtitle={`Chapitre bonus · ${done}/${BONUS_LESSONS.length} leçons faites`} back="/adventure" />
      <div className="px-5">
        <Card className="edge edge-line border-2 p-4">
          <p className="text-[14px] leading-relaxed text-ink/90">{chapter.story}</p>
          <p className="mt-2 text-[13px] leading-snug text-muted">
            Elles ne comptent pas dans les étapes du voyage, mais leurs mots entrent dans tes révisions et elles rapportent de l&apos;expérience et des pièces, comme les autres leçons.
          </p>
        </Card>
        <ListGroup className="mt-4">
          {BONUS_LESSONS.map(({ lesson }) => {
            const r = s.lessons[lesson.id];
            const status = r?.completed ? `Faite · ${r.stars} étoile${r.stars > 1 ? "s" : ""} sur 3` : r ? `Meilleur score ${r.bestScore} %` : "À faire";
            return (
              <ListRow
                key={lesson.id}
                href={`/lesson?id=${lesson.id}`}
                icon={ICONS[lesson.id] ?? "book"}
                tone={r?.completed ? "forest" : "orange"}
                title={lesson.titleFr}
                detail={`${lesson.title} · ${status}`}
              />
            );
          })}
        </ListGroup>
      </div>
    </div>
  );
}
