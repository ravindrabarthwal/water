# Validation Runbook

## Goal

Describe the validation path agents should use, and how to react when a check fails.

## Command Surface (Task 3)

The root command surface currently includes these commands:

```bash
bun run lint              # Biome format + lint check
bun run format            # Biome format + lint --write (auto-fix)
bun run typecheck         # TypeScript noEmit check on all workspaces
bun run test              # bun test --recursive on all packages
bun run build             # Build all apps
bun run validate          # Full pipeline: lint → typecheck → test → build
bun run check:boundaries  # Import boundary validation via scripts/check-boundaries.sh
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
- **Current state**: Runs `tsc --noEmit` across the workspaces that define a `typecheck` script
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
- **Current state**: This command runs the shell checker in `scripts/check-boundaries.sh`
- **What it checks**: forbidden imports across `packages/shared`, `packages/db`, and `apps/web`, plus a basic circular-dependency check between shared and db
- **Known limit**: enforcement is grep-based, so edge cases are tracked in `docs/quality/tech-debt.md`
- **Fix**: Move imports to the correct layer or package per `ARCHITECTURE.md`, then rerun the command

## Current Repo Reality

The repo now has active workspace packages, tests, and builds. In the current state:

- `bun run dev` starts the web and API dev servers
- `bun run typecheck` checks the workspace packages that declare `typecheck`
- `bun run test` runs the package and app tests recursively
- `bun run build` builds the app workspaces
- `bun run validate` is expected to pass on a healthy checkout

For a docs-only change, still run the full pipeline if repo behavior was described or depended on.

## Documentation Tasks

For docs-only work, validation should include:

- File existence checks
- Link and path checks against the actual repo tree
- Line-count checks where the plan specifies them (e.g., `AGENTS.md` < 120 lines)
