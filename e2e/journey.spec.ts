import { expect, test } from "@playwright/test";
import { collectErrors, onboard, unlock, walkRun } from "./helpers";

test("main journey: onboarding, navigation, lesson with resume, review, scenario, backup", async ({ page }) => {
  test.setTimeout(400_000);
  const errors = collectErrors(page);
  await unlock(page);
  await onboard(page);

  // every section opens from the bottom navigation
  for (const [label, heading] of [
    ["Aventure", "Aventure"],
    ["Mots", "Vocabulaire"],
    ["Professeur", "Professeur"],
    ["Profil", "Profil"],
    ["Accueil", "Camille"],
  ]) {
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: label }).click();
    await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
  }
  // the collection opens from the home screen (level pill in the header)
  await page.getByRole("link", { name: /ouvrir la collection/i }).first().click();
  await expect(page.getByRole("heading", { name: "Collection" }).first()).toBeVisible();

  // locked content stays locked
  await page.goto("/lesson?id=br-l2");
  await expect(page.getByText("Leçon verrouillée")).toBeVisible();
  await page.goto("/world?id=gilford");
  await expect(page.getByText(/Réussis l'examen final/).first()).toBeVisible();

  // start the first lesson, answer a few steps, reload: the lesson resumes
  await page.goto("/lesson?id=br-l1");
  await page.getByRole("button", { name: "Commencer" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.waitForTimeout(600);
  await page.reload();
  await expect(page.getByText("On reprend là où tu en étais ?")).toBeVisible();
  await expect(page.getByText(/Étape 4 sur/)).toBeVisible();
  await page.getByRole("button", { name: "Reprendre" }).click();
  await walkRun(page);
  await expect(page.getByRole("heading", { name: /Leçon réussie|Presque/ })).toBeVisible();
  await expect(page.getByText("Score")).toBeVisible();

  // the lesson's words entered spaced repetition: they come back 10 minutes later
  await page.goto("/vocabulary/review");
  await expect(page.getByText("Rien à réviser pour l'instant")).toBeVisible();
  await page.clock.setFixedTime(Date.now() + 16 * 60_000);
  await page.goto("/vocabulary/review");
  await walkRun(page, 120);
  await expect(page.getByRole("heading", { name: "Révision terminée" })).toBeVisible();

  // progress survives a full reload (IndexedDB)
  await page.goto("/profile");
  await page.waitForTimeout(800);
  while (await page.getByRole("button", { name: "Merci !" }).isVisible().catch(() => false)) {
    await page.getByRole("button", { name: "Merci !" }).click();
    await page.waitForTimeout(400);
  }
  await expect(page.getByText("Mots rencontrés")).toBeVisible();
  const words = await page.locator("text=Mots rencontrés").locator("xpath=../..").innerText();
  expect(words).toMatch(/\b1[0-9]\b|\b[2-9][0-9]\b/);

  // dialogues of stops not reached yet stay locked
  await page.goto("/professor/scenario?id=meeting");
  await expect(page.getByText("Dialogue pas encore ouvert")).toBeVisible();

  // once the Brittany exam is passed, Gilford's dialogue opens (the exam itself is covered elsewhere:
  // here its result is written straight into the saved progress)
  // leave the app for a plain file of the same site, so its last save cannot overwrite this one
  await page.goto("/icons/favicon-32.png");
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open("english-odyssey");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const tx = open.result.transaction("state", "readwrite");
          const store = tx.objectStore("state");
          const get = store.get("current");
          get.onsuccess = () => {
            const s = get.result;
            s.bosses.bretagne = { passed: true, bestScore: 90, attempts: 1 };
            s.updatedAt = Date.now();
            store.put(s, "current");
          };
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        };
      }),
  );

  // scripted scenario is clearly labelled and completes
  await page.goto("/professor/scenario?id=stable");
  await expect(page.getByText("Scénario scripté (pas une IA)")).toBeVisible();
  for (let t = 0; t < 5; t++) {
    await page.getByRole("group", { name: "Réponses proposées" }).getByRole("button").first().click();
    await page.getByRole("button", { name: "Continuer" }).click();
  }
  await expect(page.getByText("Conversation terminée")).toBeVisible();

  // first conversation unlocks an achievement, celebrated in a modal
  await expect(page.getByRole("dialog").getByText("Brise-glace")).toBeVisible();
  while (await page.getByRole("button", { name: "Merci !" }).isVisible().catch(() => false)) {
    await page.getByRole("button", { name: "Merci !" }).click();
    await page.waitForTimeout(400);
  }

  // backup export downloads a JSON file
  await page.goto("/profile");
  await page.waitForTimeout(800);
  while (await page.getByRole("button", { name: "Merci !" }).isVisible().catch(() => false)) {
    await page.getByRole("button", { name: "Merci !" }).click();
    await page.waitForTimeout(400);
  }
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Exporter" }).click()]);
  expect(download.suggestedFilename()).toMatch(/^english-odyssey-\d{4}-\d{2}-\d{2}\.json$/);

  expect(errors).toEqual([]);
});

test("boss exam: no feedback during the exam, detailed results at the end", async ({ page }) => {
  test.setTimeout(300_000);
  const errors = collectErrors(page);
  await unlock(page);
  await onboard(page);
  await page.goto("/boss?world=bretagne");
  await expect(page.getByText("Ce n'est pas un diplôme ni une certification officielle.")).toBeVisible();
  await page.getByRole("button", { name: "Commencer l'examen" }).click();
  await walkRun(page);
  await expect(page.getByRole("heading", { name: /Examen réussi|Pas encore/ })).toBeVisible();
  await expect(page.getByText("Détail par compétence")).toBeVisible();
  expect(errors).toEqual([]);
});
