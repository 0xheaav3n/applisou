import { NextResponse } from "next/server";
import { z } from "zod";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessMode, createToken, safeEqual } from "@/lib/server/access";
import { clientIp, rateLimit } from "@/lib/server/rateLimit";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ mode: accessMode() });
}

const body = z.object({ code: z.string().min(1).max(200) });

export async function POST(req: Request) {
  const mode = accessMode();
  if (mode === "misconfigured") return NextResponse.json({ error: "L'accès n'est pas configuré sur le serveur (APP_ACCESS_CODE manquant)." }, { status: 503 });
  if (mode === "open") return NextResponse.json({ ok: true });

  const rl = rateLimit(`unlock:${clientIp(req)}`, 8, 15 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: `Trop d'essais. Réessaie dans ${Math.ceil(rl.retryAfter / 60)} min.` }, { status: 429 });

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Code manquant." }, { status: 400 });
  if (!safeEqual(parsed.data.code.trim(), process.env.APP_ACCESS_CODE!)) {
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Code incorrect." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, await createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ACCESS_COOKIE);
  return res;
}
