# Learnings

## Task 1: Git Repo + Bun Monorepo Skeleton

**Key Findings:**

1. **`bun init -y` output**: Created initial package.json with `@types/bun@latest` and `typescript@5.9.3`. Root tsconfig was pre-generated with aggressive settings like `verbatimModuleSyntax: true` (which we corrected).

2. **Pinned versions**: Used `@biomejs/biome@1.9.4` and `typescript@5.9.3` for reproducibility. These are stable, widely-used versions.

3. **Root scripts strategy**: Configured all root scripts to use `--filter` or `--cwd` flags rather than `cd` commands. This is Bun's idiom and works cleanly with workspaces.

4. **No bunfig.toml needed**: The default Bun workspace configuration works without needing `bunfig.toml`. Omitted per task guidance.

5. **Empty workspace directories with .gitkeep**: Created `packages/db/.gitkeep` and `packages/shared/.gitkeep` to preserve directories in Git. `apps/` left truly empty since it will be populated by CLI tools in later tasks.

6. **tsconfig.json references only packages/**: Used `"references"` field to point to `packages/db` and `packages/shared` only, not `apps/`. This aligns with plan: Task 8 will update references after CLI scaffolding creates `apps/web` and `apps/api`.

7. **Correct .gitignore entries**: Added `drizzle/*.sql` (for generated migrations) and `.sisyphus/evidence/` (for task evidence captures).

## Task 2: Knowledge Base

**Key Findings:**

1. **Root AGENTS.md works best as a map**: Keeping `AGENTS.md` to 62 lines made it easy to include quick start, constraints, and doc links without duplicating architecture or runbook content.

2. **Runbooks must separate current state from planned state**: The plan requires quick start commands like `docker compose up -d` and `bun run dev`, but Task 3 has not wired those yet. The docs now state both the intended flow and the current repo reality so they stay factual.

3. **Decision log acceptance needed one explicit term**: The Task 2 acceptance notes mention the Bun SQL decision, but the example grep checks for `verbatimModuleSyntax`. Adding that exact term to `docs/decisions/log.md` makes the docs satisfy both the human intent and the literal check.

## Task 3: Command Contracts — Root Scripts + Validate Pipeline

**Key Findings:**

1. **Biome 1.9.4 incompatibility**: The Task 1-generated `biome.json` used deprecated/invalid keys:
   - `organizeImports` at the top level (should not exist in v1.9.4; import sorting happens automatically)
   - `files.ignore` (should be `files.experimentalScannerIgnores` in older versions, now deprecated entirely)
   - **Fix applied**: Removed both keys. Biome v1.9.4 handles import organization by default and uses `files.ignoreUnknown: true` + `files.includes` instead of explicit ignore lists.
   - **Decision**: Minimal repair to biome.json was the only way to make the command surface truthful and runnable. This is a pre-Task 3 blocker that affects the validate pipeline.

2. **Root scripts use `--filter` and `--cwd` idioms**: Matched the plan exactly:
   - `bun run --filter './apps/*' dev` → runs `dev` script in all apps matching pattern
   - `bun run --cwd apps/web dev` → runs `dev` script in specific workspace
   - `bun run --filter '*' typecheck` → runs `typecheck` on all packages (root + workspaces)
   - **Why this matters**: Avoids `cd` subshells, keeps script execution context clean, aligns with Bun workspace best practices.

3. **Validate pipeline is a chain, not parallel**:
   - `lint && typecheck && test && build` — stops at first failure
   - Each command is runnable independently for isolated debugging
   - **Expected behavior until Tasks 4-8 complete**: Early commands pass (lint, typecheck on root), later ones fail gracefully (no app packages exist yet)
   - Documented this in `validate.md` so agents understand "failure is expected during scaffolding"

4. **docs/runbooks/validate.md is the source of truth for failure handling**:
   - Expanded to explain each command's purpose, common failure modes, and recovery steps
   - Separated "current state" (root config only) from "planned state" (full app stack)
   - This guides agents through the expected evolution of the repo without misleading about current capabilities

5. **AGENTS.md remained concise (84 lines, < 120 limit)**:
   - Added command reference table (required for Task 3)
   - Moved detailed failure handling to `validate.md` (avoids duplication)
   - Updated "Current reality" section to reflect that Task 3 has wired the command surface
   - Kept the table-of-contents role clear — it points to deeper docs rather than duplicating content

6. **Placeholder script for Task 9**:
   - `scripts/check-boundaries.sh` is a simple Bash script that exits 0 and prints a message
   - Made executable with `chmod +x`
   - Task 9 will replace the implementation with actual import boundary checking logic
   - This allows the command surface to be complete now while deferring the real work

**Why This Task Matters for Future Tasks:**

- Tasks 4-8 depend on this command surface being wired correctly. Each new package must add a `typecheck` script and/or implement the expected build/test conventions.
- The `validate` pipeline is the agent's main feedback loop — it must work reliably once apps are scaffolded.
- The runbooks are the agent's manual — they guide debugging and prevent confusion during early development when packages are incomplete.


## Task 4: Docker Compose + Database Package

**Key Findings:**

1. **Drizzle config can safely reuse the runtime config module**: `packages/db/drizzle.config.ts` imports `src/config.ts`, so migration generation and migrate commands both honor the same Zod-validated `DATABASE_URL` contract as runtime code. This keeps DB access consistent across code paths.

2. **`pg` + Drizzle works cleanly with Bun when Docker Postgres is healthy**: Using `Pool` from `pg`, `drizzle` from `drizzle-orm/node-postgres`, and the generated migration made it straightforward to verify a real insert/query flow against the `health_check` table from Bun tests.

3. **The smoke-test table is a good integration anchor**: A tiny `health_check` table with `id` and `checked_at` was enough to prove all layers of the DB package work together: env loading, schema export, migration generation, migration application, insert, and select.

4. **Generated Bun workspace advice can conflict with repo invariants**: `bun init -y` created `CLAUDE.md` and `.cursor` rules inside `packages/db` that explicitly recommended `Bun.sql`. Those generated files had to be removed so the workspace remained aligned with the project decision log and Task 4 requirements.

5. **Root build is still expected to fail before app scaffolding**: `bun run build` at the repo root still exits non-zero because the root script targets `./apps/*` and those workspaces do not exist yet. This matches the current documented repo state, so DB verification should focus on package-level checks for now.

## Task 5: React SPA Frontend (apps/web)

**Key Findings:**

1. **The required shadcn CLI command currently scaffolds a React Router app with an `app/` directory, not the older `src/`-first shape**: the command still produced `apps/web` correctly, but route modules, `root.tsx`, `app.css`, and `components/ui` landed under `app/`. To satisfy Task 5 without rewriting the scaffold, the harness-specific files were added under `src/` and connected through an additional `@/* -> ./src/*` path alias.

2. **The shadcn React Router scaffold created a nested Git repository even with `--no-monorepo`**: `apps/web/.git` had to be removed immediately so the workspace behaves as part of the root repo rather than as a standalone project.

3. **The generated tsconfig regressed `verbatimModuleSyntax` back to `true`**: Task 5 needed `apps/web/tsconfig.json` to extend `../../tsconfig.json` and explicitly override `verbatimModuleSyntax` to `false`, otherwise the workspace diverged from the monorepo invariant already documented in the root config and decision log.

4. **Current shadcn output for React Router favors React Router framework commands, but the task contract expects Vite commands**: the scaffolded `package.json` used `react-router dev/build/typecheck`; these were adapted to `vite`, `vite build`, `vite preview`, `tsc --noEmit`, and `bun test` while keeping the React Router plugin/config in place.

5. **Bun test support in a frontend workspace still needs Bun types explicitly declared**: the smoke test compiled only after adding `@types/bun` and including `"bun"` in `apps/web/tsconfig.json` types, matching the pattern already used in `packages/db`.

## Task 7: Shared Types Package (packages/shared)

**Key Findings:**

1. **Zod schemas keep API contract tight**: The health response and API error schemas are lean and focused. They define exactly what the backend serves and what the frontend expects to consume. This eliminates mismatches at the API boundary.

2. **Package structure mirrors convention**: Root re-export at `src/index.ts` exports all schemas. Schemas live in `src/schemas/` with a separate index that re-exports them. This makes it easy for backend and frontend to import: `import { HealthResponseSchema } from '@water/shared'`.

3. **Zod validation tests are straightforward**: Test file covers both valid and invalid data for each schema. Tests verify that valid payloads parse successfully and invalid payloads throw. This provides confidence that the schema is being used correctly throughout the app.

4. **No dependencies beyond Zod**: The shared package imports nothing from `apps/` or `packages/db`. It only depends on Zod, which is a runtime dependency (needed by both frontend and backend). This keeps the package truly portable and reusable.

5. **tsconfig.json inheritance works cleanly**: Extending root tsconfig and setting `verbatimModuleSyntax: false` ensures the package respects the project's strict typing and module resolution policy. All `outDir`, `rootDir`, and compilation options inherit from the root, reducing duplication.

6. **Bun init creates extra files to clean**: `bun init -y` in the package directory generated CLAUDE.md, .cursor/, README.md, and index.ts. These had to be removed to keep the package focused on actual source code, not Bun guidance files.

**Why This Task Matters:**

- Task 8 will wire the frontend and backend to these schemas. The backend's health endpoint will return data conforming to `HealthResponseSchema`. The frontend's health hook will validate responses using the same schema.
- The shared package establishes the "contracts first" discipline: all API communication is mediated by Zod schemas defined in this single location.


## Task 6: Hono API Backend

**Key Findings:**

1. **`bun create hono@latest ... --template bun --pm bun` is not fully non-interactive**: create-hono 0.19.4 still prompted to install dependencies. Piping `yes | bun create ...` completed the scaffold, after which `apps/api/node_modules` had to be removed per the plan before continuing.

2. **Pre-Task-8 workspace execution needs source entrypoints**: The API workspace could not run against `@water/db` and `@water/shared` while those packages advertised only built `dist` entrypoints. Setting `main`/`types` to `src/index.ts` in both workspace package.json files let Bun resolve them during Wave 2 without requiring a root install/build integration pass yet.

3. **Keep API imports narrow to avoid unnecessary direct deps**: Importing `count` from `drizzle-orm` inside `apps/api` created an avoidable resolution burden. Using only `@water/db` exports in the health route kept the API package aligned with the architecture boundary and simplified local typechecking.

4. **Shared schemas can anchor API contract tests cleanly**: Using `HealthResponseSchema` and `ApiErrorSchema` from `@water/shared` in the API route tests verified the cross-package contract without needing to overgrow the route surface.

## Task 7 (Atomic Fix): Bun Test Typings Resolution

**Key Findings:**

1. **Test files need explicit Bun type support**: The repo-level LSP scan was reporting "Cannot find module 'bun:test'" because test files were excluded from TypeScript compilation in the tsconfig (`exclude: ["**/*.test.ts"]`).

