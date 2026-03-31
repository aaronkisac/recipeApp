"use client";

import { useState } from "react";
import { IngredientsTable } from "@/components/IngredientsTable";
import { useIngredients, useCreateIngredient, useDeleteIngredient } from "@/hooks/useIngredients";

export default function IngredientsPage() {
  const [addError, setAddError] = useState<string | null>(null);
  const { data: ingredients = [], isLoading } = useIngredients();
  const createIngredient = useCreateIngredient();
  const deleteIngredient = useDeleteIngredient();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1
        className="mb-6 font-bold text-foreground"
        style={{ fontSize: "var(--text-display)" }}
      >
        Ingredients
      </h1>

      {isLoading ? (
        <div
          className="flex h-48 items-center justify-center text-muted-foreground"
          style={{ fontSize: "var(--text-body)" }}
        >
          Loading…
        </div>
      ) : (
        <IngredientsTable
          ingredients={ingredients}
          onAdd={async (data, onSuccess) => {
            setAddError(null);
            try {
              await createIngredient.mutateAsync(data);
              onSuccess();
            } catch {
              setAddError("Failed to add ingredient. Please try again.");
            }
          }}
          onDelete={(id, onSettled) => {
            deleteIngredient.mutate(id, {
              onSettled,
              onError: () => setAddError("Failed to delete ingredient. Please try again."),
            });
          }}
          isAdding={createIngredient.isPending}
          error={addError}
        />
      )}
    </main>
  );
}
