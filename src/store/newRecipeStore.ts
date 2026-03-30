import { create } from "zustand";

export interface DraftIngredient {
  ingredientId: string;
  quantity: number;
}

interface NewRecipeStore {
  name: string;
  ingredients: DraftIngredient[];
  setName: (name: string) => void;
  addIngredient: (ingredientId: string) => void;
  removeIngredient: (ingredientId: string) => void;
  setQuantity: (ingredientId: string, quantity: number) => void;
  reset: () => void;
}

export const useNewRecipeStore = create<NewRecipeStore>((set) => ({
  name: "",
  ingredients: [],
  setName: (name) => set({ name }),
  addIngredient: (ingredientId) =>
    set((state) => {
      if (state.ingredients.some((i) => i.ingredientId === ingredientId)) {
        return state;
      }
      return {
        ingredients: [...state.ingredients, { ingredientId, quantity: 1 }],
      };
    }),
  removeIngredient: (ingredientId) =>
    set((state) => ({
      ingredients: state.ingredients.filter(
        (i) => i.ingredientId !== ingredientId
      ),
    })),
  setQuantity: (ingredientId, quantity) =>
    set((state) => ({
      ingredients: state.ingredients.map((i) =>
        i.ingredientId === ingredientId ? { ...i, quantity } : i
      ),
    })),
  reset: () => set({ name: "", ingredients: [] }),
}));
