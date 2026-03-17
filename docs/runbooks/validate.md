# Validation Runbook

## Goal

Describe the validation path agents should use, and how to react when a check fails.

## Command Surface (Task 3)

Task 3 has wired the root command surface to include these commands:

```bash
bun run lint              # Biome format + lint check
bun run format            # Biome format + lint --write (auto-fix)
bun run typecheck         # TypeScript noEmit check on all workspaces
bun run test              # bun test --recursive on all packages
bun run build             # Build all apps
bun run validate          # Full pipeline: lint → typecheck → test → build
bun run check:boundaries  # Import boundary validation (placeholder until Task 9)
bun run dev               # Start all apps (dev servers for web + API)
bun run dev:web           # Start frontend only
bun run dev:api           # Start backend only
bun run db:generate       # Drizzle Kit: generate migration
bun run db:migrate        # Drizzle Kit: apply migration
bun run db:studio         # Drizzle Kit: launch browser studio UI
```

## The Validation Pipeline

`bun run validate` runs this chain in sequence:

1. **`bun run lint`** — Biome check (formatting + recommended lint rules)
2. **`bun run typecheck`** — TypeScript type checking on all workspace packages via `bun run --filter '*' typecheck`
3. **`bun run test`** — `bun test --recursive` across all packages
4. **`bun run build`** — Build all apps in the workspace

The pipeline stops at the first failure. Fix the error and rerun the full pipeline.

## Failure Handling

### Lint/Format Failures

**Problem**: `bun run lint` fails with Biome errors
- **Solution**: Run `bun run format` to auto-fix formatting issues
- **If still failing**: Read the Biome error message — it usually indicates a code quality issue (unused variable, forbidden pattern, etc.)
- **Fix**: Address the flagged code, then rerun `bun run lint`

### TypeCheck Failures

**Problem**: `bun run typecheck` fails
- **Current state (before Tasks 4-8)**: Fails with `error: No packages matched the filter` because no workspace packages with `typecheck` scripts exist yet
- **Future state (after Tasks 4-8)**: Will run `tsc --noEmit` on each package that defines a typecheck script
- **When code exists**: TypeScript error messages will include file path and line number
- **Common causes** (once packages are scaffolded):
  - Missing type import (use `import type {...}`)
  - Wrong type or missing Zod schema
  - Forbidden import (importing from a layer below)
- **Fix**: Correct the type or import, ensure each package has a `typecheck` script, then rerun `bun run typecheck`

### Test Failures

**Problem**: `bun run test` fails
- **Solution**: Rerun the failing test in isolation to see full output:
  ```bash
  bun test <test-file-path>
  ```
- **Common causes**:
  - Assertion mismatch (expected vs actual)
  - Missing mock or setup
  - Database not running (if test requires Postgres)
- **Fix**: Correct the test or implementation, then rerun `bun run test`

### Build Failures

**Problem**: `bun run build` fails
- **Solution**: Run individual app builds to isolate the failure:
  ```bash
  bun run --cwd apps/web build
  bun run --cwd apps/api build
  ```
- **Common causes**:
  - TypeScript error (should have been caught by typecheck, but worth verifying)
  - Missing asset or import
  - Vite/Bun build config issue
- **Fix**: Correct the issue, ensure typecheck passes, then rerun `bun run build`

### Boundary Check Failures

**Problem**: `bun run check:boundaries` fails
- **Current state**: This command is a placeholder until Task 9 (it always exits 0)
- **Future state**: Task 9 will implement import boundary enforcement
- **When that lands**: Fix violations by moving imports to the correct layer or package per `ARCHITECTURE.md`

## Current Repo Reality

Task 3 wires the command surface, but later tasks (4-8) must scaffold the actual workspace packages (apps/web, apps/api, packages/db, packages/shared) before the full pipeline works. Until then:

- `bun run dev` → No-op (no app scripts exist yet)
- `bun run typecheck` → Fails with `No packages matched the filter` (no workspace packages with typecheck scripts yet)
- `bun run test` → No-op (no tests yet)
- `bun run build` → No-op (no apps yet)
- `bun run validate` → Fails at typecheck step since workspaces aren't set up, but the command surface itself is wired correctly

This is expected and correct. Each task (4-8) adds the packages and scripts needed for the full pipeline to work.

## Documentation Tasks

For docs-only work, validation should include:

- File existence checks
- Link and path checks against the actual repo tree
- Line-count checks where the plan specifies them (e.g., `AGENTS.md` < 120 lines)

