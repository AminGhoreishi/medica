---
name: arrange-folder
description: >-
  Reorganizes and modularizes component or feature directories into clean, domain-driven subfolders with barrel files.
  Use this skill whenever the user asks to organize, structure, or arrange folders/files (e.g. "arrangeFolder", "فولدر بندی کن", "مرتب کن"),
  or provides a directory path (such as src/features/[feature]/components) to restructure into sub-components.
---

# Arrange Folder & Modularization Skill

This skill provides a standardized, reliable procedure to transform flat, cluttered component directories into clean, domain-driven subfolders with barrel exports, while maintaining 100% build integrity and architectural consistency.

---

## Workflow Steps

### Step 1: Scan and Inspect the Target Directory

1. List all files in the provided target directory (`find <target_dir> -maxdepth 2`).
2. Identify all component files, utilities, and existing `index.ts` barrel files.
3. Check existing imports of these components across the codebase to ensure no external consumer breaks (`grep -rn "<component_name>" src/`).

---

### Step 2: Determine Domain Subfolders

Group components into kebab-case subfolders according to domain responsibility:

- **Containers / Layouts**: `container/` (e.g. `[Feature]Container.tsx`)
- **Main Views / Sections**: `main-content/`, `hero/`, `content/`, etc.
- **Sidebars & Child Widgets**: `sidebar/` (e.g. `[Feature]Sidebar.tsx` + `[Feature]SidebarProfile.tsx` + `[Feature]Sidebar[Action].tsx`)
- **Cards & Sliders**: `cards/`, `sliders/`, or dedicated feature slice folders

_Rule: If a component has sub-components or child elements sharing a prefix, keep them together in that component's domain folder._

---

### Step 3: Create Folders and Move Files

1. Create the planned subdirectories inside the target directory:
   ```bash
   mkdir -p <target_dir>/<subfolder_1> <target_dir>/<subfolder_2> ...
   ```
2. Move each component file into its appropriate subfolder.

---

### Step 4: Fix Import Paths

1. **Adjust deeper relative imports inside moved files**:
   - If a file moved 1 level deeper and previously imported `../constants`, update it to `../../constants`.
   - Update imports of moved siblings to local relative paths (`./SiblingComponent`).
2. **Adjust cross-subfolder imports**:
   - If `container/DoctorContainer.tsx` imports from the sidebar, import from sibling barrel: `import { DoctorSidebar } from "../sidebar";`

---

### Step 5: Generate and Update Barrel Files (`index.ts`)

1. In every new subfolder, create an `index.ts` exporting all its public members:
   ```typescript
   export * from "./ComponentName";
   export * from "./ComponentChild";
   ```
2. In the target directory's root `index.ts`, re-export each subfolder:
   ```typescript
   export * from "./subfolder_1";
   export * from "./subfolder_2";
   ```

---

### Step 6: Architecture & Code Quality Guardrails

- **Zero Comments Policy**: Strictly ensure NO code comments (`//`, `/* */`) are added to `.ts` or `.tsx` files.
- **Explicit Named Exports**: Ensure all components use named exports (`export const ComponentName = ...`).
- **Component Size Limit**: Ensure each component stays focused (< 120 lines).
- **Public API Preservation**: External files must continue importing cleanly from `@/features/[feature]` without changing their import paths.

---

### Step 7: Verification

Always run validation commands to ensure zero regressions:

```bash
pnpm lint
pnpm build
```

Verify that the output contains no TypeScript errors, missing exports, or unresolved imports.
