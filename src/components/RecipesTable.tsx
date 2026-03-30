"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { Recipe, Ingredient, IngredientCategory } from "@/lib/types";

interface Props {
  recipes: Recipe[];
  ingredients: Ingredient[];
  onDelete: (id: string) => void;
  error?: string | null;
}

const CATEGORY_CLASS: Record<IngredientCategory, string> = {
  Baking: "badge-baking",
  Dairy: "badge-dairy",
  Meat: "badge-meat",
  Produce: "badge-produce",
  Pantry: "badge-pantry",
  Spice: "badge-spice",
};

function IngredientBadge({ ingredient }: { ingredient: Ingredient }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium ${CATEGORY_CLASS[ingredient.category]}`}
      style={{ fontSize: "var(--text-small)" }}
    >
      {ingredient.name}
    </span>
  );
}

export function RecipesTable({ recipes, ingredients, onDelete, error }: Props) {
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  const ingredientMap = useMemo(
    () => new Map(ingredients.map((i) => [i.id, i])),
    [ingredients]
  );

  function handleDelete(id: string) {
    setDeletingIds((prev) => new Set(prev).add(id));
    onDelete(id);
  }

  return (
    <div className="space-y-3">
      {error && (
        <div
          className="rounded-md bg-background px-4 py-3 text-[color:var(--color-destructive)]"
          style={{
            backgroundColor: "var(--badge-meat-bg)",
            fontSize: "var(--text-label)",
          }}
        >
          {error}
        </div>
      )}

      {recipes.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-border py-16 text-center">
          <p className="font-medium text-foreground" style={{ fontSize: "var(--text-body)" }}>
            No recipes yet
          </p>
          <p className="text-muted-foreground" style={{ fontSize: "var(--text-label)" }}>
            Click &quot;+ New recipe&quot; to add your first one
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-card">
                <th
                  className="px-4 py-2.5 text-left font-medium uppercase tracking-wide text-muted-foreground"
                  style={{ fontSize: "var(--text-caption)" }}
                >
                  Name
                </th>
                <th
                  className="px-4 py-2.5 text-left font-medium uppercase tracking-wide text-muted-foreground"
                  style={{ fontSize: "var(--text-caption)" }}
                >
                  Ingredients
                </th>
                <th
                  className="px-4 py-2.5 text-left font-medium uppercase tracking-wide text-muted-foreground"
                  style={{ fontSize: "var(--text-caption)", width: "6rem" }}
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {recipes.map((recipe) => {
                const isDeleting = deletingIds.has(recipe.id);
                return (
                  <tr
                    key={recipe.id}
                    className="border-t border-border odd:bg-background even:bg-card"
                  >
                    <td
                      className={cn("px-4 py-3", isDeleting ? "text-muted-foreground" : "text-foreground")}
                      style={{ fontSize: "var(--text-label)" }}
                    >
                      {recipe.name}
                    </td>
                    <td className="px-4 py-3">
                      {!isDeleting && (
                        <div className="flex flex-wrap gap-1">
                          {recipe.ingredients.map(({ ingredientId }) => {
                            const ing = ingredientMap.get(ingredientId);
                            if (!ing) return null;
                            return <IngredientBadge key={ingredientId} ingredient={ing} />;
                          })}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isDeleting ? (
                        <span
                          className="text-muted-foreground"
                          style={{ fontSize: "var(--text-label)" }}
                        >
                          Deleting…
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(recipe.id)}
                          className="cursor-pointer rounded border border-destructive bg-background px-3 py-1 font-medium text-destructive transition-colors hover:bg-destructive/10"
                          style={{ fontSize: "var(--text-label)" }}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
