# Issues

1. **Missing draft reference in plan**: Task 2 references `.sisyphus/drafts/harness-engineering-bootstrap.md` for the execution-plan pattern, but that file does not exist in the repo. The plan template had to be built from the explicit section list in the active plan instead of that missing draft.

2. **Biome 1.9.4 config keys incompatibility (Task 3 blocker)**: The Task 1-generated `biome.json` failed Biome validation with:
   - `organizeImports` is not a valid key in Biome 1.9.4 (import sorting is built-in and automatic)
   - `files.ignore` is deprecated (should use `files.ignoreUnknown` + `files.includes`)
   - **Status**: RESOLVED in Task 3 by removing both keys and relying on Biome's default behavior
   - **Root cause**: Task 1 template did not account for Biome version incompatibility between versions that might be listed vs. installed
   - **Recommendation for future**: Update Task 1 documentation to specify the exact known-good biome.json format for v1.9.4


3. **Task 4 migration generation initially failed because runtime dependencies added only in package.json were not yet installed**:
   - `drizzle.config.ts` imports `src/config.ts`, and that config module imports `zod`
   - Rewriting `packages/db/package.json` to include `zod` was not enough by itself because the dependency had not yet been installed into `packages/db/node_modules`
    - **Status**: RESOLVED by running `bun add zod --cwd packages/db` before re-running `bun run generate`
    - **Recommendation for future**: After any manual package.json dependency edits during scaffolding, install the actual dependency before invoking tools that execute workspace code (like Drizzle config files)

4. **Task 5 shadcn scaffold deviated from the plan in three ways**:
   - Generated `app/`-based React Router layout instead of the expected `src/`-centric layout
   - Created an unexpected nested repo at `apps/web/.git`
   - Set `verbatimModuleSyntax` back to `true`
   - **Status**: RESOLVED in Task 5 by keeping the generated `app/` tree, adding `src/` harness files via a new `@/*` alias, deleting `apps/web/.git`, and overriding tsconfig/package scripts to match the harness contract
   - **Recommendation for future**: Treat the exact CLI command as authoritative for creation, but verify generated structure before adapting because current shadcn output may drift from plan text over time


4. **Task 6 scaffold prompt mismatch**: The active plan describes `bun create hono@latest apps/api --template bun --pm bun` as sufficient to avoid interaction, but create-hono 0.19.4 still asked whether to install dependencies.
   - **Status**: RESOLVED by piping `yes` into the scaffold command, then deleting `apps/api/node_modules` before adapting the scaffold.
   - **Recommendation for future**: Update the plan/runbook to mention the install prompt explicitly and allow `yes | bun create ...` as the reliable non-interactive variant.

5. **Workspace package entrypoints were incompatible with Wave 2 verification**:
   - `packages/shared/package.json` pointed `main`/`types` at `dist/*` even though no build artifact exists during parallel scaffolding.
   - `packages/db/package.json` had no explicit `main`/`types`, which made cross-workspace resolution weaker during app-level dev/typecheck.
   - **Status**: RESOLVED by pointing both packages at `src/index.ts` so `apps/api` can run and typecheck before Task 8 performs broader integration.
   - **Recommendation for future**: When a workspace is meant to be consumed before a monorepo-wide build step, give it source entrypoints or exports from the start.

6. Task 8 validate run was initially blocked by repository-wide Biome debt unrelated to integration logic:
   - biome.json used invalid key files.includes (fixed to files.include)
   - generated/.scaffolded files and existing source files were not Biome-formatted yet
   - Status: RESOLVED by minimal biome config correction and running bun run format so required root validate could complete.

## Task 9: Negative-Path Test Failure (FIXED)

### Issue
The boundary checker only scanned `apps/web/app/`, missing violations in `apps/web/src/`.
When test file `apps/web/src/test-violation.ts` containing `import { db } from "@water/db"` was created, the checker incorrectly passed (exit 0).

### Root Cause
Line 78 of `check_web_imports()` used hardcoded path `$REPO_ROOT/apps/web/app` instead of including both `app/` and `src/` directories.
The plan's QA scenario specifically tested `apps/web/src/test-violation.ts`, exposing this coverage gap.

### Fix Applied
Changed the find command from:
```bash
find "$REPO_ROOT/apps/web/app" -type f ...
```

To:
```bash
find "$REPO_ROOT/apps/web" -type f ... -path "*/app/*" -o -path "*/src/*" ...
```

This ensures both directories are scanned for forbidden imports.

### Verification
- ✓ Clean codebase passes (exit 0)
- ✓ Violation in apps/web/src/ detected with full file path (exit 1)
- ✓ Existing app/ directory violations still caught
- ✓ Output includes remediation guidance

### Status
FIXED and re-verified. Boundary checker now passes both positive and negative path tests.

- Final-wave review blocker: grep verification must check the entire target file, not just a sentence body. The initial `packages/ui` removal missed the Markdown heading and required a second pass.
