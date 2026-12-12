"use client";

import { useSyncExternalStore } from "react";
import { todayKey } from "@/lib/engine/random";
import { evaluateAchievements } from "./actions";
import { loadState, requestPersistentStorage, saveState, saveStateSync, snapshot } from "./db";
import { initialState, migrate, type AppState } from "./types";

type Listener = () => void;

let state: AppState | null = null;
let status: "idle" | "loading" | "ready" | "error" = "idle";
let loadError: string | null = null;
const listeners = new Set<Listener>();
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSnapshotDay = "";
const afterSaveHooks = new Set<(s: AppState) => void>();

function emit() {
  for (const l of listeners) l();
}

function subscribe(l: Listener) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function getState(): AppState | null {
  return state;
}

export function getStatus() {
  return { status, error: loadError };
}

export async function hydrate(): Promise<void> {
  if (status === "loading" || status === "ready") return;
  status = "loading";
  emit();
  try {
    const raw = await loadState();
    state = raw ? migrate(raw) : initialState();
    status = "ready";
    void requestPersistentStorage();
    void maybeSnapshot();
  } catch (e) {
    // corrupted data: keep a fresh state but don't overwrite stored data until the learner decides
    loadError = e instanceof Error ? e.message : String(e);
    state = initialState();
    status = "error";
  }
  emit();
}

async function maybeSnapshot() {
  if (!state) return;
  const k = todayKey();
  if (k === lastSnapshotDay) return;
  lastSnapshotDay = k;
  await snapshot(state, k);
}

function scheduleSave() {
  if (status === "error") return; // never overwrite stored data we could not read
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 250);
}

export async function flush() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (!state || status === "error") return;
  await saveState(state);
  for (const h of afterSaveHooks) h(state);
}

export function onAfterSave(h: (s: AppState) => void) {
  afterSaveHooks.add(h);
  return () => afterSaveHooks.delete(h);
}

/** Apply a mutation to a copy of the state. Achievements are evaluated after every change. */
export function update(recipe: (draft: AppState) => void, opts: { skipAchievements?: boolean } = {}) {
  if (!state) return;
  const draft = structuredClone(state);
  recipe(draft);
  if (!opts.skipAchievements) evaluateAchievements(draft);
  draft.updatedAt = Date.now();
  state = draft;
  emit();
  scheduleSave();
}

/** Replace the whole state (import / restore). */
export async function replaceState(next: AppState) {
  state = migrate(next);
  if (status === "error") status = "ready";
  loadError = null;
  emit();
  await saveState(state);
}

export function resetToFresh() {
  state = initialState();
  status = "ready";
  loadError = null;
  emit();
  void saveState(state);
}

if (typeof window !== "undefined") {
  const flushNow = () => {
    // write a synchronous copy first: the async IndexedDB write may not finish before the page goes away
    if (saveTimer && state && status !== "error") saveStateSync(state);
    void flush();
  };
  window.addEventListener("pagehide", flushNow);
  window.addEventListener("beforeunload", flushNow);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushNow();
  });
}

const getServerSnapshot = () => null;

export function useAppState(): AppState | null {
  return useSyncExternalStore(subscribe, getState, getServerSnapshot);
}

const getStatusSnapshot = () => status;
export function useStoreStatus() {
  return useSyncExternalStore(subscribe, getStatusSnapshot, () => "idle" as const);
}
