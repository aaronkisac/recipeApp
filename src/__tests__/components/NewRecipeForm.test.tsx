const mockPush = jest.fn();
const mockMutate = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("@/hooks/useIngredients", () => ({
  useIngredients: () => ({ data: [] }),
}));

jest.mock("@/hooks/useRecipes", () => ({
  useCreateRecipe: () => ({
    mutate: mockMutate,
    isPending: false,
  }),
}));

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import { NewRecipeForm } from "@/components/NewRecipeForm";
import { useNewRecipeStore } from "@/store/newRecipeStore";
import type { Ingredient } from "@/lib/types";

const mockIngredients: Ingredient[] = [
  { id: "i1", name: "Flour", unit: "cups", category: "Baking" },
  { id: "i2", name: "Butter", unit: "tbsp", category: "Dairy" },
];

beforeEach(() => {
  act(() => {
    useNewRecipeStore.getState().reset();
  });
  mockPush.mockClear();
  mockMutate.mockClear();
});

describe("NewRecipeForm", () => {
  it("shows validation error when recipe name is too short", async () => {
    render(<NewRecipeForm allIngredients={mockIngredients} />);
    await userEvent.type(
      screen.getByPlaceholderText(/spaghetti/i),
      "A" // 1 char — below min(2)
    );
    await userEvent.click(screen.getByRole("button", { name: /save recipe/i }));
    expect(
      screen.getByText(/at least 2 characters/i)
    ).toBeInTheDocument();
  });

  it("shows error when saving with no ingredients selected", async () => {
    render(<NewRecipeForm allIngredients={mockIngredients} />);
    await userEvent.type(
      screen.getByPlaceholderText(/spaghetti/i),
      "My Recipe"
    );
    await userEvent.click(screen.getByRole("button", { name: /save recipe/i }));
    expect(
      screen.getByText(/at least one ingredient/i)
    ).toBeInTheDocument();
  });

  it("shows ingredient search results when typing", async () => {
    render(<NewRecipeForm allIngredients={mockIngredients} />);
    await userEvent.type(screen.getByPlaceholderText(/type to search/i), "fl");
    expect(screen.getByRole("button", { name: /flour/i })).toBeInTheDocument();
  });

  it("adds ingredient to selected list when badge is clicked", async () => {
    render(<NewRecipeForm allIngredients={mockIngredients} />);
    await userEvent.type(screen.getByPlaceholderText(/type to search/i), "fl");
    await userEvent.click(screen.getByRole("button", { name: /flour/i }));
    expect(screen.getByText("Selected ingredients")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Flour" })).toBeInTheDocument();
  });

  it("calls mutate with correct data on valid submit", async () => {
    render(<NewRecipeForm allIngredients={mockIngredients} />);
    await userEvent.type(
      screen.getByPlaceholderText(/spaghetti/i),
      "Test Recipe"
    );
    await userEvent.type(screen.getByPlaceholderText(/type to search/i), "bu");
    await userEvent.click(screen.getByRole("button", { name: /butter/i }));
    await userEvent.click(screen.getByRole("button", { name: /save recipe/i }));
    expect(mockMutate).toHaveBeenCalledWith(
      {
        name: "Test Recipe",
        ingredients: [{ ingredientId: "i2", quantity: 1 }],
      },
      expect.objectContaining({
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      })
    );
  });
});
