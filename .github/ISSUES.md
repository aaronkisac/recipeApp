# GitHub Issues — Create These Manually

Go to: https://github.com/weaver-lab/front-end-test-4hVL/issues/new

---

## Issue 1

**Title:** feat: project setup
**Label:** enhancement

**Body:**
```
## Goal
Initialize Next.js 15 with all core dependencies and tooling.

## Tasks
- [ ] Init Next.js 15 with TypeScript, Tailwind CSS, App Router, `src/` directory
- [ ] Configure ESLint + Prettier
- [ ] Configure `next.config.ts` (serverExternalPackages, standalone output)
- [ ] Install: TanStack Query, ag-grid-community + ag-grid-react, Zustand, shadcn/ui, lucide-react, react-hook-form, Zod
- [ ] jest.config.ts with next/jest preset + @testing-library/jest-dom
- [ ] .storybook/main.ts + preview.ts (Storybook 8, @storybook/nextjs, --legacy-peer-deps if needed)
- [ ] .github/workflows/ci.yml — lint + type-check only
- [ ] Dockerfile + docker-compose.yml
- [ ] components/Providers.tsx ("use client") wrapping QueryClientProvider
- [ ] src/app/page.tsx — redirect to /recipes
- [ ] Skeleton README.md

## Acceptance Criteria
- [ ] `npm run dev` starts without errors
- [ ] `npm run lint` passes
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run storybook` opens without errors
```

---

## Issue 2

**Title:** feat: data layer and API routes
**Label:** enhancement

**Body:**
```
## Goal
Set up file-based JSON store, TypeScript types, and all API route handlers.

## Tasks
- [ ] data/db.json seeded with provided ingredients and recipes
- [ ] lib/types.ts — Ingredient, Recipe, RecipeIngredient interfaces
- [ ] lib/constants.ts — IngredientCategory union type
- [ ] lib/db.ts — async JSON read/write with mutex; add `import 'server-only'` at top
- [ ] GET /api/recipes, POST /api/recipes
- [ ] DELETE /api/recipes/[id]
- [ ] GET /api/ingredients, POST /api/ingredients
- [ ] DELETE /api/ingredients/[id]
- [ ] hooks/useIngredients.ts — TanStack Query hooks (created here for PR 4 to consume)

## Acceptance Criteria
- [ ] All API routes return correct status codes
- [ ] `npx tsc --noEmit` passes
```

---

## Issue 3

**Title:** feat: recipes list page
**Label:** enhancement

**Body:**
```
## Goal
Build the /recipes page with AG Grid table and delete functionality.

## Tasks
- [ ] /recipes — AG Grid table: name | ingredients | delete (Trash2 icon renderer)
- [ ] AG Grid CSS imports added to src/app/globals.css
- [ ] hooks/useRecipes.ts — TanStack Query useQuery + optimistic useMutation for delete
- [ ] Nav component: Recipes / Ingredients links
- [ ] AG Grid loading skeleton and error states
- [ ] RecipesTable.stories.tsx — populated, empty, loading states; mock ResizeObserver

## Acceptance Criteria
- [ ] Recipes load and display in table
- [ ] Delete removes row optimistically with rollback on error
- [ ] Stories render in Storybook
```

---

## Issue 4

**Title:** feat: new recipe page
**Label:** enhancement

**Body:**
```
## Goal
Build the /recipes/new form with ingredient selector and Zod validation.

## Tasks
- [ ] /recipes/new route — recipe name input + ingredient selector with quantity
- [ ] store/useRecipeFormStore.ts — Zustand store (selected ingredients, quantity, form UI state)
- [ ] react-hook-form + Zod schema (name required, at least one ingredient)
- [ ] Ingredient search/filter from existing ingredient list
- [ ] Save → POST /api/recipes → redirect to /recipes
- [ ] Optimistic update with cache invalidation on success
- [ ] NewRecipeForm.stories.tsx — default, validation error, submitting states

## Acceptance Criteria
- [ ] Validation errors show correctly
- [ ] Successful save redirects to /recipes
- [ ] New recipe appears in list immediately (optimistic)
```

---

## Issue 5

**Title:** feat: ingredients page
**Label:** enhancement

**Body:**
```
## Goal
Build the /ingredients page with AG Grid table and inline add form.

## Tasks
- [ ] /ingredients — AG Grid table: name | unit | category | delete
- [ ] Reuses hooks/useIngredients.ts from PR 2
- [ ] Inline "Add ingredient" form with react-hook-form + Zod
- [ ] Optimistic add and delete with rollback on error
- [ ] IngredientsTable.stories.tsx — populated, empty, loading states; ResizeObserver mock

## Acceptance Criteria
- [ ] Add ingredient form validates and submits
- [ ] Delete removes row optimistically with rollback on error
- [ ] Stories render in Storybook
```

---

## Issue 6

**Title:** feat: unit tests
**Label:** enhancement, testing

**Body:**
```
## Goal
Add Jest + React Testing Library unit tests for all components and API routes.

## Tasks
- [ ] RecipesTable — render, delete interaction, optimistic rollback
- [ ] NewRecipeForm — add ingredient, Zod validation errors, submit
- [ ] IngredientsTable — add, remove, empty state
- [ ] API route handlers with mocked fs module
- [ ] GitHub Actions CI: add `npm test` step to ci.yml

## Acceptance Criteria
- [ ] `npm test` passes with no failures
- [ ] CI runs tests on every PR going forward
```

---

## Issue 7

**Title:** feat: e2e tests (Playwright)
**Label:** enhancement, testing

**Body:**
```
## Goal
Add Playwright E2E tests covering all critical user flows.

## Tasks
- [ ] npm install -D @playwright/test + npx playwright install
- [ ] playwright.config.ts — base URL, chromium, src/e2e/ dir, webServer config
- [ ] src/e2e/recipes.spec.ts — create → view in list → delete
- [ ] src/e2e/ingredients.spec.ts — add ingredient → verify → remove
- [ ] Form validation: submit with empty fields
- [ ] Navigation between routes

## Acceptance Criteria
- [ ] `npx playwright test` passes all specs
```

---

## Issue 8

**Title:** feat: README and polish
**Label:** enhancement, documentation

**Body:**
```
## Goal
Professional README, responsive audit, accessibility pass, production build verification.

## Tasks
- [ ] README: architecture decisions, assumptions, AI usage, known limitations
- [ ] Responsive layout audit (mobile + desktop breakpoints)
- [ ] Accessibility pass (keyboard navigation, ARIA labels, focus management)
- [ ] `next build` production verification — no errors
- [ ] Add live URL to README once PR 9 is done

## Acceptance Criteria
- [ ] `npm run build && npm start` runs cleanly
- [ ] No obvious a11y issues (tab order, aria-labels on icon buttons)
```

---

## Issue 9

**Title:** feat: deployment (Railway)
**Label:** enhancement, deployment

**Body:**
```
## Goal
Deploy to Railway via Docker image; verify data persists between requests.

## Tasks
- [ ] Railway project setup (deploy via Docker image)
- [ ] Verify Dockerfile includes `COPY data/ ./data/`
- [ ] Environment config (NODE_ENV, data path)
- [ ] Add live URL to README
- [ ] Final PR → master

## Acceptance Criteria
- [ ] Live URL accessible
- [ ] Create a recipe → refresh → recipe still exists (data persists)
- [ ] All routes work in production
```
