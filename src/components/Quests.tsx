"use client";

import { dailyQuests, questKey, questProgress, weeklyQuests, type QuestDef } from "@/lib/engine/gamification";
import { claimQuest } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";
import { sfx } from "@/lib/audio/sfx";
import { flyCoins } from "@/lib/fx";
import { Icon, type IconName } from "./ui/Icon";
import { Button, Card, cx, ProgressBar } from "./ui/primitives";

export function QuestList({ scope }: { scope: "daily" | "weekly" }) {
  const s = useAppState();
  if (!s) return null;
  const quests = scope === "daily" ? dailyQuests() : weeklyQuests();
  return (
    <Card className="divide-y divide-line-soft px-4">
      {quests.map((q) => (
        <QuestRow key={q.id} q={q} scope={scope} />
      ))}
    </Card>
  );
}

const METRIC_ICON: Record<string, IconName> = {
  newWords: "sparkle", lessons: "map", listening: "ear", speaking: "mic", correct: "target", writing: "pen",
  conversations: "chat", reviews: "repeat", minutes: "clock", activeDays: "flame", mastered: "star",
};
const METRIC_TONE: Record<string, string> = {
  newWords: "bg-violet-soft text-violet-edge", lessons: "bg-forest-soft text-forest", listening: "bg-teal-soft text-teal-ink",
  speaking: "bg-orange-soft text-orange-ink", correct: "bg-good-soft text-good", writing: "bg-violet-soft text-violet-edge",
  conversations: "bg-teal-soft text-teal-ink", reviews: "bg-forest-soft text-forest", minutes: "bg-sun-soft text-sun-ink",
  activeDays: "bg-orange-soft text-orange-ink", mastered: "bg-sun-soft text-sun-ink",
};

function QuestRow({ q, scope }: { q: QuestDef; scope: "daily" | "weekly" }) {
  const s = useAppState()!;
  const progress = Math.min(q.target, questProgress(q, s, scope));
  const claimed = !!s.quests.claimed[questKey(q, scope)];
  const ready = progress >= q.target && !claimed;
  return (
    <div className="flex items-center gap-3 py-3.5">
      <span className={cx("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", claimed ? "bg-good text-paper shadow-[0_3px_0_var(--color-good-edge)]" : ready ? "bob bg-sun text-paper shadow-[0_3px_0_var(--color-sun-edge)]" : METRIC_TONE[q.metric] ?? "bg-sun-soft text-sun-ink")}>
        <Icon name={claimed ? "check" : ready ? "gift" : (METRIC_ICON[q.metric] ?? "target")} size={24} strokeWidth={2.3} />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cx("text-[15px] font-extrabold", claimed && "text-muted line-through decoration-line")}>{q.title}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <ProgressBar value={progress / q.target} color={claimed ? "bg-good" : "bg-sun"} className="h-3.5" />
          <span className="shrink-0 text-[12.5px] font-extrabold tabular-nums text-muted">
            {progress}/{q.target}
          </span>
        </div>
      </div>
      {ready ? (
        <Button
          size="sm"
          variant="sun"
          onClick={(e) => {
            flyCoins(e.currentTarget, q.coins);
            update((st) => void claimQuest(st, q, scope));
            sfx("complete");
          }}
        >
          +{q.coins}
        </Button>
      ) : (
        <span className="flex shrink-0 items-center gap-1 text-[13px] font-extrabold text-sun-ink">
          <Icon name="coin" size={17} className="text-sun" />
          {q.coins}
        </span>
      )}
    </div>
  );
}
