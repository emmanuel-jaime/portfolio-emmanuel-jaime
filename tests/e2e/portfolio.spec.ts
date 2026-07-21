import { expect, test } from "@playwright/test";

test("visitor can explore the portfolio and a project", async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("soluciones que avanzan");
  await expect(page.getByText("Disponible para oportunidades laborales")).toBeVisible();
  await page.goto("/proyectos/stockflow-comercios", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/proyectos\/stockflow-comercios$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("StockFlow Comercios");
  await expect(page.getByRole("heading", { name: "Arquitectura" })).toBeVisible();
});
