# Weaver Labs — Senior Front-End Developer Test

> **Goal:** Build a production-quality recipe management app that showcases React, Next.js, TypeScript, and modern front-end engineering practices — delivered PR by PR.

---

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 15 (App Router) | Built-in API routes satisfy the backend requirement; native dev + prod modes |
| Language | TypeScript | Required by the test |
| Server State | TanStack Query v5 | Optimistic updates, cache invalidation, minimal re-renders |
| Styling | Tailwind CSS + shadcn/ui | Rapid, consistent UI; `Trash2` icon via lucide-react |
| Data Grid | AG Grid (Community) | Powers recipe and ingredient tables; sorting, filtering, custom cell renderers out of the box |
| Client State | Zustand | UI-only state (selected ingredients, filters, modal open/close); cleanly separated from server state |
| Forms | react-hook-form + Zod | Type-safe form validation with schema inference |
| Backend | Next.js API Routes + JSON file store | Test explicitly states a full backend is not required |
| Component Docs | Storybook 8 | Isolated component development and visual documentation |
| Unit Testing | Jest + React Testing Library | Bonus criterion |
| E2E Testing | Playwright | Bonus criterion |
| CI | GitHub Actions | Lint + type-check on every PR; unit test step added in PR 6 |
| Linting | ESLint + Prettier | Code quality and consistency |
| Containerisation | Docker + docker-compose | `Dockerfile` for production image; `docker-compose.yml` for local dev parity |
| Deployment | Railway | Persistent Node.js server; `fs.writeFile` works in production (unlike Vercel serverless) |

---

## Application Architecture

```
/ (project root)
├── .storybook/
│   ├── main.ts                      → Storybook config (nextjs framework, story globs)
│   └── preview.ts                   → Global decorators, Tailwind import
├── .github/
│   └── workflows/
│       └── ci.yml                   → Lint + type-check (test step added in PR 6)
├── data/
│   └── db.json                      → File-based store (seeded from provided JSON)
├── public/                          → Static assets
├── next.config.ts                   → standalone output, serverExternalPackages
├── jest.config.ts                   → next/jest preset, jsdom environment
├── playwright.config.ts             → base URL, browser config, test dir
├── Dockerfile                       → Production image
├── docker-compose.yml               → Local dev container
│
└── src/
    ├── app/
    │   ├── globals.css              → Global styles + AG Grid theme CSS imports
    │   ├── layout.tsx               → Root layout: wraps <Providers>, renders <Nav>
    │   ├── page.tsx                 → redirect → /recipes
    │   ├── recipes/
    │   │   ├── page.tsx             → Recipe List (table + delete)
    │   │   └── new/
    │   │       └── page.tsx         → New Recipe (form + save)
    │   ├── ingredients/
    │   │   └── page.tsx             → Ingredients (table + add/remove)
    │   └── api/
    │       ├── recipes/
    │       │   ├── route.ts         → GET (list)  POST (create)
    │       │   └── [id]/route.ts    → DELETE
    │       └── ingredients/
    │           ├── route.ts         → GET (list)  POST (add)
    │           └── [id]/route.ts    → DELETE
    │
    ├── components/
    │   ├── Providers.tsx            → "use client" — QueryClientProvider wrapper
    │   ├── layout/
    │   │   └── Nav.tsx              → Shared navigation bar
    │   ├── RecipesTable.tsx         → AG Grid-powered recipes table ("use client")
    │   ├── IngredientsTable.tsx     → AG Grid-powered ingredients table ("use client")
    │   ├── NewRecipeForm.tsx        → ("use client")
    │   └── ui/                      → shadcn/ui primitives
    │
    ├── hooks/
    │   ├── useRecipes.ts            → TanStack Query hooks + mutations
    │   └── useIngredients.ts
    │
    ├── store/
    │   └── useRecipeFormStore.ts    → Zustand store (selected ingredients, form UI state)
    │
    ├── lib/
    │   ├── db.ts                    → Async JSON read/write with mutex (server-only)
    │   ├── types.ts                 → Shared TypeScript types
    │   └── constants.ts             → IngredientCategory union type
    │
    ├── stories/
    │   ├── RecipesTable.stories.tsx     → Added in PR 3
    │   ├── IngredientsTable.stories.tsx → Added in PR 5
    │   └── NewRecipeForm.stories.tsx    → Added in PR 4
    └── e2e/                             → Playwright tests (added in PR 7)
        ├── recipes.spec.ts
        └── ingredients.spec.ts
```

