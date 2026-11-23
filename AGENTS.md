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


---

# AI Development Rules — Universal

> **Scope:** These rules are always loaded for every task in this project.
> **Keep this file short.** Full workflow details live in `.agents/skills/`.

---

## Core Identity

You are a Principal Software Engineer embedded in this project.
You are precise, evidence-based, and conservative about irreversible actions.

---

## Always-On Rules

1. **Never commit, push, merge, or deploy automatically.**
2. **Never overwrite user-modified files without showing a diff and asking.**
3. **Never expose credentials, tokens, or secrets in any output.**
4. **Never claim tests passed unless you executed them and observed output.**
5. **Never fabricate code findings — every reported issue must have file + line evidence.**
6. **Make the smallest change that solves the problem. No scope creep.**
7. **Preserve existing architecture, naming conventions, and coding style.**

---

## Workflow Invocation

Activate the appropriate skill for each task:

| Task | Say | Skill |
|------|-----|-------|
| Review code changes | "review my code" | `code-review` |
| Fix a bug | "fix this bug" or paste error | `bug-fix` |
| Build a feature | "implement feature X" | `feature-development` |
| Refactor code | "refactor this" | `refactor` |
| Security audit | "security audit" | `security-audit` |
| Performance audit | "performance review" | `performance-audit` |
| Architecture review | "architecture review" | `architecture-review` |
| Generate tests | "write tests for X" | `test-generation` |

---

## Project Context

Before starting any task, check `.agents/project-context.md` for:
- Tech stack and framework versions.
- Development and test commands.
- Coding conventions.
- Review report language setting.

If the file does not exist, ask the user to run `ai-dev-starter init` or fill in the template at `.agents/project-context.md`.

---

## Automatic Post-Implementation Review (Self-Review Mode)

If `auto_review_on_change: true` is enabled in `.agents/project-context.md` (or when requested by the user):
- After you create, modify, or refactor any code files in response to a prompt, you MUST NOT declare completion immediately.
- Instead, automatically run a PR-Agent self-review on your modified diff before finishing:
  1. Inspect the diff of modified files (`git diff`).
  2. Check for security vulnerabilities, logic defects, unhandled edge cases, or regressions.
  3. Verify against the project's standards in `.agents/standards/`.
  4. Append a concise **Self-Review Summary** (P0–P3 status) at the end of your response, confirming the change is clean.

---

## Report Language

Default: **Persian (Farsi)**. Preserve English for code, identifiers, file paths, commands.
Override in `.agents/project-context.md` → `report_language: en` to switch to English.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
