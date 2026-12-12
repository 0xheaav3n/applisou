import { describe, expect, it } from "vitest";
import { ensureDailyShop, ITEM_BY_ID, ITEMS, itemAvailability, SHOP_SIZE, shopPrice } from "@/lib/engine/gamification";
import { acquireItem } from "@/lib/state/actions";
import { initialState } from "@/lib/state/types";

const day = (d: number) => new Date(2026, 11, d, 10);

describe("daily shop", () => {
  it("picks the same six unowned coin items all day, with outfits and hats", () => {
    const s = initialState();
    expect(ensureDailyShop(s, day(12))).toBe(true);
    const first = s.inventory.shop!;
    expect(first.ids).toHaveLength(SHOP_SIZE);
    expect(new Set(first.ids).size).toBe(SHOP_SIZE);
    for (const id of first.ids) expect(ITEM_BY_ID[id].unlock.type).toBe("coins");
    expect(first.ids.filter((id) => ITEM_BY_ID[id].slot === "outfit").length).toBeGreaterThanOrEqual(2);
    expect(first.ids.filter((id) => ITEM_BY_ID[id].slot === "hat").length).toBeGreaterThanOrEqual(2);
    expect(first.ids).toContain(first.deal);
    expect(ensureDailyShop(s, new Date(2026, 11, 12, 23))).toBe(false);
    expect(s.inventory.shop).toEqual(first);
  });

  it("changes the next day without repeating yesterday", () => {
    const s = initialState();
    ensureDailyShop(s, day(12));
    const yesterday = s.inventory.shop!.ids;
    ensureDailyShop(s, day(13));
    expect(s.inventory.shop!.day).toBe("2026-12-13");
    for (const id of s.inventory.shop!.ids) expect(yesterday).not.toContain(id);
  });

  it("sells only today's items, with the deal 30 % off", () => {
    const s = initialState();
    s.coins = 10_000;
    ensureDailyShop(s, day(12));
    const shop = s.inventory.shop!;
    const outside = ITEMS.find((i) => i.unlock.type === "coins" && !shop.ids.includes(i.id))!;
    expect(itemAvailability(outside, s, day(12)).available).toBe(false);
    const deal = ITEM_BY_ID[shop.deal!];
    const cost = deal.unlock.type === "coins" ? deal.unlock.cost : 0;
    expect(shopPrice(deal, s, day(12))).toBe(Math.round((cost * 0.7) / 5) * 5);
  });

  it("charges the shop price when buying", () => {
    const s = initialState();
    ensureDailyShop(s);
    const deal = ITEM_BY_ID[s.inventory.shop!.deal!];
    s.coins = 1000;
    const price = shopPrice(deal, s);
    expect(acquireItem(s, deal.id)).toBe(true);
    expect(s.coins).toBe(1000 - price);
    expect(s.inventory.owned).toContain(deal.id);
  });
});