---

## Delivery Plan — PR by PR

All feature branches are cut from `master` and merged back via PR. Each PR is independently reviewable.

Each branch is cut from `master` **after the previous PR is merged** (sequential, not parallel).

```
master ← PR 1 feat/project-setup
       ← PR 2 feat/data-layer          (cut after PR 1 merged)
       ← PR 3 feat/recipes-list        (cut after PR 2 merged)
       ← PR 4 feat/new-recipe          (cut after PR 3 merged)
       ← PR 5 feat/ingredients         (cut after PR 4 merged)
       ← PR 6 feat/unit-tests          (cut after PR 5 merged)
       ← PR 7 feat/e2e-tests           (cut after PR 6 merged)
       ← PR 8 feat/readme-polish       (cut after PR 7 merged)
       ← PR 9 feat/deployment          (cut after PR 8 merged)
```

---

### PR 1 — Project Setup
- Init Next.js 15 with TypeScript, Tailwind CSS, App Router, `src/` directory
- Configure ESLint + Prettier
- Configure `next.config.ts` with `serverExternalPackages` for Node.js `fs`
- Install core dependencies: TanStack Query, `ag-grid-community` + `ag-grid-react`, Zustand, shadcn/ui, lucide-react, react-hook-form, Zod
- `jest.config.ts` with `next/jest` preset + `@testing-library/jest-dom` setup
- `.storybook/main.ts` + `preview.ts` — Storybook 8 with `@storybook/nextjs` adapter + Tailwind support; install with `--legacy-peer-deps` if React 19 peer dep conflict occurs
- `.github/workflows/ci.yml` — lint + type-check only (unit test step added in PR 6 once tests exist)
- `Dockerfile` + `docker-compose.yml`; `output: 'standalone'` in `next.config.ts`
- `components/Providers.tsx` (`"use client"`) wrapping `QueryClientProvider`; referenced from `app/layout.tsx`
- `src/app/page.tsx` — root redirect to `/recipes`
- Skeleton `README.md`

### PR 2 — Data Layer & API Routes
- `data/db.json` seeded with provided ingredients and recipes
- `lib/types.ts` — `Ingredient`, `Recipe`, `RecipeIngredient` interfaces
- `lib/constants.ts` — `IngredientCategory` union type (`"Baking" | "Dairy" | ...`)
- `lib/db.ts` — async JSON read/write with simple async mutex for race condition safety; add `import 'server-only'` at top to prevent accidental client-side import
- API routes: `GET/POST /api/recipes`, `DELETE /api/recipes/[id]`
- API routes: `GET/POST /api/ingredients`, `DELETE /api/ingredients/[id]`
- `hooks/useIngredients.ts` — created here so PR 4 (New Recipe Form) can consume it

### PR 3 — Recipes List Page
- `/recipes` — AG Grid table: name | ingredients | delete (bin icon custom cell renderer)
- AG Grid CSS imports added to `src/app/globals.css`
- `useRecipes` hook: TanStack Query `useQuery` + optimistic `useMutation` for delete
- Shared `Nav` component: Recipes / Ingredients links
- AG Grid loading skeleton and error states
- `RecipesTable.stories.tsx` — populated, empty, and loading states; mock `ResizeObserver` for Storybook jsdom compatibility

### PR 4 — New Recipe Page
- `/recipes/new` — recipe name input + ingredient selector with quantity
- `store/useRecipeFormStore.ts` — Zustand store created here (selected ingredients, quantity, form UI state)
- react-hook-form + Zod schema validation (name required, at least one ingredient)
- Ingredient search/filter from existing ingredient list
- Save → `POST /api/recipes` → redirect to `/recipes`
- Optimistic update with cache invalidation on success
- `NewRecipeForm.stories.tsx` — default, validation error, and submitting states

