import { afterEach, describe, expect, it, vi } from "vitest";
import { rateLimit } from "@/lib/server/rateLimit";
import { aiConfig, aiDailyLimit } from "@/lib/server/ai";

afterEach(() => vi.unstubAllEnvs());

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
