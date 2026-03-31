"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { INGREDIENT_CATEGORIES } from "@/lib/constants";
import type { Ingredient, IngredientCategory } from "@/lib/types";

const schema = z.object({
  name: z.string().min(1, "Required"),
  unit: z.string().min(1, "Required"),
  category: z.string().min(1, "Required"),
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
  ingredients: Ingredient[];
  onAdd: (data: Omit<Ingredient, "id">, onSuccess: () => void) => void | Promise<void>;
  onDelete: (id: string, onSettled: () => void) => void;
  isAdding?: boolean;
  error?: string | null;
}

export function IngredientsTable({
  ingredients,
  onAdd,
  onDelete,
  isAdding,
  error,
}: Props) {
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { name: "", unit: "", category: "" },
  });

  const watchedName = watch("name");
  const watchedUnit = watch("unit");
  const watchedCategory = watch("category");

  function handleDelete(id: string) {
    setDeletingIds((prev) => new Set(prev).add(id));
    onDelete(id, () => setDeletingIds((prev) => { const next = new Set(prev); next.delete(id); return next; }));
  }

  function onSubmit(values: FormValues) {
    const duplicate = ingredients.some(
      (ing) => ing.name.toLowerCase() === values.name.trim().toLowerCase()
    );
    if (duplicate) {
      setError("name", { message: "An ingredient with this name already exists" });
      return;
    }
    onAdd(
      { name: values.name.trim(), unit: values.unit, category: values.category as IngredientCategory },
      () => reset({ name: "", unit: "", category: "" })
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div
          className="rounded-md px-4 py-3 text-destructive"
          style={{
            backgroundColor: "var(--badge-meat-bg)",
            fontSize: "var(--text-label)",
          }}
        >
          {error}
        </div>
      )}

      {/* Add ingredient form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-lg border border-border bg-background p-4"
      >
        <p
          className="mb-3 font-semibold text-foreground"
          style={{ fontSize: "var(--text-label)" }}
        >
          Add ingredient
        </p>
        <div className="flex items-end gap-3">
          <div className="flex-1 space-y-1">
            <label
              className="font-medium text-foreground"
              style={{ fontSize: "var(--text-small)" }}
            >
              Name <span className="text-destructive">*</span>
            </label>
            <input
              {...register("name")}
              value={watchedName}
              placeholder="e.g. Butter"
              className={cn(
                inputBase,
                errors.name ? "border-destructive" : "border-border"
              )}
              style={{ fontSize: "var(--text-label)" }}
            />
            <p
              className="min-h-[1.125rem] text-destructive"
              style={{ fontSize: "var(--text-small)" }}
            >
              {errors.name?.message ?? ""}
            </p>
          </div>

          <div className="w-32 space-y-1">
            <label
              className="font-medium text-foreground"
              style={{ fontSize: "var(--text-small)" }}
            >
              Unit <span className="text-destructive">*</span>
            </label>
            <input
              {...register("unit")}
              value={watchedUnit}
              placeholder="e.g. cups"
              className={cn(
                inputBase,
                errors.unit ? "border-destructive" : "border-border"
              )}
              style={{ fontSize: "var(--text-label)" }}
            />
            <p
              className="min-h-[1.125rem] text-destructive"
              style={{ fontSize: "var(--text-small)" }}
            >
              {errors.unit ? "Required" : ""}
            </p>
          </div>

          <div className="w-40 space-y-1">
            <label
              className="font-medium text-foreground"
              style={{ fontSize: "var(--text-small)" }}
            >
              Category <span className="text-destructive">*</span>
            </label>
            <select
              {...register("category")}
              value={watchedCategory}
              className={cn(
                inputBase,
                errors.category ? "border-destructive" : "border-border"
              )}
              style={{ fontSize: "var(--text-label)" }}
            >
              <option value="" disabled>
                Select…
              </option>
              {INGREDIENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <p
              className="min-h-[1.125rem] text-destructive"
              style={{ fontSize: "var(--text-small)" }}
            >
              {errors.category ? "Required" : ""}
            </p>
          </div>

          <Button
            type="submit"
            disabled={isAdding}
            className="mb-[1.375rem] h-11 shrink-0 cursor-pointer px-5"
          >
            {isAdding ? "Adding…" : "+ Add"}
          </Button>
        </div>
      </form>

      {/* Ingredients table */}
      <div className="overflow-hidden rounded-lg border border-border bg-background">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-card">
              {["Name", "Unit", "Category", "Action"].map((h) => (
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
            {ingredients.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-12 text-center text-muted-foreground"
                  style={{ fontSize: "var(--text-label)" }}
                >
                  No ingredients yet. Add your first ingredient above.
                </td>
              </tr>
            ) : (
              ingredients.map((ing) => {
                const isDeleting = deletingIds.has(ing.id);
                return (
                  <tr
                    key={ing.id}
                    className="border-t border-border odd:bg-background even:bg-card"
                  >
                    <td
                      className={cn(
                        "px-4 py-3",
                        isDeleting ? "text-muted-foreground" : "text-foreground"
                      )}
                      style={{ fontSize: "var(--text-label)" }}
                    >
                      {ing.name}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3",
                        isDeleting ? "text-muted-foreground" : "text-foreground"
                      )}
                      style={{ fontSize: "var(--text-label)" }}
                    >
                      {ing.unit}
                    </td>
                    <td className="px-4 py-3">
                      {!isDeleting && (
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 font-medium",
                            CATEGORY_CLASS[ing.category]
                          )}
                          style={{ fontSize: "var(--text-small)" }}
                        >
                          {ing.category}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isDeleting ? (
                        <span
                          className="text-muted-foreground"
                          style={{ fontSize: "var(--text-label)" }}
                        >
                          Deleting…
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(ing.id)}
                          className="cursor-pointer rounded border border-destructive bg-background px-3 py-1 font-medium text-destructive transition-colors hover:bg-destructive/10"
                          style={{ fontSize: "var(--text-label)" }}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
