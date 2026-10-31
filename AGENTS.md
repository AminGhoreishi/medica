# Architectural & Engineering Rules (Next.js App Router)

## 1. Code Style & Readability Constraints

- **Zero Comments Policy**: NEVER write code comments (`//`, `/* */`, or JSDoc) in any `.ts` or `.tsx` file. Write self-documenting code through descriptive variable, function, and type naming.
- **Functional Programming Only**: Strictly use pure functions, immutability, and functional patterns. Avoid ES6 `class`, OOP paradigms, and imperative mutations.
- **Early Returns & Guard Clauses**: Avoid deeply nested `if/else` statements. Use guard clauses and early returns to keep cyclomatic complexity low and readability high.
- **Explicit Named Exports**: Always use named exports (`export const Component = ...`) across the entire codebase. Use `export default` ONLY where strictly required by Next.js file conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
- **Component Size Limit**: Keep components small and focused on a single responsibility. If a component exceeds ~120 lines, extract sub-components or custom hooks into the feature directory.

## 2. Centralized Type System (`src/types/`)

- **Strict Type Isolation**: ALL TypeScript `interface`, `type`, and `enum` declarations MUST be placed exclusively inside dedicated files in `src/types/` (e.g., `src/types/auth.types.ts`).
- **No Inline or Co-located Types**: NEVER declare interfaces or types inside component files, hook files, or feature directories.
- **Type Imports**: Always use explicit type imports (`import type { User } from '@/types/auth.types'`).
- **No `any` or Unsafe Assertions**: Strictly forbid `any`. Use `unknown` with type guards or runtime validation when dealing with external payloads.

## 3. Feature-Driven Modular Architecture

- **Thin Routing Layer (`src/app/`)**: Keep `page.tsx` and `layout.tsx` minimal. Their sole responsibility is routing, metadata, and composing root feature views from `src/features/`. Do NOT put complex JSX, hooks, or business logic directly inside `src/app/`.
- **Module Encapsulation (`src/features/`)**: Group all domain-specific components, hooks, server actions, and services inside `src/features/[feature-name]/`.
- **Barrel File Boundaries**: Every feature must expose its public API strictly through `src/features/[feature-name]/index.ts`. External files (like `src/app/`) must import from `@/features/[feature-name]`, NEVER from internal sub-paths like `@/features/[feature-name]/components/...`.
- **Unidirectional Dependency Flow**:
  - `src/components/ui/`, `src/types/`, `src/lib/`, and `src/utils/` are foundational layers and must NOT import from `src/features/` or `src/app/`.
  - **No Cross-Feature Imports**: `src/features/feature-a` must NEVER import directly from `src/features/feature-b`. Shared elements must be promoted to `src/components/` or `src/hooks/`.
- **UI vs. Domain Separation**: Place stateless, reusable, atomic UI primitives in `src/components/ui/`. Place components coupled to business logic or data fetching inside their respective `src/features/[feature-name]/components/` folder.

## 4. Next.js Performance & State Management

- **Server Components by Default**: Every component is a React Server Component (RSC) unless interactivity or browser APIs are strictly required.
- **Push `'use client'` to the Leaves**: Never mark an entire page or large feature container as `'use client'`. Isolate client boundaries to the smallest possible interactive leaf components (e.g., buttons, inputs, modals).
- **URL-Driven State First**: For filters, pagination, sorting, tabs, and shareable UI states, always manage state in the URL using `searchParams` (or `nuqs`) instead of `useState` or global client stores.
- **Parallel Data Fetching**: Avoid request waterfalls in Server Components. Use `Promise.all` or independent `<Suspense>` boundaries when fetching multiple data sources.
- **Zero Artificial Re-renders**: Do not derive state inside `useEffect`. Compute derived values directly during render or via pure helper functions.
- **Clean Data Adapters**: Decouple UI components from raw API/database schemas. Transform and normalize data inside `services/` or `actions/` before passing it to components.