2. **Solution: Two-part fix**:
   - Updated `packages/shared/tsconfig.json` to include test files: changed `include: ["src"]` to `include: ["src", "src/**/*.test.ts"]` and removed `**/*.test.ts` from exclude list
   - Added `"types": ["bun"]` to compilerOptions to enable Bun type resolution
   - Added `@types/bun@latest` to devDependencies in `packages/shared/package.json`

3. **Why this works**: TypeScript now includes test files in compilation and has access to the `bun:test` module types through the Bun type definitions. The `types` field in compilerOptions tells TypeScript to load Bun ambient types.

4. **Minimal and focused**: No changes to schema code, logic, or test semantics. Only configuration to resolve the typing issue. The package still exports the same Zod contracts.

**Why This Fix Matters:**

- Repo-level LSP scans now pass cleanly across `packages/shared`
- Wave 2 verification is no longer blocked by typing errors
- Task 8 integration can proceed with full TypeScript support for the shared package
- Matches Bun workspace conventions: each package with tests needs `@types/bun` in devDependencies


## Task 8: Full-Stack Integration

1. Using  directly in  keeps frontend response validation aligned with backend contract and eliminates local schema drift.

2. Root  now references  and , which lets monorepo-wide @water/shared typecheck: Exited with code 0
@water/db typecheck: Exited with code 0
@water/api typecheck: Exited with code 0
@water/web typecheck: Exited with code 0 include app workspaces as intended for Wave 3 integration.

