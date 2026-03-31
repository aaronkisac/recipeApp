import { test, expect } from "@playwright/test";

// Unique name per test run to avoid conflicts with existing data
const recipeName = `E2E Recipe ${Date.now()}`;

test.describe("Recipe flow", () => {
  test("creates a recipe, verifies it in the list, then deletes it", async ({
    page,
  }) => {
    // ── 1. Navigate to new recipe page ──────────────────────────────────
    await page.goto("/recipes/new");
    await expect(page.getByPlaceholder(/spaghetti/i)).toBeVisible();

    // ── 2. Fill recipe name ──────────────────────────────────────────────
    await page.getByPlaceholder(/spaghetti/i).fill(recipeName);

    // ── 3. Search and add an ingredient ─────────────────────────────────
    await page.getByPlaceholder(/type to search/i).fill("Butter");
    await page.getByRole("button", { name: /butter/i }).click();

    // Ingredient should appear in selected table
    await expect(page.getByRole("cell", { name: "Butter", exact: true })).toBeVisible();

    // ── 4. Save the recipe ───────────────────────────────────────────────
    await page.getByRole("button", { name: /save recipe/i }).click();

    // Should redirect to /recipes
    await expect(page).toHaveURL(/\/recipes/);

    // ── 5. Verify recipe appears in the list ────────────────────────────
    await expect(page.getByText(recipeName)).toBeVisible();

    // ── 6. Delete the recipe ─────────────────────────────────────────────
    const row = page.getByRole("row").filter({ hasText: recipeName });
    await row.getByRole("button", { name: /delete/i }).click();

    // Should show Deleting… then disappear
    await expect(row.getByText("Deleting…")).toBeVisible();
    await expect(page.getByText(recipeName)).not.toBeVisible({ timeout: 5000 });
  });

  test("shows validation error when recipe name is too short", async ({
    page,
  }) => {
    await page.goto("/recipes/new");
    await page.getByPlaceholder(/spaghetti/i).fill("A");
    await page.getByRole("button", { name: /save recipe/i }).click();
    await expect(page.getByText(/at least 2 characters/i)).toBeVisible();
  });

  test("shows error when saving with no ingredients", async ({ page }) => {
    await page.goto("/recipes/new");
    await page.getByPlaceholder(/spaghetti/i).fill("Valid Name");
    await page.getByRole("button", { name: /save recipe/i }).click();
    await expect(page.getByText(/at least one ingredient/i)).toBeVisible();
  });

  test("Cancel button returns to recipes list without saving", async ({
    page,
  }) => {
    await page.goto("/recipes/new");
    await page.getByPlaceholder(/spaghetti/i).fill("Should Not Save");
    await page.getByRole("button", { name: /cancel/i }).click();
    await expect(page).toHaveURL(/\/recipes/);
    await expect(page.getByText("Should Not Save")).not.toBeVisible();
  });
});
