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
