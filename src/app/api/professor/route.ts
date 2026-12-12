import { NextResponse } from "next/server";
import { z } from "zod";
import { aiConfig, aiDailyLimit, complete, systemPrompt, type ChatMsg } from "@/lib/server/ai";
import { clientIp, rateLimit } from "@/lib/server/rateLimit";

export const dynamic = "force-dynamic";

/** Status only: whether an AI provider is configured. Never returns the key. */
export async function GET() {
  const cfg = aiConfig();
  return NextResponse.json({ enabled: !!cfg && aiDailyLimit() > 0, provider: cfg?.label, model: cfg?.model, dailyLimit: aiDailyLimit() }, { headers: { "cache-control": "no-store" } });
}

const msg = z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) });
const body = z.object({
  mode: z.enum(["chat", "correct", "explain"]),
  messages: z.array(msg).max(14).optional(),
  text: z.string().max(4000).optional(),
  prompt: z.string().max(400).optional(),
  scenario: z.string().max(600).optional(),
  level: z.enum(["A2", "B1", "B2", "C1"]).optional(),
});

export async function POST(req: Request) {
  const cfg = aiConfig();
  if (!cfg) return NextResponse.json({ error: "Le professeur IA n'est pas configuré." }, { status: 503 });
  const limit = aiDailyLimit();
  const rl = rateLimit(`ai:${clientIp(req)}`, limit, 24 * 60 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: `Limite quotidienne atteinte (${limit} demandes).` }, { status: 429 });
  const burst = rateLimit(`ai-burst:${clientIp(req)}`, 6, 60 * 1000);
  if (!burst.ok) return NextResponse.json({ error: "Trop de demandes en une minute. Patiente un instant." }, { status: 429 });

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  const { mode, messages = [], text, prompt, scenario, level = "B1" } = parsed.data;

  const chat: ChatMsg[] = [{ role: "system", content: systemPrompt(mode, level, scenario) }];
  if (mode === "chat") {
    if (!messages.length || messages[messages.length - 1].role !== "user") return NextResponse.json({ error: "Message manquant." }, { status: 400 });
    chat.push(...messages);
  } else {
    if (!text?.trim()) return NextResponse.json({ error: "Texte manquant." }, { status: 400 });
    chat.push({ role: "user", content: mode === "correct" && prompt ? `Sujet : ${prompt}\n\nTexte de l'élève :\n${text}` : text });
  }

  try {
    const reply = await complete(cfg, chat);
    if (!reply) return NextResponse.json({ error: "Réponse vide du fournisseur IA." }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (e) {
    const m = e instanceof Error ? e.message : "";
    const status = /429/.test(m) ? 429 : 502;
    return NextResponse.json({ error: status === 429 ? "Le quota gratuit du fournisseur IA est atteint. Réessaie plus tard." : "Le fournisseur IA ne répond pas. Réessaie plus tard." }, { status });
  }
}
