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
  await page.goto("/lesson?id=gi-l1");
  await expect(page.getByText("Hello, I'm New Here")).toBeVisible();
  await page.goto("/");
  await expect(page.getByText("Billet du jour")).toBeVisible();
  await context.setOffline(false);
});
