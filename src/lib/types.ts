import { INGREDIENT_CATEGORIES } from "./constants";

export type IngredientCategory = (typeof INGREDIENT_CATEGORIES)[number];

export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  category: IngredientCategory;
}

export interface RecipeIngredient {
  ingredientId: string;
  quantity: number;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: RecipeIngredient[];
}

export interface Db {
  ingredients: Ingredient[];
  recipes: Recipe[];
}