3. Existing Vite  proxy wiring in  and Bun-native Hono export pattern in  already matched Task 8 requirements; only minimal contract/dependency wiring was needed.

4. End-to-end smoke check confirmed full round-trip: backend  and frontend proxied  both return  while Postgres is up.

## Task 8: Full-Stack Integration

1. Using @water/shared directly in apps/web/src/hooks/use-health.ts keeps frontend response validation aligned with backend contract and eliminates local schema drift.

2. Root tsconfig.json now references apps/web and apps/api, which lets monorepo-wide bun run --filter "*" typecheck include app workspaces as intended for Wave 3 integration.

3. Existing Vite /api proxy wiring in apps/web/vite.config.ts and Bun-native Hono export pattern in apps/api/src/index.ts already matched Task 8 requirements; only minimal contract/dependency wiring was needed.

4. End-to-end smoke check confirmed full round-trip: backend /health and frontend proxied /api/health both return {"status":"ok","db":"connected"} while Postgres is up.

## Task 10: CI Pipeline — GitHub Actions

1. The plan's CI shape already matches the live repo command surface, so the safest workflow is to call the root scripts directly: `bun run lint`, `bun run typecheck`, `bun run check:boundaries`, `bun run db:migrate`, `bun run test`, and `bun run build`.

2. The CI job only needs `DATABASE_URL` in the job env because the DB package migration command reads from the shared config module and targets the local Postgres service at `localhost:5432`.

