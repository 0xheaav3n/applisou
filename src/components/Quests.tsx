"use client";

import { dailyQuests, questKey, questProgress, weeklyQuests, type QuestDef } from "@/lib/engine/gamification";
import { claimQuest } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";
import { sfx } from "@/lib/audio/sfx";
import { Icon } from "./ui/Icon";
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

function QuestRow({ q, scope }: { q: QuestDef; scope: "daily" | "weekly" }) {
  const s = useAppState()!;
  const progress = Math.min(q.target, questProgress(q, s, scope));
  const claimed = !!s.quests.claimed[questKey(q, scope)];
  const ready = progress >= q.target && !claimed;
  return (
    <div className="flex items-center gap-3 py-3.5">
      <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", claimed ? "bg-good-soft text-good" : ready ? "bg-sun-soft text-sun-ink" : "bg-cream-2 text-muted")}>
        <Icon name={claimed ? "check" : ready ? "gift" : "target"} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cx("text-[14.5px] font-medium", claimed && "text-muted line-through decoration-line")}>{q.title}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <ProgressBar value={progress / q.target} color={claimed ? "bg-good" : "bg-sun"} className="h-2" />
          <span className="shrink-0 text-xs tabular-nums text-muted">
            {progress}/{q.target}
          </span>
        </div>
      </div>
      {ready ? (
        <Button
          size="sm"
          variant="sun"
          onClick={() => {
            update((st) => void claimQuest(st, q, scope));
            sfx("complete");
          }}
        >
          +{q.coins}
        </Button>
      ) : (
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-muted">
          <Icon name="coin" size={15} />
          {q.coins}
        </span>
      )}
    </div>
  );
}
