"use client";

/**
 * Client side of the optional AI professor.
 * The browser never sees an API key: it only talks to /api/professor, which holds the key server-side.
 * No request is ever sent automatically — every call is triggered by an explicit learner action.
 */
import { useEffect, useState } from "react";
import { todayKey } from "./engine/random";
import { getState, update } from "./state/store";

export interface AiStatus {
  enabled: boolean;
  provider?: string;
  model?: string;
  dailyLimit: number;
}

let cached: AiStatus | null = null;
let inflight: Promise<AiStatus> | null = null;

export function fetchAiStatus(): Promise<AiStatus> {
  if (cached) return Promise.resolve(cached);
  if (inflight) return inflight;
  inflight = fetch("/api/professor", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : { enabled: false, dailyLimit: 0 }))
    .catch(() => ({ enabled: false, dailyLimit: 0 }))
    .then((s: AiStatus) => {
      // only cache a definitive answer obtained online
      if (navigator.onLine) cached = s;
      inflight = null;
      return s;
    });
  return inflight;
}

export function useAiStatus(): AiStatus | null {
  const [s, setS] = useState<AiStatus | null>(cached);
  useEffect(() => {
    let alive = true;
    void fetchAiStatus().then((v) => alive && setS(v));
    return () => {
      alive = false;
    };
  }, []);
  return s;
}

export function aiCallsToday(): number {
  const p = getState()?.professor.aiCalls;
  return p && p.date === todayKey() ? p.count : 0;
}

export type AiMode = "chat" | "correct" | "explain";

export interface AiRequest {
  mode: AiMode;
  messages?: { role: "user" | "assistant"; content: string }[];
  text?: string;
  prompt?: string;
  scenario?: string;
  level?: string;
}

export async function askAi(req: AiRequest): Promise<{ reply?: string; error?: string }> {
  const status = await fetchAiStatus();
  if (!status.enabled) return { error: "Le professeur IA n'est pas configuré." };
  if (aiCallsToday() >= status.dailyLimit) return { error: `Limite quotidienne atteinte (${status.dailyLimit} demandes). Le professeur scripté reste disponible.` };
  if (!navigator.onLine) return { error: "Hors ligne : le professeur IA a besoin d'une connexion." };
  update(
    (s) => {
      const k = todayKey();
      const cur = s.professor.aiCalls;
      s.professor.aiCalls = cur && cur.date === k ? { date: k, count: cur.count + 1 } : { date: k, count: 1 };
    },
    { skipAchievements: true },
  );
  try {
    const r = await fetch("/api/professor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(req) });
    const data = (await r.json().catch(() => ({}))) as { reply?: string; error?: string };
    if (!r.ok) return { error: data.error ?? `Erreur ${r.status}` };
    return data;
  } catch {
    return { error: "Impossible de joindre le professeur IA." };
  }
}
