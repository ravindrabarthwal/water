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
