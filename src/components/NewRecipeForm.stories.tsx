import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NewRecipeForm } from "./NewRecipeForm";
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

const meta: Meta<typeof NewRecipeForm> = {
  title: "Components/NewRecipeForm",
  component: NewRecipeForm,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NewRecipeForm>;

export const Default: Story = {
  args: { allIngredients: mockIngredients },
};
