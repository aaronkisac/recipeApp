# Weaver Labs — Front-End Technical Test

A recipe and ingredient management app built as part of the Weaver Labs Senior Front-End Developer technical assessment.

## Live Demo

> **https://front-end-test-4hvl.vercel.app**
>
> 📖 **Storybook:** https://storybook-static-one-kappa.vercel.app

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Other commands

| Command | Description |
|---|---|
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm test` | Unit tests (Jest + RTL) |
| `npm run test:e2e` | E2E tests (Playwright) |
| `npm run storybook` | Component explorer (port 6006) |
| `npm run check` | TypeScript + ESLint |

---

## Tech Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router) | Built-in API routes eliminate the need for a separate backend |
| Language | TypeScript | Type safety across client, server, and shared types |
| Server state | TanStack Query v5 | useMutation + onMutate for optimistic updates, automatic cache invalidation |
| Forms | React Hook Form + Zod | Performant forms with schema-driven validation |
| Client state | Zustand v5 | Lightweight store for persisting new-recipe form state across navigation |
| Styling | Tailwind CSS v4 + shadcn/ui | Utility-first CSS with a pre-built accessible component base |
| Backend | Next.js API Routes + fs (JSON) | File-based persistence — no external DB required for this scope |
| Unit tests | Jest + React Testing Library | Component behaviour and API route handler coverage |
| E2E tests | Playwright | Full browser flows: create, verify, delete for both entities |

---

## Architecture

```
src/
├── app/
│   ├── page.tsx                      → redirect → /recipes
│   ├── recipes/
│   │   ├── page.tsx                  → Recipes list
│   │   └── new/page.tsx              → New recipe form
│   ├── ingredients/
│   │   └── page.tsx                  → Ingredients list + add form
│   └── api/
│       ├── recipes/route.ts          → GET, POST
│       ├── recipes/[id]/route.ts     → DELETE
│       ├── ingredients/route.ts      → GET, POST
│       └── ingredients/[id]/route.ts → DELETE
├── components/
│   ├── RecipesTable.tsx
│   ├── IngredientsTable.tsx
│   └── NewRecipeForm.tsx
├── hooks/
│   ├── useRecipes.ts                 → TanStack Query hooks
│   └── useIngredients.ts
├── store/
│   └── newRecipeStore.ts             → Zustand store (draft recipe state)
├── lib/
│   ├── db.ts                         → Async JSON read/write with write queue
│   ├── types.ts                      → Shared TypeScript types
│   └── constants.ts                  → INGREDIENT_CATEGORIES
├── __tests__/                        → Unit tests (Jest + RTL)
└── e2e/                              → Playwright E2E specs
data/
└── db.json                           → File-based data store
```

---

## Key Design Decisions

**Optimistic updates with a minimum delay**
Delete operations use `Promise.all([fetch(...), setTimeout(1000)])` to enforce a minimum 1-second "Deleting..." indicator. This makes the async operation visible without feeling broken on fast connections. The optimistic cache update is intentionally omitted for deletes — the row stays visible with a "Deleting..." overlay until the server confirms, then `invalidateQueries` re-fetches the true state.

**File-based persistence with a write queue**
`lib/db.ts` chains all writes through a `writeQueue` promise to prevent race conditions from concurrent POST/DELETE requests. No external database is needed for this scope.

**Form reset reliability**
React Hook Form's `reset()` updates internal state but can diverge from the DOM with uncontrolled inputs. The `IngredientsTable` form uses `watch()` to make all inputs controlled, so a `reset()` call immediately triggers a re-render and clears the UI.

**Duplicate name validation**
The add-ingredient form performs a case-insensitive client-side check against the current list before making an API call, surfacing an inline field error rather than a server-round-trip error.

**Zustand for draft recipe state**
The new-recipe form uses a Zustand store so partially-filled state persists if the user navigates away and returns. The store is reset on successful save or cancel.

---

## AI Usage

Claude Code (Anthropic) was used as a pair-programming assistant throughout this project. All architectural decisions, component design, and code review were directed by the developer. AI assistance was used for:

- Boilerplate generation (initial component structure, hook scaffolding)
- Debugging react-hook-form controlled vs uncontrolled input behaviour
- Writing test assertions and mock setup for Jest and Playwright
- Drafting this README

All generated output was reviewed, understood, and validated before being committed.

---

## Assumptions

- A full production database was not required; a JSON file store is sufficient for the scope of this test
- The ingredient list is a flat structure with no categories hierarchy beyond the predefined set
- Recipe deletion is permanent (no soft-delete / undo)
- The app is single-user; no authentication or multi-tenant isolation is needed