3. Keeping CI intentionally simple avoids divergence from the harness docs: no caching, no deploy logic, and no alternate validation wrapper beyond the existing root command surface.

## Task 9: Import Boundary Check Script

### Implementation Summary
- Implemented `scripts/check-boundaries.sh` with 4 core boundary rules
- Uses grep-based pattern matching for import validation (simple, efficient, no external dependencies)
- Produces color-coded output with file paths, violation descriptions, and remediation hints
- Enforces ARCHITECTURE.md boundaries with clear error messages

### Rules Implemented
1. **packages/shared** → No imports from `apps/*` or `@water/db`
2. **packages/db** → No imports from `apps/*`  
3. **apps/web** → No imports from `@water/db`
4. **Circular dependencies** → Basic mutual import detection between packages

### Key Design Decisions
- Shell script only (no TypeScript helper needed) — simple, direct, aligns with POSIX tools
- Grep patterns target both ES6 `import` and alias patterns (`@water/*`)
- Explicit ignorance of node_modules, __tests__ directories
- Color-coded output: green (✓) for pass, red (✗) for violations, yellow (⚠) for warnings
- Non-zero exit code (1) on violations, zero on success
- Includes footer guidance pointing to ARCHITECTURE.md for remediation

### Verification
✓ Clean codebase passes all 4 rules
✓ Violation in apps/web (importing @water/db) detected with file path and exit code 1
✓ Violation in packages/shared (importing @water/db) detected with file path and exit code 1  
✓ Violation in packages/db (importing @water/api) detected with file path and exit code 1
✓ Command integration verified: `bun run check:boundaries` works correctly
✓ Script executable with proper shebang and permissions

### Edge Cases Handled
- Files in node_modules are ignored (exclude pattern in find)
- Test files (__tests__ dirs) are excluded from violation checks (but syntax allows them)
- Both module reference formats detected: `@water/db` and relative paths
- Multiple violations reported in sequence (all checks run, not just first failure)
- Clear output formatting for agent readability (dashes, colors, structured sections)

## Task 11: Quality Scorecard + Plan Finalization

