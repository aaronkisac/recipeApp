import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Ingredient } from "@/lib/types";

const QUERY_KEY = ["ingredients"] as const;

async function fetchIngredients(): Promise<Ingredient[]> {
  const res = await fetch("/api/ingredients");
  if (!res.ok) throw new Error("Failed to fetch ingredients");
  return res.json();
}

async function createIngredient(
  data: Omit<Ingredient, "id">
): Promise<Ingredient> {
  const res = await fetch("/api/ingredients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create ingredient");
  return res.json();
}

async function deleteIngredient(id: string): Promise<void> {
  const res = await fetch(`/api/ingredients/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete ingredient");
}

export function useIngredients() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: fetchIngredients });
}

export function useCreateIngredient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createIngredient,
    onMutate: async (newIngredient) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<Ingredient[]>(QUERY_KEY);
      queryClient.setQueryData<Ingredient[]>(QUERY_KEY, (old = []) => [
        ...old,
        { ...newIngredient, id: "optimistic-" + Date.now() },
      ]);
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(QUERY_KEY, context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}

export function useDeleteIngredient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteIngredient,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<Ingredient[]>(QUERY_KEY);
      queryClient.setQueryData<Ingredient[]>(QUERY_KEY, (old = []) =>
        old.filter((i) => i.id !== id)
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(QUERY_KEY, context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}
