"use client";

import { useCallback, useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
  type ICellRendererParams,
} from "ag-grid-community";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Recipe, Ingredient } from "@/lib/types";

ModuleRegistry.registerModules([AllCommunityModule]);

interface Props {
  recipes: Recipe[];
  ingredients: Ingredient[];
  onDelete: (id: string) => void;
}

function DeleteCellRenderer({
  data,
  context,
}: ICellRendererParams<Recipe> & { context: { onDelete: (id: string) => void } }) {
  if (!data) return null;
  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 text-muted-foreground hover:text-destructive"
      onClick={() => context.onDelete(data.id)}
      aria-label={`Delete ${data.name}`}
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  );
}

export function RecipesTable({ recipes, ingredients, onDelete }: Props) {
  const gridRef = useRef<AgGridReact<Recipe>>(null);

  const ingredientMap = useMemo(
    () => new Map(ingredients.map((i) => [i.id, i])),
    [ingredients]
  );

  const formatIngredients = useCallback(
    (recipe: Recipe) =>
      recipe.ingredients
        .map(({ ingredientId, quantity }) => {
          const ing = ingredientMap.get(ingredientId);
          if (!ing) return null;
          return `${ing.name} (${quantity} ${ing.unit})`;
        })
        .filter(Boolean)
        .join(", "),
    [ingredientMap]
  );

  const colDefs = useMemo<ColDef<Recipe>[]>(
    () => [
      {
        headerName: "Recipe",
        field: "name",
        flex: 1,
        minWidth: 160,
        sortable: true,
        filter: true,
      },
      {
        headerName: "Ingredients",
        flex: 3,
        minWidth: 240,
        sortable: false,
        valueGetter: ({ data }) => (data ? formatIngredients(data) : ""),
      },
      {
        headerName: "",
        width: 56,
        sortable: false,
        cellRenderer: DeleteCellRenderer,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
      },
    ],
    [formatIngredients]
  );

  return (
    <div
      className="ag-theme-quartz w-full overflow-hidden rounded-lg border border-border"
      style={{ height: 480 }}
    >
      <AgGridReact<Recipe>
        ref={gridRef}
        rowData={recipes}
        columnDefs={colDefs}
        context={{ onDelete }}
        rowHeight={44}
        headerHeight={40}
        suppressCellFocus
        animateRows
      />
    </div>
  );
}