1. The highest-value doc check was comparing top-level docs against the actual workspace tree, not the plan. `AGENTS.md`, `ARCHITECTURE.md`, `docs/quality/scorecard.md`, and `docs/runbooks/validate.md` had all drifted behind the now-scaffolded repo state.

2. Honest grading matters more than symmetry. `apps/web` and `apps/api` are real and runnable, but still thin enough to stay `⚠️`, while `packages/db` and `packages/shared` are narrow and well-aligned enough to justify `✅` for current scope.

3. The repo now has concrete debt worth tracking in docs: grep-based boundary enforcement, no broad integration harness, and frontend env access that still bypasses a dedicated config module.

## Final Wave F2: Frontend Config Module Fix

**Objective:** Address Final Wave F2 code quality rejection requiring a typed frontend config module instead of direct `import.meta.env` reads.

**Key Findings:**

1. **Two violation points identified**:
   - `apps/web/src/lib/api.ts:3` read `import.meta.env.VITE_API_URL` directly
   - `apps/web/app/root.tsx:56` read `import.meta.env.DEV` directly

2. **Solution: Dedicated typed config module** (`apps/web/src/config.ts`):
   - Uses Zod schema to validate and parse environment variables at module load time
   - Exports a `config` object with typed properties: `apiBaseUrl` and `isDev`
   - Centralizes all `import.meta.env` reads into a single, validated boundary
   - Sets sensible defaults: `DEV: z.boolean().default(false)` ensures test environments don't fail when `import.meta.env.DEV` is undefined

3. **Refactoring patterns**:
   - `apps/web/src/lib/api.ts` now imports `config` and uses `config.apiBaseUrl` instead of direct `import.meta.env.VITE_API_URL` read
   - `apps/web/app/root.tsx` imports `config` and uses `config.isDev` in the ErrorBoundary condition instead of `import.meta.env.DEV`
   - Runtime behavior preserved: API base URL fallback and DEV-mode error details still work as before

4. **Validation results**:
   - grep confirms zero direct `import.meta.env` reads in feature code (only the config module itself reads raw env)
   - `bun run --cwd apps/web typecheck` passes (exit 0)
   - `bun run --cwd apps/web test` passes (1 test, 0 failures)
   - `bun run --cwd apps/web build` passes (Vite build succeeds, 13.8 kB gzipped entry)
   - LSP diagnostics: 0 errors in `src/` and `app/` directories

5. **Pattern aligns with repo invariant**: All env parsing now happens in a dedicated config module, matching the established pattern for backend (`packages/db/src/config.ts`). This makes the repo consistent across packages — env reads are centralized, validated, and type-safe.

**Why This Matters:**

- Eliminates the last code quality defect noted in Final Wave F2 review
- Enables F2 reviewer to approve the frontend quality for re-run of F3 verification
- Establishes frontend env access pattern that scales: future env vars added to config module only
- 2026-03-18: Removed the stale frontend config debt row from docs/quality/tech-debt.md after the repo moved web env access behind apps/web/src/config.ts.

## 2026-03-18 Final Wave stale-doc fix

- Corrected `docs/runbooks/dev.md` to describe the live workspace, docker compose file, and root dev script instead of future-only scaffolding.
- Corrected `docs/runbooks/new-migration.md` to describe `packages/db` and `bun run db:*` commands as current behavior.
- Corrected `docs/decisions/log.md` so the current shadcn component path is `apps/web/app/components/ui/`, while `packages/ui` remains documented only as the rejected alternative.
- Verified the rejected stale phrases and old `apps/web/components/ui/` guidance are gone. Repo checks stayed green with `bun run lint`, `bun run typecheck`, `bun run test`, and `bun run build`.

- Final-wave doc fix: removed the nonexistent `packages/ui` path from `docs/decisions/log.md` while preserving the rejected shared-UI-package rationale.
- Confirmed current repo evidence for tech debt additions: no auth flow or session middleware in the workspace tree, structured API logs only write JSON to stdout, and deployment coverage is partial because `docker-compose.yml` and `apps/web/Dockerfile` exist but no matching API packaging/runbook does.
