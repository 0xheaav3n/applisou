/**
 * Private access gate (server only).
 * The learner unlocks the app once with APP_ACCESS_CODE; the server then sets an httpOnly,
 * HMAC-signed cookie. No account database, no public registration.
 */
export const ACCESS_COOKIE = "eo_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

export type AccessMode = "open" | "gated" | "misconfigured";

export function accessMode(): AccessMode {
  if (process.env.APP_ACCESS_CODE) return "gated";
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_PUBLIC === "true") return "open";
  return "misconfigured";
}

const enc = new TextEncoder();

function b64url(buf: ArrayBuffer): string {
  let s = "";
  for (const b of new Uint8Array(buf)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function key(): Promise<CryptoKey> {
  // the signing secret: ACCESS_SECRET if provided, else derived from the access code
  const secret = process.env.ACCESS_SECRET || `eo:${process.env.APP_ACCESS_CODE ?? ""}`;
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string): Promise<string> {
  return b64url(await crypto.subtle.sign("HMAC", await key(), enc.encode(payload)));
}

/** Constant-time string comparison. */
export function safeEqual(a: string, b: string): boolean {
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export async function createToken(now = Date.now()): Promise<string> {
  const exp = Math.floor(now / 1000) + ACCESS_MAX_AGE;
  const payload = `v1.${exp}`;
  return `${payload}.${await sign(payload)}`;
}

export async function verifyToken(token: string | undefined, now = Date.now()): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp * 1000 < now) return false;
  return safeEqual(parts[2], await sign(`${parts[0]}.${parts[1]}`));
}

export async function hasAccess(cookieValue: string | undefined): Promise<boolean> {
  const mode = accessMode();
  if (mode === "open") return true;
  if (mode === "misconfigured") return false;
  return verifyToken(cookieValue);
}
