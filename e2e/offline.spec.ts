import { expect, test } from "@playwright/test";
import { onboard, unlock } from "./helpers";

test("works offline once installed (service worker)", async ({ page, context }) => {
  test.setTimeout(180_000);
  await unlock(page);
  await onboard(page);
  // wait until the service worker controls the page and has cached the app shell
  await page.waitForFunction(() => navigator.serviceWorker?.controller !== null, null, { timeout: 30_000 }).catch(async () => {
    await page.reload();
    await page.waitForFunction(() => navigator.serviceWorker?.controller !== null, null, { timeout: 30_000 });
  });
  await page.waitForFunction(
    async () => {
      const keys = await caches.keys();
      for (const k of keys) {
        const c = await caches.open(k);
        if (await c.match("/vocabulary")) return true;
      }
      return false;
    },
    null,
    { timeout: 60_000, polling: 1000 },
  );
  await page.waitForTimeout(3000);

  await context.setOffline(true);
  await page.goto("/vocabulary");
  await expect(page.getByRole("heading", { name: "Vocabulaire" })).toBeVisible();
  await expect(page.getByText(/Hors ligne/)).toBeVisible();
  await page.goto("/lesson?id=br-l1");
  await expect(page.getByText("This Is Come Back")).toBeVisible();
  await page.goto("/");
  await expect(page.getByText("Billet du jour")).toBeVisible();

  // every screen of the app opens without network
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of [
    "/adventure",
    "/world?id=bretagne",
    "/session",
    "/practice?mode=mixed",
    "/vocabulary/review",
    "/vocabulary/discover",
    "/professor",
    "/professor/scenario?id=stable",
    "/collection",
    "/album",
    "/finale",
    "/stable",
    "/yard",
    "/yard/groom",
    "/yard/play",
    "/garden",
    "/event",
    "/boss?world=bretagne",
    "/profile",
  ]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByRole("heading", { name: /Tu es hors ligne/ })).toHaveCount(0);
  }
  expect(errors).toEqual([]);
  await context.setOffline(false);
});
