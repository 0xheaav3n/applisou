/**
 * Optional AI professor — server side only. The API key never leaves the server.
 * Supported: any OpenAI-compatible chat API (Groq, OpenRouter, Mistral, local Ollama…) and Google Gemini.
 * Pick a provider with a free tier and do not enable billing on that account.
 */

export type ProviderId = "groq" | "openrouter" | "mistral" | "openai-compatible" | "gemini";

interface ProviderConfig {
  id: ProviderId;
  label: string;
  baseUrl: string;
  model: string;
  key: string;
}

const DEFAULTS: Record<ProviderId, { label: string; baseUrl: string; model: string }> = {
  groq: { label: "Groq", baseUrl: "https://api.groq.com/openai/v1", model: "llama-3.3-70b-versatile" },
  openrouter: { label: "OpenRouter", baseUrl: "https://openrouter.ai/api/v1", model: "meta-llama/llama-3.3-70b-instruct:free" },
  mistral: { label: "Mistral", baseUrl: "https://api.mistral.ai/v1", model: "mistral-small-latest" },
  "openai-compatible": { label: "API compatible OpenAI", baseUrl: "", model: "" },
  gemini: { label: "Google Gemini", baseUrl: "https://generativelanguage.googleapis.com/v1beta", model: "gemini-2.0-flash" },
};

export function aiConfig(): ProviderConfig | null {
  const id = (process.env.AI_PROVIDER ?? "").trim().toLowerCase() as ProviderId;
  const key = (process.env.AI_API_KEY ?? "").trim();
  if (!id || !(id in DEFAULTS)) return null;
  const d = DEFAULTS[id];
  const baseUrl = (process.env.AI_BASE_URL || d.baseUrl).replace(/\/+$/, "");
  const model = process.env.AI_MODEL || d.model;
  // a key is required except for a self-hosted OpenAI-compatible server (e.g. Ollama)
  if (!baseUrl || !model || (!key && id !== "openai-compatible")) return null;
  return { id, label: d.label, baseUrl, model, key };
}

export function aiDailyLimit(): number {
  const n = Number(process.env.AI_DAILY_LIMIT ?? 30);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, 500) : 30;
}

export interface ChatMsg {
  role: "system" | "user" | "assistant";
  content: string;
}

const MAX_TOKENS = 700;

export async function complete(cfg: ProviderConfig, messages: ChatMsg[]): Promise<string> {
  const signal = AbortSignal.timeout(25_000);
  if (cfg.id === "gemini") {
    const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
    const contents = messages
      .filter((m) => m.role !== "system")
      .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
    const r = await fetch(`${cfg.baseUrl}/models/${encodeURIComponent(cfg.model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": cfg.key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: MAX_TOKENS, temperature: 0.6 } }),
      signal,
    });
    if (!r.ok) throw new Error(`provider ${r.status}`);
    const data = (await r.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    return data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim() ?? "";
  }
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (cfg.key) headers.authorization = `Bearer ${cfg.key}`;
  const r = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: "POST",
    headers,
    body: JSON.stringify({ model: cfg.model, messages, max_tokens: MAX_TOKENS, temperature: 0.6 }),
    signal,
  });
  if (!r.ok) throw new Error(`provider ${r.status}`);
  const data = (await r.json()) as { choices?: { message?: { content?: string } }[] };
  return data.choices?.[0]?.message?.content?.trim() ?? "";
}

export function systemPrompt(mode: "chat" | "correct" | "explain", level: string, scenario?: string): string {
  const base = `Tu es le professeur d'anglais bienveillant de l'application "The English Odyssey". Ton élève est francophone, niveau actuel ${level} (objectif C1). Sois précis, encourageant et concis. N'invente jamais de statistiques ni de niveau officiel.`;
  if (mode === "correct")
    return `${base}
Corrige le texte anglais de l'élève. Réponds en français avec :
1) une version corrigée complète du texte (en anglais) ;
2) une liste courte des erreurs (citation → correction → explication simple) ;
3) une ou deux suggestions pour rendre le texte plus naturel à son niveau.
Ne réécris pas tout dans un style trop avancé.`;
  if (mode === "explain")
    return `${base}
Explique en français, en 120 mots maximum, pourquoi la réponse attendue est correcte et en quoi celle de l'élève est fausse. Donne une règle simple et deux exemples en anglais.`;
  if (scenario)
    return `${base}
Jeu de rôle : ${scenario}
Reste dans ton personnage et réponds en anglais, en 1 à 3 phrases adaptées au niveau ${level}, en posant une question pour faire avancer la conversation. Si l'élève fait une erreur importante, ajoute à la fin une ligne "✏️ " suivie de la correction et d'une explication très brève en français.`;
  return `${base}
Converse en anglais avec l'élève (phrases adaptées au niveau ${level}). Si l'élève écrit en français ou pose une question de grammaire, réponds en français avec des exemples en anglais. Si l'élève fait une erreur importante en anglais, ajoute à la fin une ligne "✏️ " avec la correction et une explication très brève en français.`;
}
