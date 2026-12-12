"use client";

/**
 * Optional cloud sync with Supabase.
 * - Only active when NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
 *   The anon key is public by design; the data is protected by Row Level Security (see supabase/schema.sql).
 * - No sign-up from the app: the single learner account is created by the owner in the Supabase dashboard.
 * - Learning never waits for the network: the local IndexedDB copy is always the source of truth,
 *   the cloud copy is a mirror that is pushed after saves and pulled when it is newer.
 */
import type { SupabaseClient, Session } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { todayKey } from "./engine/random";
import { snapshot } from "./state/db";
import { getState, onAfterSave, replaceState } from "./state/store";
import { appStateSchema, type AppState } from "./state/types";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const syncConfigured = Boolean(URL_ && KEY);

export interface SyncStatus {
  configured: boolean;
  email: string | null;
  state: "off" | "idle" | "syncing" | "ok" | "error" | "offline";
  lastSync: number | null;
  message: string | null;
}

let status: SyncStatus = { configured: syncConfigured, email: null, state: "off", lastSync: null, message: null };
const listeners = new Set<() => void>();
function set(p: Partial<SyncStatus>) {
  status = { ...status, ...p };
  listeners.forEach((l) => l());
}

let client: SupabaseClient | null = null;
async function getClient(): Promise<SupabaseClient | null> {
  if (!syncConfigured) return null;
  if (client) return client;
  const { createClient } = await import("@supabase/supabase-js");
  client = createClient(URL_!, KEY!, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "eo-auth" } });
  return client;
}

let session: Session | null = null;
let pushTimer: ReturnType<typeof setTimeout> | null = null;
let started = false;

export function startSync(): () => void {
  if (!syncConfigured || started) return () => {};
  started = true;
  let unsubAuth: (() => void) | undefined;
  void (async () => {
    const c = await getClient();
    if (!c) return;
    const { data } = await c.auth.getSession();
    session = data.session;
    set({ email: session?.user.email ?? null, state: session ? "idle" : "off" });
    const sub = c.auth.onAuthStateChange((_e, s) => {
      session = s;
      set({ email: s?.user.email ?? null, state: s ? "idle" : "off" });
    });
    unsubAuth = () => sub.data.subscription.unsubscribe();
    if (session) await syncNow();
  })();
  const unsubSave = onAfterSave(() => {
    if (!session) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => void push(), 5000);
  });
  const onOnline = () => session && void syncNow();
  window.addEventListener("online", onOnline);
  return () => {
    started = false;
    unsubSave();
    unsubAuth?.();
    window.removeEventListener("online", onOnline);
  };
}

async function push(): Promise<void> {
  const c = await getClient();
  const s = getState();
  if (!c || !session || !s) return;
  if (!navigator.onLine) return set({ state: "offline" });
  set({ state: "syncing" });
  const { error } = await c.from("progress").upsert({ user_id: session.user.id, state: s, updated_at: new Date(s.updatedAt).toISOString() });
  if (error) set({ state: "error", message: "Échec de l'envoi : " + error.message });
  else set({ state: "ok", lastSync: Date.now(), message: null });
}

/** Pull the cloud copy; keep whichever is newer. A local snapshot is taken before any replacement. */
export async function syncNow(): Promise<void> {
  const c = await getClient();
  const local = getState();
  if (!c || !session || !local) return;
  if (!navigator.onLine) return set({ state: "offline", message: "Hors ligne : la synchronisation reprendra plus tard." });
  set({ state: "syncing" });
  const { data, error } = await c.from("progress").select("state, updated_at").eq("user_id", session.user.id).maybeSingle();
  if (error) return set({ state: "error", message: "Lecture impossible : " + error.message });
  if (data?.state) {
    const parsed = appStateSchema.safeParse(data.state);
    if (parsed.success && parsed.data.updatedAt > local.updatedAt) {
      await snapshot(local, `${todayKey()}~avant-sync-${Date.now()}`);
      await replaceState(parsed.data as AppState);
      return set({ state: "ok", lastSync: Date.now(), message: "Progression récupérée depuis le cloud." });
    }
  }
  await push();
}

export async function signIn(email: string, password: string): Promise<string | null> {
  const c = await getClient();
  if (!c) return "La synchronisation n'est pas configurée.";
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) return error.message === "Invalid login credentials" ? "Identifiants incorrects." : error.message;
  const { data } = await c.auth.getSession();
  session = data.session;
  set({ email: session?.user.email ?? null, state: "idle" });
  await syncNow();
  return null;
}

export async function signOut(): Promise<void> {
  const c = await getClient();
  await c?.auth.signOut();
  session = null;
  set({ email: null, state: "off", message: null });
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => status,
    () => status,
  );
}
