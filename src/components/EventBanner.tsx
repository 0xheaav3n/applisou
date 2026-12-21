"use client";

import Link from "next/link";
import { Companion } from "@/components/Companion";
import { Icon } from "@/components/ui/Icon";
import { ITEM_BY_ID, companionStage, levelInfo } from "@/lib/engine/gamification";
import { activeEvent, daysUntil, eventRecord, upcomingEvent, type SeasonEvent } from "@/lib/seasons";
import type { AppState } from "@/lib/state/types";

/** Home card for the seasonal event that is open (or a small teaser when one opens soon). */
export function EventBanner({ s }: { s: AppState }) {
  const e = activeEvent();
  if (!e) {
    const soon = upcomingEvent();
    if (!soon) return null;
    return (
      <p className="mt-4 flex items-center gap-2 rounded-2xl border-2 border-dashed border-line px-4 py-3 text-[13.5px] text-muted">
        <Icon name="gift" size={17} className="shrink-0 text-faint" />
        Bientôt : le défi de {soon.event.name}, dans {soon.days} jour{soon.days > 1 ? "s" : ""}.
      </p>
    );
  }
  const rec = eventRecord(s, e);
  const hat = ITEM_BY_ID[e.reward.item];
  const stage = companionStage(levelInfo(s.xp).level);
  return (
    <Link
      href={`/event?id=${e.id}`}
      className="relative mt-4 flex items-center gap-3 overflow-hidden rounded-[var(--radius-card)] py-3 pl-2 pr-4 shadow-[var(--shadow-soft)] active:scale-[0.99]"
      style={{ background: `linear-gradient(120deg, ${e.colors.from}, ${e.colors.to})`, color: e.colors.ink }}
    >
      <EventSparkles e={e} />
      <Companion size={78} float={false} stage={stage} mood="cheer" equipped={{ ...s.inventory.equipped, hat: hat.id }} className="relative -my-2 shrink-0" />
      <span className="relative min-w-0 flex-1">
        <span className="block text-[11.5px] font-bold uppercase tracking-[0.16em]" style={{ color: e.colors.accent }}>
          {countdown(e, daysUntil(e))}
        </span>
        <span className="mt-0.5 block text-[17px] font-extrabold leading-tight">{rec?.passed ? `Défi de ${e.name} réussi` : `Le défi de ${e.name}`}</span>
        <span className="mt-0.5 block text-[13px] leading-snug opacity-85">{rec?.passed ? "Rejoue quand tu veux, ou va voir la garde-robe." : `8 questions pour gagner : ${hat.name}.`}</span>
      </span>
      <Icon name="right" size={20} className="relative shrink-0 opacity-80" />
    </Link>
  );
}

export function countdown(e: SeasonEvent, d: number): string {
  if (d > 1) return `${e.name} dans ${d} jours`;
  if (d === 1) return `${e.name}, c'est demain !`;
  if (d === 0) return e.id === "stpatrick" ? "C'est aujourd'hui : bonne Saint-Patrick !" : `C'est aujourd'hui : joyeux ${e.name} !`;
  return "Le défi reste ouvert encore quelques jours";
}

/** Snowflakes, shamrocks or bats drifting over the event banner. */
export function EventSparkles({ e }: { e: SeasonEvent }) {
  const spots = [
    [4, 14, 0],
    [9, 72, 1.2],
    [14, 40, 2.1],
    [86, 18, 0.6],
    [93, 56, 1.7],
    [88, 84, 2.6],
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {spots.map(([x, y, delay], i) => (
        <span key={i} className="absolute animate-float" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s`, opacity: 0.55 }}>
          <svg width={i % 2 ? 12 : 16} height={i % 2 ? 12 : 16} viewBox="-10 -10 20 20">
            {e.id === "christmas" && (
              <g stroke={e.colors.ink} strokeWidth="1.8" strokeLinecap="round">
                <path d="M0-8v16M-7-4l14 8M-7 4l14-8" />
              </g>
            )}
            {e.id === "stpatrick" && (
              <g fill={"#8cc152"}>
                <circle cx="0" cy="-4" r="4" />
                <circle cx="-4" cy="1.5" r="4" />
                <circle cx="4" cy="1.5" r="4" />
              </g>
            )}
            {e.id === "halloween" && <path d="M0 0c-4-5-9-5-10 0 2-1 4 0 5 2 1-2 3-2 5-2Zm0 0c4-5 9-5 10 0-2-1-4 0-5 2-1-2-3-2-5-2Z" fill={e.colors.accent} />}
          </svg>
        </span>
      ))}
    </div>
  );
}
