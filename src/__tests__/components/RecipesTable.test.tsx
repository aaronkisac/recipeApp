import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RecipesTable } from "@/components/RecipesTable";
import type { Ingredient, Recipe } from "@/lib/types";

const ingredients: Ingredient[] = [
  { id: "i1", name: "Flour", unit: "cups", category: "Baking" },
  { id: "i2", name: "Butter", unit: "tbsp", category: "Dairy" },
];

const recipes: Recipe[] = [
  {
    id: "r1",
    name: "Pancakes",
    ingredients: [
      { ingredientId: "i1", quantity: 2 },
      { ingredientId: "i2", quantity: 3 },
    ],
  },
  {
    id: "r2",
    name: "Buttered Toast",
    ingredients: [{ ingredientId: "i2", quantity: 1 }],
  },
];

describe("RecipesTable", () => {
  it("shows empty state when no recipes", () => {
    render(<RecipesTable recipes={[]} ingredients={[]} onDelete={jest.fn()} />);
    expect(screen.getByText("No recipes yet")).toBeInTheDocument();
  });

  it("renders recipe names", () => {
    render(
      <RecipesTable
        recipes={recipes}
        ingredients={ingredients}
        onDelete={jest.fn()}
      />
    );
    expect(screen.getByText("Pancakes")).toBeInTheDocument();
    expect(screen.getByText("Buttered Toast")).toBeInTheDocument();
  });

  it("renders ingredient badges", () => {
    render(
      <RecipesTable
        recipes={recipes}
        ingredients={ingredients}
        onDelete={jest.fn()}
      />
    );
    expect(screen.getByText("Flour")).toBeInTheDocument();
    expect(screen.getAllByText("Butter")).toHaveLength(2);
  });

  it("shows error message when error prop is provided", () => {
    render(
      <RecipesTable
        recipes={[]}
        ingredients={[]}
        onDelete={jest.fn()}
        error="Something went wrong"
      />
    );
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("calls onDelete with recipe id when Delete is clicked", async () => {
    const onDelete = jest.fn();
    render(
      <RecipesTable
        recipes={recipes}
        ingredients={ingredients}
        onDelete={onDelete}
      />
    );
    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await userEvent.click(deleteButtons[0]);
    expect(onDelete).toHaveBeenCalledWith("r1");
  });

  it("shows Deleting… and hides ingredient badges after delete", async () => {
    const onDelete = jest.fn();
    render(
      <RecipesTable
        recipes={recipes}
        ingredients={ingredients}
        onDelete={onDelete}
      />
    );
    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await userEvent.click(deleteButtons[0]);
    expect(screen.getByText("Deleting…")).toBeInTheDocument();
    expect(screen.queryByText("Flour")).not.toBeInTheDocument();
  });
});
