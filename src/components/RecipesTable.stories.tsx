import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RecipesTable } from "./RecipesTable";
import type { Recipe, Ingredient } from "@/lib/types";

const mockIngredients: Ingredient[] = [
  { id: "i1", name: "Flour", unit: "g", category: "Baking" },
  { id: "i2", name: "Eggs", unit: "pcs", category: "Dairy" },
  { id: "i3", name: "Butter", unit: "g", category: "Dairy" },
  { id: "i4", name: "Chicken Breast", unit: "g", category: "Meat" },
  { id: "i5", name: "Olive Oil", unit: "ml", category: "Pantry" },
  { id: "i6", name: "Tomato", unit: "pcs", category: "Produce" },
];

const mockRecipes: Recipe[] = [
  {
    id: "r1",
    name: "Chocolate Cake",
    ingredients: [
      { ingredientId: "i1", quantity: 200 },
      { ingredientId: "i2", quantity: 3 },
      { ingredientId: "i6", quantity: 0 },
    ],
  },
  {
    id: "r2",
    name: "Greek Salad",
    ingredients: [
      { ingredientId: "i6", quantity: 2 },
      { ingredientId: "i5", quantity: 30 },
    ],
  },
  {
    id: "r3",
    name: "Pancakes",
    ingredients: [
      { ingredientId: "i1", quantity: 200 },
      { ingredientId: "i2", quantity: 2 },
      { ingredientId: "i3", quantity: 30 },
    ],
  },
];

const meta: Meta<typeof RecipesTable> = {
  component: RecipesTable,
  title: "Components/RecipesTable",
  parameters: { layout: "padded" },
  args: {
    recipes: mockRecipes,
    ingredients: mockIngredients,
    onDelete: (id) => console.log("delete", id),
    error: null,
  },
};

export default meta;
type Story = StoryObj<typeof RecipesTable>;

export const Default: Story = {};

export const Empty: Story = {
  args: { recipes: [] },
};

export const WithError: Story = {
  args: {
    error: "Delete failed — recipe restored. Please try again.",
  },
};
