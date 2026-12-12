import { expect, test } from "@playwright/test";

test("private access: every page and API needs the access code", async ({ page, request }) => {
  const api = await request.get("/api/professor");
  expect(api.status()).toBe(401);
  expect((await request.get("/api/health")).status()).toBe(200);

  await page.goto("/vocabulary");
  await expect(page).toHaveURL(/\/unlock$/);
  await page.getByLabel("Code d'accès").fill("wrong-code");
  await page.getByRole("button", { name: "Entrer" }).click();
  await expect(page.getByText("Code incorrect")).toBeVisible();

  await page.getByLabel("Code d'accès").fill("e2e-code");
  await page.getByRole("button", { name: "Entrer" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText("The English Odyssey").first()).toBeVisible();

  // the cookie is httpOnly: not readable from scripts
  expect(await page.evaluate(() => document.cookie)).not.toContain("eo_access");
  const status = await page.evaluate(() => fetch("/api/professor").then((r) => r.json()));
  expect(status.enabled).toBe(false);
});
