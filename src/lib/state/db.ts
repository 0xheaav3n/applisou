import { openDB, type IDBPDatabase } from "idb";
import type { AppState } from "./types";

/**
 * IndexedDB persistence (local-first).
 * - "state": the current learner state (single record)
 * - "backups": rolling daily snapshots (last 14 days) to protect against accidental loss
 * Falls back to localStorage if IndexedDB is unavailable (e.g. some private browsing modes).
 */

const DB_NAME = "english-odyssey";
const DB_VERSION = 1;
const LS_KEY = "english-odyssey-state";

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> | null {
  if (typeof indexedDB === "undefined") return null;
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("state")) db.createObjectStore("state");
        if (!db.objectStoreNames.contains("backups")) db.createObjectStore("backups");
      },
    }).catch((e) => {
      dbPromise = null;
      throw e;
    });
  }
  return dbPromise;
}

const PENDING_KEY = "english-odyssey-pending";

function readLs(key: string): { updatedAt?: number } | null {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(key) : null;
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loadState(): Promise<unknown | null> {
  let fromDb: { updatedAt?: number } | null = null;
  try {
    const db = await getDb();
    if (db) fromDb = ((await db.get("state", "current")) as { updatedAt?: number } | undefined) ?? null;
  } catch {
    /* fall through */
  }
  // a synchronous copy written when the page was hidden wins if it is newer than the IndexedDB one
  const pending = readLs(PENDING_KEY);
  const candidates = [fromDb, pending, fromDb ? null : readLs(LS_KEY)].filter(Boolean) as { updatedAt?: number }[];
  if (!candidates.length) return null;
  return candidates.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))[0];
}

/** Synchronous emergency write (page being hidden/closed while an async save may not finish). */
export function saveStateSync(state: AppState): void {
  try {
    localStorage.setItem(PENDING_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable */
  }
}

/** Removes the emergency copy once IndexedDB holds the same or newer data. */
function clearPending(updatedAt: number) {
  try {
    const p = readLs(PENDING_KEY);
    if (p && (p.updatedAt ?? 0) <= updatedAt) localStorage.removeItem(PENDING_KEY);
  } catch {
    /* ignore */
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    const db = await getDb();
    if (db) {
      await db.put("state", state, "current");
      clearPending(state.updatedAt);
      return;
    }
  } catch {
    /* fall back */
  }
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable */
  }
}

export async function snapshot(state: AppState, dayKey: string): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return;
    await db.put("backups", { at: Date.now(), state }, dayKey);
    const keys = (await db.getAllKeys("backups")) as string[];
    const sorted = keys.sort();
    for (const k of sorted.slice(0, Math.max(0, sorted.length - 14))) await db.delete("backups", k);
  } catch {
    /* non-critical */
  }
}

export async function listBackups(): Promise<{ key: string; at: number; xp: number; words: number }[]> {
  try {
    const db = await getDb();
    if (!db) return [];
    const keys = (await db.getAllKeys("backups")) as string[];
    const out = [];
    for (const k of keys) {
      const v = (await db.get("backups", k)) as { at: number; state: AppState } | undefined;
      if (v) out.push({ key: k, at: v.at, xp: v.state.xp, words: Object.keys(v.state.srs).length });
    }
    return out.sort((a, b) => b.at - a.at);
  } catch {
    return [];
  }
}

export async function getBackup(key: string): Promise<AppState | null> {
  const db = await getDb();
  if (!db) return null;
  const v = (await db.get("backups", key)) as { state: AppState } | undefined;
  return v?.state ?? null;
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) return await navigator.storage.persist();
  } catch {
    /* ignore */
  }
  return false;
}
