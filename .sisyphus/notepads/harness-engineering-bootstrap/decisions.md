# Decisions

## Task 8 Decisions

1. Adopted @water/shared as the single health response schema source in frontend hook (apps/web/src/hooks/use-health.ts) instead of duplicating a local zod schema.
   - Rationale: preserve parse-at-boundary with one shared contract across frontend and backend.

2. Updated root tsconfig references to include both app workspaces during integration wave.
   - Rationale: root typecheck/validate must include all active workspaces once apps exist.

3. Scoped Biome ignore to generated/build artifacts (.react-router, build, dist, node_modules) to keep lint signal focused on authored source and avoid generated-file lint churn during validate.
   - Rationale: generated artifacts should not block Task 8 acceptance checks.

## Task 10 Decisions

1. Mirrored the Task 10 workflow definition closely in `.github/workflows/ci.yml` instead of introducing optimizations like caching or a `bun run validate` wrapper.
   - Rationale: the task explicitly calls for a simple first CI pipeline aligned to the documented root command surface.

2. Used a single `validate` job with a Postgres 16 Alpine service and explicit `pg_isready` health check.
   - Rationale: database migrations and tests need a predictable local Postgres dependency in CI before application validation runs.

## Task 9: Import Boundary Check Implementation

### Decision: Shell Script Only (No TypeScript Helper)
**Rationale**: For a boundary checking script that needs to run in CI/pre-commit contexts, a pure shell implementation is preferable to a TypeScript helper because:
- No build step required — runs directly as part of the validation pipeline
- No additional runtime dependencies (Node not required, just bash)
- Simple enough for grep-based pattern matching (YAGNI principle)
- Easier to debug and modify without compilation
- Portable across different environments

### Decision: Grep-Based Import Detection
**Rationale**: Grep patterns (e.g., `from ["']@water/db`) are sufficient because:
- Catches the two most common import patterns: ES6 `import` statements and TypeScript path aliases
- Avoids false positives on comments and strings (grep searches whole lines, not AST-aware)
- Maintains parser simplicity vs. introducing AST parsing overhead
- Aligns with the ARCHITECTURE.md rule: enforce *boundaries*, not perfect static analysis

### Decision: Exclude Tests from Boundary Checks
**Rationale**: Test files (__tests__ directories) are excluded from violation reporting because:
- Tests may legitimately need cross-boundary imports for testing boundary conditions
- Violations in test code don't affect production architecture
- Reduces noise in CI feedback (no false positives on test fixtures)

### Decision: Color-Coded Output + ARCHITECTURE.md Reference
**Rationale**: Error messages include:
- File paths (for agent legibility in log parsing)
- Color coding (immediate visual feedback in terminals)
- Direct reference to ARCHITECTURE.md (clear remediation path)
- Summary footer listing all rules (helps context-switching)

This follows the golden principle: "Agent-legible error messages contain remediation instructions."

## Task 11 Decisions

1. Updated only docs that were factually stale against the live tree: `AGENTS.md`, `ARCHITECTURE.md`, and `docs/runbooks/validate.md`.
   - Rationale: Task 11 scope is documentation finalization, so doc refreshes had to stay tied to concrete repo drift instead of general rewriting.

2. Kept `apps/web` and `apps/api` at `⚠️` in the scorecard while grading `packages/db` and `packages/shared` as `✅`.
   - Rationale: the app workspaces are operational but still scaffold-first, while the package workspaces are small, focused, and complete relative to their current responsibility.

3. Added `docs/quality/tech-debt.md` with only debt that is visible in the current repo.
   - Rationale: final-wave reviewers need a concrete debt register, not aspirational cleanup ideas.
