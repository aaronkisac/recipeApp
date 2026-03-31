import { test, expect } from "@playwright/test";

const ingredientName = `E2E Ingredient ${Date.now()}`;

test.describe("Ingredients flow", () => {
  test("adds an ingredient, verifies it in the list, then deletes it", async ({
    page,
  }) => {
    await page.goto("/ingredients");

    // ── 1. Fill the add form ─────────────────────────────────────────────
    await page.getByPlaceholder("e.g. Butter").fill(ingredientName);
    await page.getByPlaceholder("e.g. cups").fill("kg");
    await page.getByRole("combobox").selectOption("Produce");

    // ── 2. Submit ────────────────────────────────────────────────────────
    await page.getByRole("button", { name: /add/i }).click();

    // ── 3. Verify appears in table ───────────────────────────────────────
    await expect(page.getByRole("cell", { name: ingredientName })).toBeVisible();
    await expect(page.getByRole("cell", { name: "kg" })).toBeVisible();

    // ── 4. Verify form is cleared after add ──────────────────────────────
    await expect(page.getByPlaceholder("e.g. Butter")).toHaveValue("");
    await expect(page.getByPlaceholder("e.g. cups")).toHaveValue("");

    // ── 5. Delete the ingredient ─────────────────────────────────────────
    const row = page.getByRole("row").filter({ hasText: ingredientName });
    await row.getByRole("button", { name: /delete/i }).click();

    // Should show Deleting… then disappear (1s minimum delay)
    await expect(row.getByText("Deleting…")).toBeVisible();
    await expect(
      page.getByRole("cell", { name: ingredientName })
    ).not.toBeVisible({ timeout: 5000 });
  });

  test("shows Required validation errors when Add is clicked with empty form", async ({
    page,
  }) => {
    await page.goto("/ingredients");
    await page.getByRole("button", { name: /add/i }).click();
    const requiredErrors = page.getByText("Required");
    await expect(requiredErrors).toHaveCount(3);
  });

  test("shows duplicate error when ingredient name already exists", async ({
    page,
  }) => {
    await page.goto("/ingredients");
    // "Butter" is in the seed data
    await page.getByPlaceholder("e.g. Butter").fill("Butter");
    await page.getByPlaceholder("e.g. cups").fill("tbsp");
    await page.getByRole("combobox").selectOption("Dairy");
    await page.getByRole("button", { name: /add/i }).click();
    await expect(page.getByText(/already exists/i)).toBeVisible();
  });
});
