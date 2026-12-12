import { afterEach, describe, expect, it, vi } from "vitest";
import { accessMode, createToken, safeEqual, verifyToken } from "@/lib/server/access";
import { rateLimit } from "@/lib/server/rateLimit";
import { aiConfig, aiDailyLimit } from "@/lib/server/ai";

afterEach(() => vi.unstubAllEnvs());

describe("access gate", () => {
  it("is open in development without a code, closed in production", () => {
    vi.stubEnv("APP_ACCESS_CODE", "");
    vi.stubEnv("NODE_ENV", "development");
    expect(accessMode()).toBe("open");
    vi.stubEnv("NODE_ENV", "production");
    expect(accessMode()).toBe("misconfigured");
    vi.stubEnv("ALLOW_PUBLIC", "true");
    expect(accessMode()).toBe("open");
    vi.stubEnv("APP_ACCESS_CODE", "secret-code");
    expect(accessMode()).toBe("gated");
  });

  it("signs and verifies tokens, rejects tampering, expiry and other secrets", async () => {
    vi.stubEnv("APP_ACCESS_CODE", "secret-code");
    const t = await createToken();
    expect(await verifyToken(t)).toBe(true);
    const [v, exp, sig] = t.split(".");
    expect(await verifyToken(`${v}.${Number(exp) + 1000}.${sig}`)).toBe(false);
    expect(await verifyToken(`${v}.${exp}.${sig.slice(0, -2)}xx`)).toBe(false);
    expect(await verifyToken(t, (Number(exp) + 10) * 1000)).toBe(false);
    expect(await verifyToken(undefined)).toBe(false);
    vi.stubEnv("APP_ACCESS_CODE", "another-code");
    expect(await verifyToken(t)).toBe(false);
  });

  it("compares strings in constant time semantics", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });
});

describe("rate limit", () => {
  it("blocks after the maximum and resets after the window", () => {
    const now = 1_000_000;
    for (let i = 0; i < 3; i++) expect(rateLimit("t1", 3, 1000, now).ok).toBe(true);
    expect(rateLimit("t1", 3, 1000, now).ok).toBe(false);
    expect(rateLimit("t1", 3, 1000, now + 1001).ok).toBe(true);
  });
});

describe("AI configuration", () => {
  it("is disabled without provider or key, and never needs a key in the client", () => {
    vi.stubEnv("AI_PROVIDER", "");
    expect(aiConfig()).toBeNull();
    vi.stubEnv("AI_PROVIDER", "groq");
    vi.stubEnv("AI_API_KEY", "");
    expect(aiConfig()).toBeNull();
    vi.stubEnv("AI_API_KEY", "k");
    expect(aiConfig()?.baseUrl).toContain("groq.com");
    vi.stubEnv("AI_PROVIDER", "unknown");
    expect(aiConfig()).toBeNull();
  });
  it("caps the daily limit", () => {
    vi.stubEnv("AI_DAILY_LIMIT", "100000");
    expect(aiDailyLimit()).toBe(500);
    vi.stubEnv("AI_DAILY_LIMIT", "abc");
    expect(aiDailyLimit()).toBe(30);
  });
});
