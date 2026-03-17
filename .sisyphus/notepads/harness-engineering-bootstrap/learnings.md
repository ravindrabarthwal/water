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