### PR 5 — Ingredients Page
- `/ingredients` — AG Grid table: name | unit | category | delete (bin icon custom cell renderer)
- Reuses `hooks/useIngredients.ts` from PR 2
- Inline "Add ingredient" form with react-hook-form + Zod validation
- Optimistic add and delete with rollback on error
- `IngredientsTable.stories.tsx` — populated, empty, and loading states; same `ResizeObserver` mock as PR 3

### PR 6 — Unit Tests
- `RecipesTable` — render, delete interaction, optimistic rollback
- `NewRecipeForm` — add ingredient, Zod validation errors, submit
- `IngredientsTable` — add, remove, empty state
- API route handlers with mocked `fs` module
- GitHub Actions CI: add unit test step to workflow (`npm test`)

### PR 7 — E2E Tests (Playwright)
- Install Playwright: `npm install -D @playwright/test` + `npx playwright install`
- `playwright.config.ts` — base URL, chromium browser, `src/e2e/` test directory; add `webServer` config (`command: 'npm run dev'`, `url: 'http://localhost:3000'`, `reuseExistingServer: true`) so CI starts Next.js automatically before tests run
- Full recipe lifecycle: create → view in list → delete
- Ingredient add and remove flow
- Form validation: submit with empty fields
- Navigation between routes

### PR 8 — README + Polish
- Professional README: architecture decisions, assumptions, AI usage, known limitations
- Responsive layout audit (mobile + desktop)
- Accessibility pass (keyboard navigation, ARIA labels, focus management)
- `next build` production verification

### PR 9 — Deployment
- Railway project setup (using Docker image)
- `Dockerfile` must include `COPY data/ ./data/` — `output: 'standalone'` does not copy the data folder automatically
- Environment config (`NODE_ENV`, data path)
- Add live URL to README
- Final PR → master

---

## Key Design Decisions

1. **Next.js over CRA / Vite** — API routes handle the file-based backend natively; no separate server process needed.
2. **Railway over Vercel** — Vercel's serverless functions have a read-only filesystem; `fs.writeFile` fails silently. Railway runs a persistent Node.js server so the JSON store works identically in dev and production.
3. **TanStack Query** — `onMutate` + rollback pattern for optimistic updates directly satisfies the test's "minimize reloads" requirement.
4. **JSON file store with mutex** — `fs/promises` with a simple async mutex prevents concurrent write corruption without requiring a database.
5. **AG Grid over basic HTML table** — Direct match to a JD "nice to have"; adds sorting, filtering, and custom cell renderers with minimal setup. Community edition is free.
6. **Zustand for UI state, TanStack Query for server state** — Clear separation of concerns: Zustand owns ephemeral client state (selected ingredients, filter values), TanStack Query owns everything server-derived. Senior-level pattern.
7. **Docker** — `Dockerfile` + `docker-compose.yml` provide dev/prod environment parity and enable Railway deployment via container image. `output: 'standalone'` in `next.config.ts` produces a minimal production build.
8. **react-hook-form + Zod** — Schema-driven validation keeps form logic type-safe and testable without boilerplate.
9. **Storybook in PR 1, stories per feature** — Setup once early; each component's story ships with the component, not all at the end.
10. **GitHub Actions CI** — Ensures every PR is validated automatically; simulates real team workflow.
11. **Small, focused PRs** — Each PR is independently reviewable and maps to a single concern.

---

## Verification Checklist

- [ ] `npm run lint` — no lint errors
- [ ] `npx tsc --noEmit` — no TypeScript errors
- [ ] `npm run dev` — all routes render without errors
- [ ] `npm run build && npm start` — production build is clean
- [ ] `npm test` — all unit tests pass
- [ ] `npx playwright test` — all E2E tests pass
- [ ] `npm run storybook` — all stories render
- [ ] `docker-compose up` — app runs correctly in container
- [ ] Railway URL — live demo accessible and data persists between requests
