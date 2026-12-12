import { expect, test } from "@playwright/test";
import { collectErrors, onboard, unlock } from "./helpers";

test("revision sheets: free sheet, lesson sheet, drilling own lines, mistakes", async ({ page }) => {
  const errors = collectErrors(page);
  await unlock(page);
  await onboard(page);

  // from the vocabulary tab
  await page.goto("/vocabulary");
  await page.getByRole("link", { name: /Fiches de révision/ }).click();
  await expect(page).toHaveURL(/\/sheets$/);
  await expect(page.getByText("Ajoute tes phrases dans une fiche")).toBeVisible();

  // a free sheet, renamed, with one line to drill
  await page.getByRole("button", { name: "Nouvelle fiche" }).click();
  await expect(page).toHaveURL(/\/sheets\/view\?id=sheet-/);
  await page.getByLabel("Titre de la fiche").fill("Phrases de l'écurie");
  await page.getByRole("button", { name: "OK" }).click();
  await expect(page.getByRole("heading", { name: "Phrases de l'écurie" })).toBeVisible();
  await page.getByRole("button", { name: "Ajouter", exact: true }).click();
  await page.getByLabel("En anglais").fill("Could you hold him, please?");
  await page.getByLabel("Traduction (facultatif)").fill("Tu peux le tenir, s'il te plaît ?");
  await page.getByRole("button", { name: "Ajouter à la fiche" }).click();
  await expect(page.getByRole("textbox", { name: "En anglais" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Modifier : Could you hold him, please?" })).toBeVisible();

  await page.getByRole("link", { name: "Réviser mes phrases de cette fiche" }).click();
  await expect(page.getByText("Tu peux le tenir, s'il te plaît ?")).toBeVisible();
  await page.getByLabel("Ta réponse").fill("could you hold him please");
  await page.getByRole("button", { name: "Voir la réponse" }).click();
  await expect(page.getByText("Exactement ça !")).toBeVisible();
  await page.getByRole("button", { name: "Je savais" }).click();
  await expect(page.getByText("1 sur 1")).toBeVisible();

  // nothing due any more: the line comes back tomorrow
  await page.goto("/sheets/train");
  await expect(page.getByText("Rien à revoir pour l'instant")).toBeVisible();

  // a lesson sheet shows the rule and takes personal lines too
  await page.goto("/sheets/view?id=lesson%3Agi-l1");
  await expect(page.getByRole("heading", { name: "To be & have got" })).toBeVisible();
  await expect(page.getByText("Mots de la leçon")).toBeVisible();
  await page.getByRole("button", { name: "Ajouter aux favorites" }).click();
  await expect(page.getByRole("button", { name: "Retirer des favorites" })).toBeVisible();

  // mistakes: empty at first
  await page.goto("/sheets/view?id=mistakes");
  await expect(page.getByText("Aucune erreur à reprendre")).toBeVisible();

  // the list keeps both sheets, and the favourite filter works
  await page.goto("/sheets");
  await page.getByRole("tab", { name: "Favorites" }).click();
  await expect(page.getByRole("link", { name: /To be & have got/ })).toBeVisible();
  await page.getByRole("tab", { name: "Mes fiches" }).click();
  await expect(page.getByRole("link", { name: /Phrases de l'écurie/ })).toBeVisible();

  expect(errors).toEqual([]);
});
