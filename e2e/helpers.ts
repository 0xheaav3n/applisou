import { expect, type Page } from "@playwright/test";

export async function unlock(page: Page) {
  await page.goto("/");
  await expect(page).toHaveURL(/\/unlock$/);
  await page.getByLabel("Code d'accès").fill("e2e-code");
  await page.getByRole("button", { name: "Entrer" }).click();
  await expect(page).toHaveURL(/\/$/);
}

export async function onboard(page: Page, name = "Camille") {
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByPlaceholder("Ton prénom").fill(name);
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("button", { name: "Commencer l'aventure" }).click();
  await expect(page.getByText("Billet du jour")).toBeVisible();
}

export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Answers whatever exercise is on screen (not necessarily correctly) until the run ends. */
export async function walkRun(page: Page, maxSteps = 250): Promise<void> {
  const click = async (name: string) => {
    const b = page.getByRole("button", { name, exact: true }).first();
    if ((await b.count()) && (await b.isVisible()) && (await b.isEnabled())) {
      return b.click({ timeout: 3000 }).then(() => true, () => false);
    }
    return false;
  };
  // Step changes animate (exit then enter): wait for the previous step to leave the DOM.
  const tap = (l: ReturnType<Page["locator"]>) => l.click({ timeout: 3000 }).then(() => true, () => false);
  for (let i = 0; i < maxSteps; i++) {
    await page.waitForTimeout(450);
    if (!(await page.getByRole("progressbar", { name: "Progression" }).isVisible().catch(() => false))) {
      if (await click("Merci !")) continue;
      return;
    }
    if (await click("Merci !")) continue;
    if (await click("Continuer")) continue;
    let advanced = false;
    for (const n of ["Commencer", "C'est parti", "Aux questions"]) if ((advanced = await click(n))) break;
    if (advanced) continue;
    const radios = page.getByRole("radio");
    if (await radios.count()) {
      if (!(await tap(radios.first()))) continue;
      if (await click("Vérifier")) continue;
    }
    if (await page.getByText("Associe chaque mot à sa traduction").isVisible().catch(() => false)) {
      const cols = page.locator("main .grid.grid-cols-2 > div");
      const left = cols.nth(0).locator("button:enabled");
      const right = cols.nth(1).locator("button:enabled");
      for (let g = 0; (await left.count()) && g < 40; g++) {
        if (!(await tap(left.first()))) break;
        const rc = await right.count();
        if (!rc || !(await tap(right.nth(g % rc)))) break;
        await page.waitForTimeout(550);
      }
      continue;
    }
    const text = page.getByLabel("Ton texte");
    if (await text.isVisible().catch(() => false)) {
      await text.fill("I usually get up early because I work at the bakery. Yesterday I went to the market and bought some bread. Next weekend I am going to visit my friends in the village.");
      if ((await click("Valider")) || (await click("Rendre ma copie"))) continue;
    }
    for (const n of ["Pas maintenant", "Passer", "J'ai répété à voix haute"]) if ((advanced = await click(n))) break;
    if (advanced) continue;
    const input = page.locator("main textarea[aria-label='Ta réponse'], main input[aria-label='Réponse']");
    if (await input.count()) {
      if (!(await input.first().fill("answer", { timeout: 3000 }).then(() => true, () => false))) continue;
      if (await click("Vérifier")) continue;
    }
    const tiles = page.locator("main button.border-2:enabled:not([role=radio])");
    for (let k = 0; k < 10 && (await tiles.count()); k++) {
      if (!(await tap(tiles.last()))) break;
      if (await page.getByRole("button", { name: "Vérifier", exact: true }).isEnabled().catch(() => false)) break;
    }
    await click("Vérifier");
  }
  throw new Error("run did not finish");
}
