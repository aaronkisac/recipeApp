export const INGREDIENT_CATEGORIES = [
  "Baking",
  "Dairy",
  "Pantry",
  "Meat",
  "Produce",
  "Spice",
] as const;

export const CATEGORY_CLASS: Record<(typeof INGREDIENT_CATEGORIES)[number], string> = {
  Baking: "badge-baking",
  Dairy: "badge-dairy",
  Meat: "badge-meat",
  Produce: "badge-produce",
  Pantry: "badge-pantry",
  Spice: "badge-spice",
};
