"use client";

import { todayKey } from "./engine/random";
import { getState, update } from "./state/store";
import type { AppState } from "./state/types";

const DAY = 86_400_000;
/** The home screen asks for a backup file once a month when no cloud copy is kept. */
export const BACKUP_EVERY_DAYS = 30;

/** Downloads the whole progress as a JSON file and remembers when. */
export function exportBackup(): boolean {
  const st = getState();
  if (!st) return false;
  const blob = new Blob([JSON.stringify(st, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `english-odyssey-${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  update((s) => void ((s.settings.lastExportAt = Date.now()), (s.settings.backupSnoozeUntil = undefined)), { skipAchievements: true });
  return true;
}

export function snoozeBackup(days = 7) {
  update((s) => void (s.settings.backupSnoozeUntil = Date.now() + days * DAY), { skipAchievements: true });
}

/** True when a backup reminder is due: some real progress, no cloud copy, no export for a month. */
export function backupDue(s: AppState, cloudOn: boolean, now = Date.now()): boolean {
  if (cloudOn || !s.profile.onboarded) return false;
  if (Object.keys(s.stats.days).length < 3) return false;
  if (s.settings.backupSnoozeUntil && now < s.settings.backupSnoozeUntil) return false;
  const since = s.settings.lastExportAt ?? s.createdAt;
  return now - since >= BACKUP_EVERY_DAYS * DAY;
}
