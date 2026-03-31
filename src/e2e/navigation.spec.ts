import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("redirects root to /recipes", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/recipes/);
  });

  test("navigates from Recipes to Ingredients via nav link", async ({
    page,
  }) => {
    await page.goto("/recipes");
    await page.getByRole("link", { name: /ingredients/i }).click();
    await expect(page).toHaveURL(/\/ingredients/);
    await expect(
      page.getByRole("heading", { name: /ingredients/i })
    ).toBeVisible();
  });

  test("navigates from Ingredients to Recipes via nav link", async ({
    page,
  }) => {
    await page.goto("/ingredients");
    await page.getByRole("link", { name: /recipes/i }).click();
    await expect(page).toHaveURL(/\/recipes/);
    await expect(
      page.getByRole("heading", { name: /recipes/i })
    ).toBeVisible();
  });

  test("navigates to New Recipe page via + New recipe button", async ({
    page,
  }) => {
    await page.goto("/recipes");
    await page.getByRole("link", { name: /new recipe/i }).click();
    await expect(page).toHaveURL(/\/recipes\/new/);
  });
});
