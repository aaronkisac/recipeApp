"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RecipesTable } from "@/components/RecipesTable";
import { useRecipes, useDeleteRecipe } from "@/hooks/useRecipes";
import { useIngredients } from "@/hooks/useIngredients";

export default function RecipesPage() {
  const { data: recipes = [], isLoading: recipesLoading } = useRecipes();
  const { data: ingredients = [], isLoading: ingredientsLoading } = useIngredients();
  const deleteRecipe = useDeleteRecipe();

  const isLoading = recipesLoading || ingredientsLoading;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1
          className="font-bold text-foreground"
          style={{ fontSize: "var(--text-display)" }}
        >
          Recipes
        </h1>
        <Button asChild>
          <Link href="/recipes/new">+ New Recipe</Link>
        </Button>
      </div>

      {isLoading ? (
        <div
          className="flex h-48 items-center justify-center text-muted-foreground"
          style={{ fontSize: "var(--text-body)" }}
        >
          Loading…
        </div>
      ) : (
        <RecipesTable
          recipes={recipes}
          ingredients={ingredients}
          onDelete={(id) => deleteRecipe.mutate(id)}
        />
      )}
    </main>
  );
}
