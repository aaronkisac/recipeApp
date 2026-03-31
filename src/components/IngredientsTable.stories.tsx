import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { IngredientsTable } from "./IngredientsTable";
import type { Ingredient } from "@/lib/types";

const mockIngredients: Ingredient[] = [
  { id: "i1", name: "All-Purpose Flour", unit: "cups", category: "Baking" },
  { id: "i2", name: "Granulated Sugar", unit: "cups", category: "Baking" },
  { id: "i3", name: "Butter", unit: "tbsp", category: "Dairy" },
  { id: "i4", name: "Eggs", unit: "pcs", category: "Dairy" },
  { id: "i5", name: "Olive Oil", unit: "tbsp", category: "Pantry" },
  { id: "i6", name: "Chicken Breast", unit: "grams", category: "Meat" },
  { id: "i7", name: "Romaine Lettuce", unit: "pcs", category: "Produce" },
  { id: "i8", name: "Black Pepper", unit: "tsp", category: "Spice" },
];

const queryClient = new QueryClient();

const meta: Meta<typeof IngredientsTable> = {
  title: "Components/IngredientsTable",
  component: IngredientsTable,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
  args: {
    onAdd: () => {},
    onDelete: (_id, onSettled) => onSettled(),
  },
};

export default meta;
type Story = StoryObj<typeof IngredientsTable>;

export const Default: Story = {
  args: { ingredients: mockIngredients },
};

export const Empty: Story = {
  args: { ingredients: [] },
};

export const WithError: Story = {
  args: {
    ingredients: mockIngredients,
    error: "Failed to add ingredient. Please try again.",
  },
};
