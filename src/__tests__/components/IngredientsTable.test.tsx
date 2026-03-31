import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IngredientsTable } from "@/components/IngredientsTable";
import type { Ingredient } from "@/lib/types";

const mockIngredients: Ingredient[] = [
  { id: "i1", name: "Flour", unit: "cups", category: "Baking" },
  { id: "i2", name: "Butter", unit: "tbsp", category: "Dairy" },
];

describe("IngredientsTable", () => {
  it("shows empty state when no ingredients", () => {
    render(
      <IngredientsTable
        ingredients={[]}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
      />
    );
    expect(
      screen.getByText(/No ingredients yet/i)
    ).toBeInTheDocument();
  });

  it("renders ingredient names and units", () => {
    render(
      <IngredientsTable
        ingredients={mockIngredients}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
      />
    );
    expect(screen.getByText("Flour")).toBeInTheDocument();
    expect(screen.getByText("Butter")).toBeInTheDocument();
    expect(screen.getByText("cups")).toBeInTheDocument();
    expect(screen.getByText("tbsp")).toBeInTheDocument();
  });

  it("renders category badges", () => {
    render(
      <IngredientsTable
        ingredients={mockIngredients}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
      />
    );
    // Use selector: 'span' to distinguish badge from the <option> in the category select
    expect(screen.getByText("Baking", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("Dairy", { selector: "span" })).toBeInTheDocument();
  });

  it("shows error message when error prop is provided", () => {
    render(
      <IngredientsTable
        ingredients={[]}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
        error="Failed to add ingredient. Please try again."
      />
    );
    expect(
      screen.getByText("Failed to add ingredient. Please try again.")
    ).toBeInTheDocument();
  });

  it("shows Required validation errors when Add is clicked with empty form", async () => {
    render(
      <IngredientsTable
        ingredients={[]}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: /add/i }));
    expect(screen.getAllByText("Required")).toHaveLength(3);
  });

  it("shows duplicate error when ingredient with same name already exists", async () => {
    render(
      <IngredientsTable
        ingredients={mockIngredients}
        onAdd={jest.fn()}
        onDelete={jest.fn()}
      />
    );
    await userEvent.type(
      screen.getByPlaceholderText("e.g. Butter"),
      "flour" // lowercase — case-insensitive check
    );
    await userEvent.type(screen.getByPlaceholderText("e.g. cups"), "cups");
    await userEvent.selectOptions(screen.getByRole("combobox"), "Baking");
    await userEvent.click(screen.getByRole("button", { name: /add/i }));
    expect(
      screen.getByText(/already exists/i)
    ).toBeInTheDocument();
  });

  it("calls onAdd with correct data when form is valid", async () => {
    const onAdd = jest.fn();
    render(
      <IngredientsTable
        ingredients={[]}
        onAdd={onAdd}
        onDelete={jest.fn()}
      />
    );
    await userEvent.type(screen.getByPlaceholderText("e.g. Butter"), "Sugar");
    await userEvent.type(screen.getByPlaceholderText("e.g. cups"), "tbsp");
    await userEvent.selectOptions(screen.getByRole("combobox"), "Baking");
    await userEvent.click(screen.getByRole("button", { name: /add/i }));
    expect(onAdd).toHaveBeenCalledWith(
      { name: "Sugar", unit: "tbsp", category: "Baking" },
      expect.any(Function)
    );
  });

  it("calls onDelete with id and callback when Delete is clicked", async () => {
    const onDelete = jest.fn();
    render(
      <IngredientsTable
        ingredients={mockIngredients}
        onAdd={jest.fn()}
        onDelete={onDelete}
      />
    );
    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await userEvent.click(deleteButtons[0]);
    expect(onDelete).toHaveBeenCalledWith("i1", expect.any(Function));
  });

  it("shows Deleting… state after delete is clicked", async () => {
    const onDelete = jest.fn();
    render(
      <IngredientsTable
        ingredients={mockIngredients}
        onAdd={jest.fn()}
        onDelete={onDelete}
      />
    );
    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await userEvent.click(deleteButtons[0]);
    expect(screen.getByText("Deleting…")).toBeInTheDocument();
  });
});
