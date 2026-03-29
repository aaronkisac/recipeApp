#!/bin/bash
# Run from project root: bash .github/create-issues.sh

REPO="weaver-lab/front-end-test-4hVL"

gh issue create --repo $REPO \
  --title "feat: project setup" \
  --label "enhancement" \
  --body "## User Story
As a developer, I want a fully configured project skeleton so that I can start building features immediately without worrying about tooling setup.

## Context
This is the foundation PR. Every subsequent PR depends on this being correct. Getting the config right here (TypeScript strict mode, ESLint rules, Storybook adapter, CI pipeline) prevents pain in later PRs.

## Tasks

**Next.js & Language**
- [ ] Init Next.js 15 with TypeScript, Tailwind CSS, App Router, \`src/\` directory
- [ ] Configure ESLint + Prettier — consistent code style across all PRs
- [ ] Configure \`next.config.ts\`: \`serverExternalPackages: ['fs']\` for Node.js fs access, \`output: 'standalone'\` for Docker

**Dependencies**
- [ ] TanStack Query v5 — server state management + optimistic updates
- [ ] \`ag-grid-community\` + \`ag-grid-react\` — data tables (recipes + ingredients)
- [ ] Zustand — client UI state (form selections, modal state)
- [ ] shadcn/ui + lucide-react — UI primitives + Trash2 delete icon
- [ ] react-hook-form + Zod — type-safe form validation

**Testing Setup**
- [ ] \`jest.config.ts\` with \`next/jest\` preset + jsdom environment
- [ ] Install \`@testing-library/react\`, \`@testing-library/jest-dom\`

**Storybook Setup**
- [ ] Install Storybook 8 with \`@storybook/nextjs\` adapter (use \`--legacy-peer-deps\` if React 19 peer dep conflict)
- [ ] \`.storybook/main.ts\` — configure story globs (\`src/**/*.stories.tsx\`), nextjs framework
- [ ] \`.storybook/preview.ts\` — import \`globals.css\` so Tailwind works in stories

**Infrastructure**
- [ ] \`.github/workflows/ci.yml\` — lint + type-check on every PR (no tests yet, added in PR 6)
- [ ] \`Dockerfile\` — production image based on \`node:20-alpine\`, copies standalone output
- [ ] \`docker-compose.yml\` — local dev container with volume mount

**App Shell**
- [ ] \`components/Providers.tsx\` (\`\"use client\"\`) — wraps \`QueryClientProvider\`; needed because \`layout.tsx\` is a Server Component and cannot use hooks directly
- [ ] \`src/app/layout.tsx\` — root layout renders \`<Providers>\` + \`<Nav>\`
- [ ] \`src/app/page.tsx\` — root route redirects to \`/recipes\`
- [ ] Skeleton \`README.md\`

## Acceptance Criteria
- [ ] \`npm run dev\` starts without errors
- [ ] \`npm run lint\` passes with zero warnings
- [ ] \`npx tsc --noEmit\` passes
- [ ] \`npm run storybook\` opens Storybook at localhost:6006 without errors
- [ ] \`docker-compose up\` builds and starts the app"

gh issue create --repo $REPO \
  --title "feat: data layer and API routes" \
  --label "enhancement" \
  --body "## User Story
As a user, I want my recipe and ingredient data to be saved and retrieved reliably so that my data persists between page reloads and browser sessions.

## Context
The app uses a JSON file as its database (\`data/db.json\`). This is intentional — the test spec says a full backend is not required. A simple async mutex prevents race conditions when multiple requests try to write simultaneously. All API routes live inside Next.js so no separate server is needed.

## Tasks

**Data Store**
- [ ] \`data/db.json\` — seed file with provided ingredients (20+) and recipes (5+); lives at project root so Node.js \`fs\` can resolve the path in both dev and production
- [ ] \`lib/db.ts\` — \`readDb()\` and \`writeDb()\` helpers using \`fs/promises\`; async mutex prevents concurrent write corruption; add \`import 'server-only'\` at top to prevent accidental client-side import (would crash the browser)

**TypeScript Types**
- [ ] \`lib/types.ts\` — \`Ingredient\`, \`Recipe\`, \`RecipeIngredient\` interfaces shared across API routes and frontend hooks
- [ ] \`lib/constants.ts\` — \`IngredientCategory\` union type (\`\"Baking\" | \"Dairy\" | \"Pantry\" | \"Meat\" | \"Produce\" | \"Spice\"\`)

**API Routes**
- [ ] \`GET /api/recipes\` — returns full recipe list with nested ingredients
- [ ] \`POST /api/recipes\` — creates new recipe, validates body shape
- [ ] \`DELETE /api/recipes/[id]\` — removes recipe by id, 404 if not found
- [ ] \`GET /api/ingredients\` — returns full ingredient list
- [ ] \`POST /api/ingredients\` — adds new ingredient
- [ ] \`DELETE /api/ingredients/[id]\` — removes ingredient by id

**Frontend Hook**
- [ ] \`hooks/useIngredients.ts\` — TanStack Query \`useQuery\` + \`useMutation\` hooks; created in this PR (not PR 5) because the New Recipe Form (PR 4) needs to query ingredients when selecting what to add to a recipe

## Acceptance Criteria
- [ ] \`GET /api/recipes\` returns seeded data with status 200
- [ ] \`POST /api/recipes\` creates a recipe and it appears on next GET
- [ ] \`DELETE /api/recipes/[id]\` returns 404 for unknown id
- [ ] Same behaviour for ingredients endpoints
- [ ] \`npx tsc --noEmit\` passes"

gh issue create --repo $REPO \
  --title "feat: recipes list page" \
  --label "enhancement" \
  --body "## User Story
As a user, I want to see all my recipes in a sortable table so that I can quickly find and manage them, and delete ones I no longer need.

## Context
AG Grid is used instead of a plain HTML table because it provides sorting, filtering, and custom cell renderers out of the box — and it directly matches a JD nice-to-have. The delete action uses TanStack Query's optimistic update pattern: the row disappears immediately on click, and reappears (rollback) if the API call fails — this satisfies the test's 'minimize reloads' requirement.

## Tasks

**Page & Table**
- [ ] \`/recipes\` page renders \`<RecipesTable>\` (client component) inside a server page
- [ ] AG Grid columns: Recipe Name | Ingredients (comma-separated) | Delete
- [ ] Delete column: custom cell renderer with \`Trash2\` icon from lucide-react; clicking calls delete mutation
- [ ] AG Grid theme CSS imported in \`src/app/globals.css\` so styles load globally

**Data & State**
- [ ] \`hooks/useRecipes.ts\` — \`useQuery\` fetches recipe list; \`useMutation\` handles delete with \`onMutate\` optimistic update + \`onError\` rollback

**Navigation & UX**
- [ ] \`components/layout/Nav.tsx\` — shared top nav with Recipes and Ingredients links; active link highlighted
- [ ] Loading state: AG Grid skeleton rows while data fetches
- [ ] Error state: friendly error message if API call fails

## Stories
- [ ] \`RecipesTable.stories.tsx\` — **Populated**: table with 5 mock recipes
- [ ] \`RecipesTable.stories.tsx\` — **Empty**: zero-data state with helpful message
- [ ] \`RecipesTable.stories.tsx\` — **Loading**: skeleton/spinner state
- [ ] Add \`ResizeObserver\` mock to \`.storybook/preview.ts\` — AG Grid calls this API which doesn't exist in jsdom, causing stories to crash without the mock

## Acceptance Criteria
- [ ] Recipes load and render in AG Grid table
- [ ] Clicking delete removes the row immediately (optimistic), re-adds on API failure
- [ ] Navigating to /ingredients and back does not re-fetch (TanStack Query cache)
- [ ] All 3 stories render in Storybook without errors"

gh issue create --repo $REPO \
  --title "feat: new recipe page" \
  --label "enhancement" \
  --body "## User Story
As a user, I want to create a new recipe by giving it a name and selecting ingredients with quantities, so that I can build up my personal recipe collection.

## Context
The form uses react-hook-form for performance (no re-render on every keystroke) and Zod for schema-driven validation — both are senior-level patterns. The ingredient selector queries the existing ingredient list so users pick from known ingredients rather than typing free text. Zustand manages which ingredients are currently selected (ephemeral UI state), kept separate from TanStack Query which manages server data.

## Tasks

**Page & Form**
- [ ] \`/recipes/new\` page with recipe name text input
- [ ] Ingredient search input — filters the existing ingredient list live as user types
- [ ] Ingredient selector — clicking an ingredient adds it to the selected list with a quantity input
- [ ] Selected ingredients shown in a table: ingredient name | unit | quantity | remove button
- [ ] Save button — submits \`POST /api/recipes\`, then redirects to \`/recipes\`
- [ ] Cancel button — navigates back to \`/recipes\` without saving

**Validation (Zod + react-hook-form)**
- [ ] Recipe name: required, min 2 characters
- [ ] Ingredients: at least one must be selected
- [ ] Quantity: required for each selected ingredient, must be a positive number
- [ ] Inline error messages appear below each field on submit attempt

**State Management**
- [ ] \`store/useRecipeFormStore.ts\` — Zustand store tracks: selected ingredients array, quantity per ingredient, search filter string
- [ ] On successful save: invalidate \`useRecipes\` query cache so list page shows new recipe instantly without a manual refresh

## Stories
- [ ] \`NewRecipeForm.stories.tsx\` — **Default**: empty form, no ingredients selected
- [ ] \`NewRecipeForm.stories.tsx\` — **Validation errors**: name missing + no ingredients selected, error messages visible
- [ ] \`NewRecipeForm.stories.tsx\` — **Submitting**: save button in loading/disabled state

## Acceptance Criteria
- [ ] Submitting without a name shows validation error
- [ ] Submitting without ingredients shows validation error
- [ ] Successful save redirects to /recipes and new recipe is visible in the list
- [ ] All 3 stories render in Storybook without errors"

gh issue create --repo $REPO \
  --title "feat: ingredients page" \
  --label "enhancement" \
  --body "## User Story
As a user, I want to manage my ingredient library — adding new ingredients with their unit and category, and removing ones I no longer use — so that the ingredient list stays accurate when creating recipes.

## Context
The ingredients page mirrors the recipes list pattern (AG Grid + optimistic mutations) so the code style is consistent. The 'Add ingredient' form sits inline above the table rather than on a separate page — the form is simple enough that a modal or new route would be unnecessary overhead. Category badges use colour coding to make scanning the list faster.

## Tasks

**Page & Table**
- [ ] \`/ingredients\` page renders \`<IngredientsTable>\` (client component)
- [ ] AG Grid columns: Name | Unit | Category (colour-coded badge) | Delete
- [ ] Delete column: \`Trash2\` icon cell renderer, same pattern as RecipesTable

**Add Ingredient Form**
- [ ] Inline form above the table: Name input | Unit input | Category dropdown | Add button
- [ ] react-hook-form + Zod: name required, unit required, category must be valid \`IngredientCategory\` value
- [ ] On submit: \`POST /api/ingredients\`, clear form, ingredient appears in table immediately (optimistic)

**Data & State**
- [ ] Reuses \`hooks/useIngredients.ts\` created in PR 2 — no new hook needed
- [ ] Optimistic add: new ingredient row appears instantly, removed on API failure
- [ ] Optimistic delete: row disappears instantly, restored on API failure

## Stories
- [ ] \`IngredientsTable.stories.tsx\` — **Populated**: table with 6 ingredients across different categories
- [ ] \`IngredientsTable.stories.tsx\` — **Empty**: zero-data state with helpful message
- [ ] \`IngredientsTable.stories.tsx\` — **Loading**: skeleton state
- [ ] Reuse the \`ResizeObserver\` mock already added in PR 3

## Acceptance Criteria
- [ ] Add form validates — name and unit are required
- [ ] New ingredient appears in table immediately on submit (optimistic)
- [ ] Delete removes row immediately, restores on API failure
- [ ] Category badge colour matches the category
- [ ] All 3 stories render in Storybook without errors"

gh issue create --repo $REPO \
  --title "feat: unit tests" \
  --label "enhancement" \
  --body "## User Story
As a developer, I want automated unit tests so that I can refactor or add features confidently without breaking existing behaviour.

## Context
Tests use React Testing Library's philosophy: test behaviour, not implementation. We test what the user sees and does (clicking delete, filling a form, seeing an error message) rather than internal state. API route tests mock the \`fs\` module so tests run without touching the real \`data/db.json\` file.

## Tasks

**Component Tests**
- [ ] \`RecipesTable.test.tsx\` — renders recipe rows; clicking Trash2 calls delete mutation; on API error, row is restored (optimistic rollback)
- [ ] \`NewRecipeForm.test.tsx\` — selecting an ingredient adds it to the list; submitting empty form shows Zod validation errors; successful submit calls POST and redirects
- [ ] \`IngredientsTable.test.tsx\` — adding an ingredient updates the list; deleting removes the row; empty state renders correctly

**API Route Tests**
- [ ] \`api/recipes/route.test.ts\` — GET returns seeded data; POST creates a recipe; mock \`fs/promises\` so no real file I/O
- [ ] \`api/ingredients/route.test.ts\` — same pattern for ingredients endpoints

**CI Update**
- [ ] Add \`npm test -- --ci\` step to \`.github/workflows/ci.yml\` — runs after lint and type-check; this step was intentionally omitted from earlier PRs because there were no tests to run

## Acceptance Criteria
- [ ] \`npm test\` passes with zero failures
- [ ] No test relies on real file I/O or network calls
- [ ] CI workflow runs tests on every PR from this point forward"

gh issue create --repo $REPO \
  --title "feat: e2e tests (Playwright)" \
  --label "enhancement" \
  --body "## User Story
As a developer, I want end-to-end tests that exercise the full user journey so that I can catch integration bugs that unit tests miss (routing, API calls, real DOM interactions).

## Context
Playwright runs a real Chromium browser against the running Next.js dev server. The \`webServer\` config in \`playwright.config.ts\` tells Playwright to start \`npm run dev\` automatically before running tests — so CI doesn't need a separate step to start the server. Tests are written from the user's perspective: navigate, fill, click, assert.

## Tasks

**Setup**
- [ ] \`npm install -D @playwright/test\` + \`npx playwright install chromium\`
- [ ] \`playwright.config.ts\`: baseURL \`http://localhost:3000\`, chromium only, testDir \`src/e2e/\`
- [ ] Add \`webServer\` config: \`command: 'npm run dev'\`, \`url: 'http://localhost:3000'\`, \`reuseExistingServer: !process.env.CI\` — starts Next.js automatically in CI

**Test Specs**
- [ ] \`src/e2e/recipes.spec.ts\`
  - Navigate to /recipes — table visible
  - Click '+ New Recipe' — /recipes/new loads
  - Fill name, select 2 ingredients with quantities, click Save
  - Redirected to /recipes — new recipe visible in table
  - Click delete on new recipe — row removed
- [ ] \`src/e2e/ingredients.spec.ts\`
  - Navigate to /ingredients — table visible with seeded data
  - Fill add form (name, unit, category), click Add — new row appears
  - Click delete on new ingredient — row removed
- [ ] \`src/e2e/navigation.spec.ts\`
  - Root URL (/) redirects to /recipes
  - Nav links switch between /recipes and /ingredients
- [ ] \`src/e2e/validation.spec.ts\`
  - Submit new recipe form empty — validation errors appear
  - Submit add ingredient form empty — validation errors appear

## Acceptance Criteria
- [ ] \`npx playwright test\` passes all specs against the dev server
- [ ] Tests run in CI without manual server start"

gh issue create --repo $REPO \
  --title "feat: README and polish" \
  --label "enhancement" \
  --body "## User Story
As a hiring manager reviewing this project, I want clear documentation and a polished UI so that I can quickly understand the architecture decisions and evaluate the quality of the work.

## Context
The README is the first thing reviewers read. It should explain *why* decisions were made (not just what was built), acknowledge trade-offs honestly, and demonstrate seniority. The polish pass ensures the app looks production-ready on both mobile and desktop.

## Tasks

**README**
- [ ] Project overview — what the app does, live URL
- [ ] Architecture decisions — why Next.js, why Railway over Vercel, why AG Grid, why TanStack Query + Zustand separation, why JSON file store
- [ ] Tech stack table with rationale column
- [ ] Setup instructions — \`npm install\`, \`npm run dev\`, \`npm test\`, \`npm run storybook\`
- [ ] AI usage section — how Claude was used during development (required by test spec)
- [ ] Known limitations — what would be different in a production app (MongoDB, auth, pagination)

**Polish**
- [ ] Responsive layout audit — all pages usable on 375px (mobile) and 1440px (desktop)
- [ ] Accessibility pass — all icon-only buttons have \`aria-label\`, tab order is logical, focus ring visible
- [ ] Loading and error states consistent across all pages
- [ ] \`next build\` runs with zero errors and zero type errors

## Acceptance Criteria
- [ ] \`npm run build && npm start\` — production build starts and all routes render
- [ ] README explains Railway deployment decision clearly
- [ ] All Trash2 delete buttons have \`aria-label='Delete'\`"

gh issue create --repo $REPO \
  --title "feat: deployment (Railway)" \
  --label "enhancement" \
  --body "## User Story
As a reviewer, I want a live URL where I can try the app so that I don't need to clone and run it locally to evaluate it.

## Context
Railway is chosen over Vercel because Vercel serverless functions run in a read-only filesystem — \`fs.writeFile\` silently fails, so the JSON store would not persist any changes. Railway runs a persistent Node.js server (same as local dev), so the JSON store works identically. The Docker image built in PR 1 is used for the Railway deployment.

## Tasks

**Dockerfile Verification**
- [ ] Confirm \`Dockerfile\` includes \`COPY data/ ./data/\` — \`output: 'standalone'\` does not auto-copy the data folder, so without this line the seeded data is missing in production
- [ ] Confirm standalone output copies correctly: \`.next/standalone\`, \`.next/static\`, \`public/\`

**Railway Setup**
- [ ] Create Railway project, connect GitHub repo
- [ ] Set deploy method to Docker (uses the \`Dockerfile\` in repo root)
- [ ] Set environment variables: \`NODE_ENV=production\`, \`PORT=3000\`
- [ ] Trigger first deploy, verify build succeeds

**Verification**
- [ ] All routes accessible at production URL
- [ ] Create a recipe → hard refresh → recipe still present (confirms \`fs.writeFile\` works)
- [ ] Delete an ingredient → hard refresh → ingredient gone
- [ ] Add live URL to README

## Acceptance Criteria
- [ ] Live URL is publicly accessible
- [ ] Data persists between requests and page refreshes
- [ ] No console errors on any route in production"

echo "All 9 issues created."
