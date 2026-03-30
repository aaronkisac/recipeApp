"use client";

import { NewRecipeForm } from "@/components/NewRecipeForm";

export default function NewRecipePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1
        className="mb-6 font-bold text-foreground"
        style={{ fontSize: "var(--text-display)" }}
      >
        New recipe
      </h1>
      <div className="rounded-lg bg-background p-6">
        <NewRecipeForm />
      </div>
    </main>
  );
}
