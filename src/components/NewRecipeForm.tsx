"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useNewRecipeStore } from "@/store/newRecipeStore";
import { useIngredients } from "@/hooks/useIngredients";
import { useCreateRecipe } from "@/hooks/useRecipes";
import type { Ingredient, IngredientCategory } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
});

type FormValues = z.infer<typeof schema>;

const CATEGORY_CLASS: Record<IngredientCategory, string> = {
  Baking: "badge-baking",
  Dairy: "badge-dairy",
  Meat: "badge-meat",
  Produce: "badge-produce",
  Pantry: "badge-pantry",
  Spice: "badge-spice",
};

const inputBase =
  "w-full rounded border bg-background px-3 py-2 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30";

interface Props {
  allIngredients?: Ingredient[];
}

export function NewRecipeForm({ allIngredients }: Props) {
  const router = useRouter();
  const { data: fetchedIngredients = [] } = useIngredients();
  const ingredients = allIngredients ?? fetchedIngredients;

  const store = useNewRecipeStore();
  const createRecipe = useCreateRecipe();

  const [search, setSearch] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ingredientsError, setIngredientsError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: store.name },
  });

  const filtered = search.trim()
    ? ingredients.filter(
        (i) =>
          i.name.toLowerCase().includes(search.toLowerCase()) &&
          !store.ingredients.some((s) => s.ingredientId === i.id)
      )
    : [];

  function validateIngredients(): boolean {
    if (store.ingredients.length === 0) {
      setIngredientsError("Add at least one ingredient");
      return false;
    }
    const hasInvalidQty = store.ingredients.some(
      (i) => !i.quantity || i.quantity <= 0
    );
    if (hasInvalidQty) {
      setIngredientsError("All quantities must be a positive number");
      return false;
    }
    setIngredientsError(null);
    return true;
  }

  function onSubmit(values: FormValues) {
    if (!validateIngredients()) return;
    setSubmitError(null);
    createRecipe.mutate(
      { name: values.name, ingredients: store.ingredients },
      {
        onSuccess: () => {
          store.reset();
          router.push("/recipes");
        },
        onError: () =>
          setSubmitError("Failed to save recipe. Please try again."),
      }
    );
  }

  function handleCancel() {
    store.reset();
    router.push("/recipes");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit, () => validateIngredients())} className="space-y-6">
      {/* Recipe name */}
      <div className="space-y-1.5">
        <label
          className="font-medium text-foreground"
          style={{ fontSize: "var(--text-label)" }}
        >
          Recipe name <span className="text-destructive">*</span>
        </label>
        <input
          {...register("name", {
            onChange: (e) => store.setName(e.target.value),
          })}
          placeholder="e.g. Spaghetti Bolognese"
          className={cn(
            inputBase,
            errors.name ? "border-destructive" : "border-border"
          )}
          style={{ fontSize: "var(--text-label)" }}
        />
        {errors.name && (
          <p
            className="text-destructive"
            style={{ fontSize: "var(--text-small)" }}
          >
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Ingredient search */}
      <div className="space-y-1.5">
        <label
          className="font-medium text-foreground"
          style={{ fontSize: "var(--text-label)" }}
        >
          Search ingredients
        </label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type to search…"
          className={cn(inputBase, "border-border")}
          style={{ fontSize: "var(--text-label)" }}
        />
        {filtered.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {filtered.map((ing) => (
              <button
                key={ing.id}
                type="button"
                onClick={() => {
                  store.addIngredient(ing.id);
                  setSearch("");
                  setIngredientsError(null);
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center rounded-full px-2 py-0.5 font-medium transition-opacity hover:opacity-75",
                  CATEGORY_CLASS[ing.category]
                )}
                style={{ fontSize: "var(--text-small)" }}
              >
                {ing.name}
              </button>
            ))}
          </div>
        )}
        {ingredientsError && (
          <p
            className="text-destructive"
            style={{ fontSize: "var(--text-small)" }}
          >
            {ingredientsError}
          </p>
        )}
      </div>

      {/* Selected ingredients table */}
      {store.ingredients.length > 0 && (
        <div className="space-y-2">
          <p
            className="font-medium text-foreground"
            style={{ fontSize: "var(--text-label)" }}
          >
            Selected ingredients
          </p>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-card">
                  {["Name", "Quantity", "Unit", ""].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-left font-medium uppercase tracking-wide text-muted-foreground"
                      style={{ fontSize: "var(--text-caption)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {store.ingredients.map(({ ingredientId, quantity }) => {
                  const ing = ingredients.find((i) => i.id === ingredientId);
                  if (!ing) return null;
                  return (
                    <tr
                      key={ingredientId}
                      className="border-t border-border odd:bg-background even:bg-card"
                    >
                      <td
                        className="px-4 py-2.5 text-foreground"
                        style={{ fontSize: "var(--text-label)" }}
                      >
                        {ing.name}
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          type="number"
                          min="0.01"
                          step="any"
                          value={quantity}
                          onChange={(e) =>
                            store.setQuantity(
                              ingredientId,
                              parseFloat(e.target.value) || 0
                            )
                          }
                          className={cn(
                            "w-20 rounded border px-2 py-1 text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30",
                            !quantity || quantity <= 0
                              ? "border-destructive bg-background"
                              : "border-border bg-background"
                          )}
                          style={{ fontSize: "var(--text-label)" }}
                        />
                      </td>
                      <td
                        className="px-4 py-2.5 text-muted-foreground"
                        style={{ fontSize: "var(--text-label)" }}
                      >
                        {ing.unit}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => store.removeIngredient(ingredientId)}
                          className="cursor-pointer text-lg leading-none text-muted-foreground transition-colors hover:text-destructive"
                          aria-label={`Remove ${ing.name}`}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {submitError && (
        <div
          className="rounded-md px-4 py-3 text-destructive"
          style={{
            backgroundColor: "var(--badge-meat-bg)",
            fontSize: "var(--text-label)",
          }}
        >
          {submitError}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-11 px-5"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="h-11 px-5"
          disabled={createRecipe.isPending}
        >
          {createRecipe.isPending ? "Saving…" : "Save recipe"}
        </Button>
      </div>
    </form>
  );
}
