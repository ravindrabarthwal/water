# Harness Engineering Bootstrap

## TL;DR
> **Summary**: Bootstrap a complete harness engineering environment from an empty repo — knowledge base, AGENTS.md, layered architecture, Bun monorepo with React SPA + Hono backend + Drizzle/Postgres, mechanical enforcement, CI, and execution plan templates. All code agent-written. Zero manually-written lines.
> **Deliverables**: Agent-ready monorepo with knowledge base, architectural guardrails, running frontend + backend + database, CI pipeline, and documentation that enables agents to build product features autonomously.
> **Effort**: Medium (estimated 2-3 hours of agent execution time)
> **Parallel**: YES — 3 waves
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 4 (sequential foundation) → Tasks 5-7 (parallel app scaffold via CLI) → Task 8 (integration) → Tasks 9-10 (parallel hardening) → Task 11 (finalization)

## Context

### Original Request
User wants to adopt "harness engineering" principles from OpenAI's article (https://openai.com/index/harness-engineering/) from day one of a new SaaS project. The core philosophy: **humans steer, agents execute**. Engineers don't write code — they design environments, specify intent, and build feedback loops that let AI agents do all the coding.

### Interview Summary
- **Stack**: Backend TypeScript (Hono), Frontend React SPA (React Router + shadcn/ui + Tailwind CSS v4 + Zustand + React Query), Postgres (Drizzle ORM), Bun (all tooling)
- **Structure**: Bun workspace monorepo (apps/web, apps/api, packages/db, packages/shared)
- **Scaffolding**: Use official CLI tools — `shadcn init -t react-router` for frontend, `bun create hono@latest` for backend. No manual boilerplate.
- **Build orchestration**: Bun workspaces + root scripts (NO Turborepo)
- **Strictness**: Strict — agents write everything, 0 manually-written code
- **Tooling**: OpenCode as primary AI coding tool
- **Local DB**: Docker Compose for Postgres
- **Deployment**: Docker containers (generic)
- **Product**: Harness-first — no specific product domain yet. The environment is the deliverable.

### Metis Review (gaps addressed)
1. **Drizzle + Bun SQL driver broken** → Plan uses `pg` (node-postgres) driver. Decision logged.
2. **Biome can't do custom lint rules** → Structural enforcement via documented conventions + shell scripts, not custom Biome rules.
3. **Premature abstraction risk** → `packages/shared` created with minimal content (only shared Zod schemas for API contract). No empty shells.
4. **Bun + Vite compatibility risk** → Task 5 includes explicit smoke test. If it fails, plan includes fallback instructions.
5. **`verbatimModuleSyntax` warning** → Explicitly disabled in tsconfig.
6. **Scope creep from 16 to 11 tasks** → Deferred quality scorecard trends, doc gardening automation, video capture harnesses to future plans.

## Work Objectives

### Core Objective
Create a monorepo that is **fully agent-legible and agent-operable** — where any AI agent can: read the knowledge base, understand the architecture, run all commands, make changes, validate them, and produce correct pull requests without human guidance beyond the initial prompt.

### Deliverables
- Git repo with Bun workspace monorepo structure
- Knowledge base: AGENTS.md, ARCHITECTURE.md, golden principles, decision log, PLANS.md template, runbooks
- React SPA frontend (`apps/web`) with Vite, React Router, shadcn/ui, Tailwind CSS v4, Zustand, React Query — scaffolded via shadcn CLI
- Hono API backend (`apps/api`) with health endpoint — scaffolded via Hono CLI
- Database package (`packages/db`) with Drizzle ORM, pg driver, health_check migration
- Shared types package (`packages/shared`) with Zod schemas for API contract
- Docker Compose for local Postgres
- Biome config for lint + format
- GitHub Actions CI (lint, typecheck, test, build)
- Import boundary check script
- Quality scorecard template

### Definition of Done (verifiable conditions with commands)
1. `git clone <repo> && cd <repo> && bun install` exits 0
2. `docker compose up -d` starts Postgres
3. `bun run dev` starts both frontend (localhost:5173) and backend (localhost:3000)
4. `curl http://localhost:3000/health` returns `{"status":"ok","db":"connected"}`
5. `bun run lint && bun run typecheck && bun run test` all exit 0
6. `bun run validate` runs all checks in sequence and exits 0
7. `bun run check:boundaries` exits 0 (import boundary validation)
8. `cat AGENTS.md` shows < 120 lines with clear pointers to docs/
9. GitHub Actions CI passes on push to main

### Must Have
- AGENTS.md as table of contents (< 120 lines), NOT encyclopedia
- All knowledge in-repo (docs/), nothing in external docs or Slack
- Stable command surface: dev, test, lint, typecheck, format, validate, check:boundaries
- Layered architecture contract documented and mechanically checked
- Every agent task should be completable from repo context alone

### Must NOT Have (guardrails)
- No giant AGENTS.md (> 150 lines = too long)
- No `verbatimModuleSyntax: true` in any tsconfig (breaks server/client boundaries)
- No Bun SQL driver for Postgres (use `pg` package — Bun SQL has concurrency bugs)
- No Turborepo / turbo.json (use Bun workspaces + root scripts only)
- No packages/ui (shadcn components live in apps/web/components/ui/ — extract shared package only when needed)
- No manual boilerplate scaffolding (use official CLI tools: shadcn, create-hono, bun init)
- No empty placeholder packages (every package must have real content)
- No cross-domain imports (enforced by boundary check script)
- No unstructured console.log (structured logging from day 1)
- No env vars accessed directly — only through config module
- No hardcoded URLs, ports, or connection strings

## Verification Strategy
> ZERO HUMAN INTERVENTION — all verification is agent-executed.
- **Test framework**: `bun test` (built-in, zero config)
- **Lint/Format**: Biome (`biome check --write`)
- **Type checking**: `tsc --noEmit` per workspace
- **QA policy**: Every task has agent-executed verification commands
- **Evidence**: `.sisyphus/evidence/task-{N}-{slug}.txt` (command output captures)
- **Structural enforcement**: Custom shell script for import boundaries

## Execution Strategy

### Parallel Execution Waves

**Wave 1: Foundation (sequential — each builds on prior)**
- Task 1: Git init + monorepo skeleton + Biome + tsconfig
- Task 2: Knowledge base (AGENTS.md, ARCHITECTURE.md, docs/)
- Task 3: Command contracts (root scripts, validate pipeline)
- Task 4: Docker Compose + database package (Drizzle + pg)

**Wave 2: App Scaffold (parallel — independent apps)**
- Task 5: React SPA frontend (`apps/web`)
- Task 6: Hono API backend (`apps/api`)
- Task 7: Shared types package (`packages/shared`)

**Wave 3: Integration & Hardening (sequential then parallel)**
- Task 8: Full-stack integration (frontend ↔ backend ↔ DB) — sequential, depends on all Wave 2
- Task 9: Import boundary check script (parallel with 10, after 8)
- Task 10: CI pipeline — GitHub Actions (parallel with 9, after 8)
- Task 11: Quality scorecard + PLANS.md finalization (after 9, 10)

### Dependency Matrix
| Task | Depends On | Blocks |
|------|-----------|--------|
| 1. Monorepo skeleton | — | 2, 3, 4, 5, 6, 7 |
| 2. Knowledge base | 1 | 3 (command docs), 11 |
| 3. Command contracts | 1, 2 | 4, 5, 6, 7, 8 |
| 4. Database package | 1, 3 | 6, 8 |
| 5. Frontend (apps/web) | 1, 3 | 8 |
| 6. Backend (apps/api) | 1, 3, 4 | 8 |
| 7. Shared types | 1, 3 | 8 |
| 8. Full-stack integration | 4, 5, 6, 7 | 9, 10 |
| 9. Boundary checks | 8 | 11 |
| 10. CI pipeline | 8 | 11 |
| 11. Quality + PLANS.md | 2, 10 | — |

### Agent Dispatch Summary
| Wave | Tasks | Categories |
|------|-------|-----------|
| Wave 1 | 4 tasks (sequential) | quick, writing, quick, unspecified-high |
| Wave 2 | 3 tasks (parallel) | unspecified-high, unspecified-high, quick |
| Wave 3 | 4 tasks (2 parallel pairs) | deep, quick, unspecified-high, writing |

## TODOs

<!-- TASKS START -->

- [x] 1. Init Git Repo + Bun Monorepo Skeleton

  **What to do**:
  - Run `git init` in /Users/ravindrabarthwal/Projects/water
  - Run `bun init -y` to create root package.json
  - Configure root `package.json` with:
    - `"workspaces": ["apps/*", "packages/*"]`
    - `"private": true`
    - Root scripts (placeholder, will be wired in Task 3)
  - Create directory structure: `apps/`, `packages/db/`, `packages/shared/`
    - NOTE: Do NOT create `apps/web` or `apps/api` — these will be scaffolded by CLI tools in Tasks 5 and 6
  - Create root `tsconfig.json` with:
    - `"compilerOptions": { "target": "ES2022", "module": "ESNext", "moduleResolution": "Bundler", "jsx": "react-jsx", "strict": true, "esModuleInterop": true, "skipLibCheck": true, "forceConsistentCasingInFileNames": true, "resolveJsonModule": true, "declaration": true, "declarationMap": true, "sourceMap": true, "verbatimModuleSyntax": false }`
    - `"references"` pointing to `packages/db` and `packages/shared` only (NOT apps/web or apps/api — those don't exist yet; Task 8 will add them after CLI scaffolding)
  - Install root dev tooling: `bun add -d @biomejs/biome typescript` (pinned versions for reproducible builds across environments)
  - Create `biome.json` with:
    - Formatter: indent 2 spaces, line width 100
    - Linter: recommended rules enabled
    - Organizer: import sorting enabled
    - Files: ignore `node_modules`, `dist`, `drizzle`, `.next`
  - Create `.gitignore`: node_modules, dist, .env, .env.local, *.log, drizzle/*.sql (generated), .sisyphus/evidence/
  - Create `bunfig.toml` if needed for workspace config
  - Create `.env.example` with placeholder vars: `DATABASE_URL=postgres://postgres:postgres@localhost:5432/water`, `PORT=3000`, `VITE_API_URL=http://localhost:3000`
  - Minimal README.md (will be expanded by knowledge base task)

  **Must NOT do**:
  - Do NOT enable `verbatimModuleSyntax`
  - Do NOT install workspace-level dependencies (workspace packages don't exist yet) — root dev tooling (Biome, TypeScript) is OK
  - Do NOT create apps/web or apps/api directories — CLI tools will create these in Tasks 5 and 6
  - Do NOT create package.json files inside workspace dirs yet (Tasks 4-7 handle that)
  - Do NOT add turbo.json or Turborepo

  **Recommended Agent Profile**:
  - Category: `quick` — Reason: File creation and config, no complex logic
  - Skills: [] — No specialized skills needed
  - Omitted: [`frontend-design`] — No UI work

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2, 3, 4, 5, 6, 7 | Blocked By: none

  **References**:
  - Bun workspaces: https://bun.sh/docs/install/workspaces
  - Biome config: https://biomejs.dev/reference/configuration/
  - tsconfig for monorepo: Use `references` for project references

  **Acceptance Criteria**:
  - [ ] `git log --oneline` shows initial commit
  - [ ] `cat package.json | grep workspaces` shows `["apps/*", "packages/*"]`
  - [ ] `ls apps` shows empty dir (web/api will be created by CLI later)
  - [ ] `ls packages` shows `db shared`
  - [ ] `cat tsconfig.json | grep verbatimModuleSyntax` shows `false`
  - [ ] `cat biome.json` is valid JSON with linter + formatter config
  - [ ] `cat .gitignore` includes node_modules, dist, .env
  - [ ] `cat .env.example` shows DATABASE_URL, PORT, VITE_API_URL
  - [ ] `test ! -f turbo.json` exits 0 (no Turborepo)

  **QA Scenarios**:
  ```
  Scenario: Repository structure is correct
    Tool: Bash
    Steps: ls -la && ls apps && ls packages && cat package.json
    Expected: .git/ exists, apps/ exists (empty), packages/{db,shared} exist, package.json has workspaces field
    Evidence: .sisyphus/evidence/task-1-repo-structure.txt

  Scenario: Config files are valid
    Tool: Bash
    Steps: node -e "JSON.parse(require('fs').readFileSync('tsconfig.json'))" && node -e "JSON.parse(require('fs').readFileSync('biome.json'))"
    Expected: Both commands exit 0 (valid JSON)
    Evidence: .sisyphus/evidence/task-1-config-valid.txt
  ```

  **Commit**: YES | Message: `chore(repo): init monorepo with Bun workspaces and Biome` | Files: package.json, bun.lockb, tsconfig.json, biome.json, .gitignore, .env.example, bunfig.toml, README.md, packages/db/.gitkeep, packages/shared/.gitkeep


- [x] 2. Knowledge Base — AGENTS.md, ARCHITECTURE.md, docs/

  **What to do**:
  Create the complete in-repo knowledge base that makes this project agent-legible. This is THE core harness engineering deliverable.

  **AGENTS.md** (root, < 120 lines):
  - Project name and one-line description
  - Quick start commands: `bun install`, `docker compose up -d`, `bun run dev`, `bun run validate`
  - Link map to deeper docs:
    - Architecture → `ARCHITECTURE.md`
    - Golden principles → `docs/golden-principles.md`
    - Product brief → `docs/product/brief.md`
    - Decision log → `docs/decisions/log.md`
    - Runbooks → `docs/runbooks/`
    - Execution plans → `docs/plans/`
    - Quality scorecard → `docs/quality/scorecard.md`
  - Workspace layout overview (apps/web, apps/api, packages/db, packages/shared)
  - Key constraints: no direct env access (use config), parse at boundaries (Zod), structured logging only, one domain per directory
  - Agent-specific instructions: how to create a new feature, how to add an API endpoint, how to add a database migration
  - What NOT to do: don't modify root configs without updating docs, don't add deps without checking golden principles

  **ARCHITECTURE.md** (root):
  - Bird's eye overview: what this project is and how it's structured
  - Codemap: name every workspace package with its purpose
  - Layered architecture contract per domain:
    ```
    types/       → Pure type definitions + Zod schemas. No imports from other layers.
    config/      → Environment config. Imports: types only.
    repo/        → Data access (Drizzle queries). Imports: types, config.
    service/     → Business logic. Imports: types, config, repo.
    runtime/     → Server setup, middleware, routes. Imports: types, config, service.
    ui/          → React components. Imports: types, config (frontend config only).
    ```
  - Import boundaries: which packages can import which
    - `packages/shared` → imports nothing from apps/
    - `packages/db` → imports from `packages/shared` (types only)
    - `apps/api` → imports from `packages/db`, `packages/shared`
    - `apps/web` → imports from `packages/shared` only (NEVER `packages/db`)
  - Cross-cutting concerns: logging, error handling, config — all through explicit providers
  - Naming conventions: files kebab-case, types PascalCase, functions camelCase, constants SCREAMING_SNAKE_CASE

  **docs/golden-principles.md**:
  Core beliefs that agents must follow (inspired by OpenAI article):
  1. Parse, don't validate — Zod schemas at every boundary (API input, DB output, env vars)
  2. Repository is the single source of truth — if it's not committed, it doesn't exist
  3. Boring tech wins — prefer well-documented, widely-used libraries over clever ones
  4. Structured logging only — no console.log, use the project logger with context
  5. Config through modules, not env vars — centralized config with validation
  6. One domain, one directory — no cross-domain imports
  7. Tests are documentation — every function's tests describe its contract
  8. Small, focused commits — one logical change per commit
  9. Execution plans for complex work — anything > 2 files or > 1 hour gets a plan
  10. Agent-legible error messages — lint errors, test failures, and build errors should contain remediation instructions

  **docs/product/brief.md**: Placeholder with structure (Purpose, Users, Core Features, Non-Goals). States "Product domain TBD — this is a harness-first setup."

  **docs/decisions/log.md**: Initial decisions already made:
  - Bun over npm/pnpm: universal runtime, fast, built-in test runner
  - Hono over Express/Elysia: portable, well-documented, great agent legibility
  - Drizzle over Prisma: TypeScript-native, SQL-like, better for agents
  - pg over Bun SQL: Bun SQL has concurrency bug (unmerged PR #4109)
  - Biome over ESLint+Prettier: 25-56x faster, single config, agent-legible
  - React SPA over TanStack Start: separate frontend/backend for flexibility
  - Bun workspaces over Turborepo: simpler stack, Bun workspaces sufficient for this project. shadcn `--monorepo` flag forces Turborepo + packages/ui — rejected.
  - shadcn CLI for frontend scaffolding: `bunx --bun shadcn@latest init --preset autRToQ --template react-router` creates Vite + React Router v7 + Tailwind CSS v4 + shadcn/ui in one command. No manual boilerplate.
  - Hono CLI for backend scaffolding: `bun create hono@latest` with bun template creates minimal Hono app. Layered with our config/middleware/logging patterns after scaffolding.
  - CLI-first scaffolding principle: use official CLI tools to generate starting point, then adapt structure to harness engineering conventions. Don't hand-write boilerplate that CLI tools handle.
  - No packages/ui (YAGNI): shadcn components live in apps/web/components/ui/. Extract to shared package only when a second consumer emerges.
  - Tailwind CSS v4 via shadcn: shadcn CLI pre-configures Tailwind CSS v4 with CSS-first configuration (no tailwind.config.js). Uses `@theme` and `@plugin` directives in CSS.

  **docs/runbooks/dev.md**: How to set up local development (clone, install, docker compose up, bun run dev)
  **docs/runbooks/validate.md**: What `bun run validate` checks and what to do when it fails
  **docs/runbooks/new-feature.md**: Step-by-step for creating a new feature (create plan → implement → test → PR)
  **docs/runbooks/new-migration.md**: How to create and apply database migrations with Drizzle

  **docs/plans/_template.md**: The execution plan template based on OpenAI's PLANS.md pattern (adapted). Include: Purpose, Progress (checkboxes with timestamps), Surprises & Discoveries, Decision Log, Outcomes & Retrospective, Context, Plan of Work, Validation, Artifacts.

  **docs/plans/active/.gitkeep**: Directory for active plans
  **docs/plans/completed/.gitkeep**: Directory for completed plans

  **docs/quality/scorecard.md**: Template with domains (web, api, db, shared) × layers (types, config, repo, service, runtime, ui) graded as: ✅ solid / ⚠️ needs work / ❌ missing / ➖ not applicable. Initial state: all ➖ except for the scaffolded code which will be ⚠️.

  **Must NOT do**:
  - Do NOT make AGENTS.md > 150 lines
  - Do NOT duplicate information — reference other docs
  - Do NOT include code examples in AGENTS.md — put them in runbooks
  - Do NOT write aspirational content — only document what actually exists

  **Recommended Agent Profile**:
  - Category: `writing` — Reason: Heavy documentation authoring, requires careful prose
  - Skills: [] — No specialized skills needed
  - Omitted: [`frontend-design`] — No UI work

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 3, 11 | Blocked By: 1

  **References**:
  - OpenAI harness engineering article: knowledge base structure described in article (docs/ directory layout)
  - matklad ARCHITECTURE.md: https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html — bird's eye → codemap → invariants → boundaries pattern
  - OpenAI PLANS.md template: full template captured in draft at `.sisyphus/drafts/harness-engineering-bootstrap.md` under "Execution Plans" section
  - Parse don't validate: https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/ — core golden principle

  **Acceptance Criteria**:
  - [ ] `wc -l AGENTS.md` shows < 120 lines
  - [ ] `cat AGENTS.md | grep -c 'docs/'` shows >= 5 (links to deeper docs)
  - [ ] `test -f ARCHITECTURE.md` exits 0
  - [ ] `test -f docs/golden-principles.md` exits 0
  - [ ] `test -f docs/product/brief.md` exits 0
  - [ ] `test -f docs/decisions/log.md` exits 0
  - [ ] `test -f docs/runbooks/dev.md` exits 0
  - [ ] `test -f docs/runbooks/validate.md` exits 0
  - [ ] `test -f docs/runbooks/new-feature.md` exits 0
  - [ ] `test -f docs/runbooks/new-migration.md` exits 0
  - [ ] `test -f docs/plans/_template.md` exits 0
  - [ ] `test -f docs/quality/scorecard.md` exits 0
  - [ ] `grep -q "verbatimModuleSyntax" docs/decisions/log.md` — decision logged (not necessarily this exact term but the Bun SQL decision)

  **QA Scenarios**:
  ```
  Scenario: AGENTS.md is a concise map, not an encyclopedia
    Tool: Bash
    Steps: wc -l AGENTS.md && grep -c 'docs/' AGENTS.md
    Expected: Line count < 120, docs/ references >= 5
    Evidence: .sisyphus/evidence/task-2-agents-md.txt

  Scenario: All knowledge base files exist with content
    Tool: Bash
    Steps: for f in ARCHITECTURE.md docs/golden-principles.md docs/product/brief.md docs/decisions/log.md docs/runbooks/dev.md docs/plans/_template.md docs/quality/scorecard.md; do echo "--- $f ---"; wc -l "$f"; done
    Expected: Each file exists and has > 5 lines of content (not empty)
    Evidence: .sisyphus/evidence/task-2-knowledge-base.txt

  Scenario: Golden principles cover critical invariants
    Tool: Bash
    Steps: grep -i "parse" docs/golden-principles.md && grep -i "logging" docs/golden-principles.md && grep -i "config" docs/golden-principles.md
    Expected: All three keywords found (parse-at-boundaries, structured logging, config-through-modules)
    Evidence: .sisyphus/evidence/task-2-golden-principles.txt
  ```

  **Commit**: YES | Message: `docs(knowledge): add AGENTS.md, ARCHITECTURE.md, golden principles, and full knowledge base` | Files: AGENTS.md, ARCHITECTURE.md, docs/**


- [x] 3. Command Contracts — Root Scripts + Validate Pipeline

  **What to do**:
  Wire up the stable command surface that agents use to operate. These are the "API" of the developer experience.

  In root `package.json`, add scripts:
  ```json
  {
    "scripts": {
      "dev": "bun run --filter './apps/*' dev",
      "dev:web": "bun run --cwd apps/web dev",
      "dev:api": "bun run --cwd apps/api dev",
      "build": "bun run --filter './apps/*' build",
      "test": "bun test --recursive",
      "lint": "bunx @biomejs/biome check .",
      "format": "bunx @biomejs/biome check --write .",
      "typecheck": "bun run --filter '*' typecheck",
      "validate": "bun run lint && bun run typecheck && bun run test && bun run build",
      "check:boundaries": "bash scripts/check-boundaries.sh",
      "db:generate": "bun run --cwd packages/db generate",
      "db:migrate": "bun run --cwd packages/db migrate",
      "db:studio": "bun run --cwd packages/db studio"
    }
  }
  ```

  Create `scripts/check-boundaries.sh` as a placeholder (will be implemented in Task 9):
  ```bash
  #!/bin/bash
  echo "Import boundary checks not yet implemented. See Task 9."
  exit 0
  ```

  Update `docs/runbooks/validate.md` to describe what each command does and common failure modes.
  Update `AGENTS.md` command reference section.

  **Must NOT do**:
  - Do NOT make commands that require manual intervention
  - Do NOT use `cd` in scripts — use `--cwd` or `--filter`
  - Do NOT add commands that depend on packages not yet installed (they'll be no-ops or fail gracefully)

  **Recommended Agent Profile**:
  - Category: `quick` — Reason: Script wiring, small config changes
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 4, 5, 6, 7, 8 | Blocked By: 1, 2

  **References**:
  - Bun filter: https://bun.sh/docs/cli/filter — `--filter` flag for workspace commands
  - Biome CLI: https://biomejs.dev/reference/cli/ — `biome check` and `biome check --write`

  **Acceptance Criteria**:
  - [ ] `cat package.json | grep -c '"scripts"'` shows scripts section exists
  - [ ] `bun run validate 2>&1 || true` — runs without crashing (individual commands may fail since packages aren't set up yet, but the script itself resolves)
  - [ ] `test -f scripts/check-boundaries.sh` exits 0
  - [ ] `bash scripts/check-boundaries.sh` exits 0

  **QA Scenarios**:
  ```
  Scenario: All root scripts are defined
    Tool: Bash
    Steps: bun run 2>&1 | grep -E '(dev|build|test|lint|format|typecheck|validate|check:boundaries|db:generate|db:migrate)'
    Expected: All 10+ commands listed
    Evidence: .sisyphus/evidence/task-3-scripts.txt

  Scenario: Validate pipeline is wired
    Tool: Bash
    Steps: grep '"validate"' package.json
    Expected: Shows lint && typecheck && test && build chain
    Evidence: .sisyphus/evidence/task-3-validate.txt
  ```

  **Commit**: YES | Message: `chore(scripts): wire root command contracts and validate pipeline` | Files: package.json, scripts/check-boundaries.sh, docs/runbooks/validate.md, AGENTS.md


- [x] 4. Docker Compose + Database Package (packages/db)

  **What to do**:

  **Docker Compose** (root `docker-compose.yml`):
  ```yaml
  services:
    postgres:
      image: postgres:16-alpine
      environment:
        POSTGRES_USER: postgres
        POSTGRES_PASSWORD: postgres
        POSTGRES_DB: water
      ports:
        - "5432:5432"
      volumes:
        - pgdata:/var/lib/postgresql/data
      healthcheck:
        test: ["CMD-SHELL", "pg_isready -U postgres"]
        interval: 5s
        timeout: 5s
        retries: 5
  volumes:
    pgdata:
  ```

  **packages/db** setup:
  - `bun init -y` in `packages/db`
  - Set `"name": "@water/db"` and `"private": true` in `packages/db/package.json`
  - Install: `bun add drizzle-orm pg dotenv --cwd packages/db` and `bun add -d drizzle-kit @types/pg --cwd packages/db`
  - Create `.env` from template for local dev: `test -f .env || cp .env.example .env` (run from project root — .env is git-ignored, needed for DB connection)
  - **CRITICAL**: Use `pg` (node-postgres) driver, NOT Bun SQL. Bun SQL has a concurrency bug with an unmerged PR (#4109 since Feb 2025).
  - Create `packages/db/src/connection.ts`: Drizzle connection using `pg` Pool, reading DATABASE_URL from env via a config module
  - Create `packages/db/src/config.ts`: Zod-validated config reading DATABASE_URL
  - Create `packages/db/src/schema/index.ts`: Export all schemas
  - Create `packages/db/src/schema/health-check.ts`: Simple health_check table (id, checked_at timestamp)
  - Create `packages/db/src/index.ts`: Re-export connection, schemas, types
  - Create `packages/db/drizzle.config.ts`: Drizzle Kit config pointing to schema and DATABASE_URL
  - Add scripts to `packages/db/package.json`:
    ```json
    {
      "scripts": {
        "generate": "bunx drizzle-kit generate",
        "migrate": "bunx drizzle-kit migrate",
        "studio": "bunx drizzle-kit studio",
        "typecheck": "tsc --noEmit",
        "test": "bun test"
      }
    }
    ```
  - Create `packages/db/tsconfig.json` extending root
  - Write a test: `packages/db/src/__tests__/connection.test.ts` — verifies connection to Postgres and health_check table query
  - Run `bunx drizzle-kit generate` to create first migration

  **Must NOT do**:
  - Do NOT use `bun:sql` or Bun's built-in SQL driver
  - Do NOT hardcode connection strings — use config module with Zod validation
  - Do NOT skip the health_check table — it's the smoke test for DB connectivity
  - Do NOT put business logic in this package — it's data access only

  **Recommended Agent Profile**:
  - Category: `unspecified-high` — Reason: Multiple files, Drizzle setup, needs careful driver selection
  - Skills: [] — No specialized skills needed
  - Omitted: [`supabase-postgres-best-practices`] — Not using Supabase

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 6, 8 | Blocked By: 1, 3

  **References**:
  - Drizzle ORM with pg: https://orm.drizzle.team/docs/get-started/postgresql-new#node-postgres
  - Drizzle Kit: https://orm.drizzle.team/docs/kit-overview
  - pg driver: https://node-postgres.com/
  - Parse don't validate: `docs/golden-principles.md` principle #1 — Zod schema for DATABASE_URL

  **Acceptance Criteria**:
  - [ ] `docker compose up -d` starts Postgres, `docker compose ps` shows healthy
  - [ ] `cat packages/db/package.json | grep '"pg"'` — uses pg driver (not bun:sql)
  - [ ] `bunx drizzle-kit generate --cwd packages/db` exits 0 (migration generated)
  - [ ] `bun test --cwd packages/db` exits 0 (connection test passes with Docker Postgres running)
  - [ ] `grep -r "bun:sql" packages/db/` returns nothing (no Bun SQL usage)

  **QA Scenarios**:
  ```
  Scenario: Database connection works
    Tool: Bash
    Steps: docker compose up -d && sleep 3 && bun test --cwd packages/db
    Expected: Tests pass, connection verified, health_check table queryable
    Evidence: .sisyphus/evidence/task-4-db-connection.txt

  Scenario: Bun SQL driver is NOT used
    Tool: Bash
    Steps: grep -r "bun:sql\|Bun.sql" packages/db/ || echo "PASS: No Bun SQL usage found"
    Expected: "PASS: No Bun SQL usage found"
    Evidence: .sisyphus/evidence/task-4-no-bun-sql.txt

  Scenario: Config validates environment
    Tool: Bash
    Steps: DATABASE_URL="" bun run --cwd packages/db src/config.ts 2>&1 || true
    Expected: Zod validation error for empty DATABASE_URL (not a crash)
    Evidence: .sisyphus/evidence/task-4-config-validation.txt
  ```

  **Commit**: YES | Message: `feat(db): add Docker Compose for Postgres and Drizzle ORM package with pg driver` | Files: docker-compose.yml, packages/db/**


- [x] 5. React SPA Frontend (apps/web) — via shadcn CLI

  **What to do**:
  Scaffold the React SPA using the shadcn CLI, then layer Zustand and React Query on top. Adapt the CLI-generated structure to harness engineering conventions.

  **Step 1: CLI Scaffold** (creates apps/web directory and contents):
  - Run from project root: `bunx --bun shadcn@latest init --preset autRToQ --template react-router --name web --cwd apps --defaults --no-monorepo --base radix`
  - Flag explanation:
    - `--cwd apps` → sets working directory to `apps/` (which exists from Task 1)
    - `--name web` → creates `web/` subdirectory inside `apps/`, resulting in `apps/web/`
    - `--defaults` → suppresses all interactive prompts (style, color, etc.)
    - `--no-monorepo` → prevents Turborepo + packages/ui scaffolding (CRITICAL — without this, shadcn may detect the monorepo workspaces field and scaffold Turborepo)
    - `--base radix` → selects Radix as component library (prevents interactive prompt)
    - `--preset autRToQ` → applies user's saved style/theme choices from ui.shadcn.com/create
  - This creates: Vite config, React Router v7, Tailwind CSS v4 (CSS-first config via `app.css` with `@theme`/`@plugin` directives — no `tailwind.config.js`), `components.json`, `src/lib/utils.ts` (cn utility), `src/components/ui/` directory for shadcn components, `index.html`, `tsconfig.json`, `package.json`, and starter route files
  - **FALLBACK**: If shadcn fails with "No import alias found in tsconfig.json", ensure the generated `apps/web/tsconfig.json` contains `compilerOptions.paths` with `"@/*": ["./src/*"]`, then re-run with `--force` appended. If the preset `autRToQ` is invalid/expired, remove `--preset autRToQ` and proceed with `--defaults` only (will use default shadcn theme).
  - **FALLBACK 2**: If shadcn still prompts interactively despite all flags, try: `echo '' | bunx --bun shadcn@latest init ...` to send empty responses (accepting defaults).

  **Step 2: Verify CLI output** (before modifying anything):
  - `ls apps/web/` — confirm directory created with expected files
  - `cat apps/web/package.json` — confirm React, React Router, Vite present
  - `cat apps/web/components.json` — confirm shadcn config
  - `cat apps/web/vite.config.ts` — check Vite config structure
  - Record any deviations from expected structure in commit message

  **Step 3: Update package.json workspace name**:
  - Set `"name": "@water/web"` in `apps/web/package.json` (shadcn may use a different name)
  - Ensure `"private": true` is set

  **Step 4: Layer additional dependencies**:
  - `bun add zustand @tanstack/react-query --cwd apps/web`
  - These are NOT part of shadcn scaffold — they're our additions

  **Step 5: Adapt to harness conventions** (modify CLI-generated files):
  - Update `apps/web/vite.config.ts`: Add API proxy config:
    ```ts
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    }
    ```
  - Update `apps/web/tsconfig.json`: Ensure `"verbatimModuleSyntax": false` and it extends the root tsconfig via `"extends": "../../tsconfig.json"` (or keeps shadcn's config but with this override)
  - Ensure scripts include:
    ```json
    {
      "scripts": {
        "dev": "vite",
        "build": "vite build",
        "preview": "vite preview",
        "typecheck": "tsc --noEmit",
        "test": "bun test"
      }
    }
    ```

  **Step 6: Add harness-specific files** (not created by CLI):
  - Create `apps/web/src/lib/query-client.ts`: React Query client instance with sensible defaults (staleTime: 1000 * 60, retry: 1)
  - Create `apps/web/src/lib/store.ts`: Zustand store skeleton (empty state, ready for product domains)
  - Create `apps/web/src/lib/api.ts`: Typed fetch wrapper for API calls. Reads base URL from `import.meta.env.VITE_API_URL` (fallback to `/api` for proxy). Returns parsed JSON with Zod validation.
  - Create `apps/web/src/hooks/use-health.ts`: React Query hook for health check endpoint (will be wired in Task 8)

  **Step 7: Update root entry** to use providers:
  - Wrap app in `QueryClientProvider` (from `@tanstack/react-query`)
  - Keep React Router setup from shadcn scaffold (don't break it)
  - Add a simple `/health` route that uses the health hook

  **Step 8: Install local dependencies only** (NOT root bun install):
  - `bun add zustand @tanstack/react-query --cwd apps/web` (if not done in Step 4)
  - Do NOT run `bun install` from the monorepo root — Task 8 handles root-level dependency resolution after all Wave 2 tasks complete. Running it here during parallel execution risks lockfile corruption.

  **Step 9: Smoke test**:
  - `bun run --cwd apps/web dev &` — verify dev server starts on port 5173
  - `bun run --cwd apps/web build` — verify production build succeeds
  - `bun run --cwd apps/web typecheck` — verify TypeScript checks pass
  - Write smoke test: `apps/web/src/__tests__/app.test.tsx` — verifies App component renders without crashing

  **Must NOT do**:
  - Do NOT import from `packages/db` (frontend NEVER touches DB package)
  - Do NOT hardcode API URLs — use VITE_API_URL env var or /api proxy
  - Do NOT delete or restructure shadcn's generated files unnecessarily — adapt, don't rewrite
  - Do NOT remove Tailwind CSS v4 configuration that shadcn set up
  - Do NOT add complex routing — just index + health routes on top of shadcn's starter
  - Do NOT install Tailwind CSS separately — shadcn CLI already configures it
  - Do NOT create a `tailwind.config.js` — Tailwind CSS v4 uses CSS-first config via `@theme` directives in the CSS file
  - Do NOT add a packages/ui — shadcn components live in apps/web/components/ui/

  **Recommended Agent Profile**:
  - Category: `unspecified-high` — Reason: CLI scaffolding + post-scaffold layering + proxy config + provider wiring
  - Skills: [`shadcn-ui`] — Needed for understanding shadcn CLI output and components.json structure
  - Omitted: [`frontend-design`] — Scaffold only, no visual design
  - Omitted: [`vercel-react-best-practices`] — Not using Next.js/Vercel

  **Parallelization**: Can Parallel: YES (with Tasks 6, 7) | Wave 2 | Blocks: 8 | Blocked By: 1, 3

  **References**:
  - shadcn CLI init: https://ui.shadcn.com/docs/cli — `init` command with `--preset`, `--template`, `--cwd` flags
  - shadcn React Router template: https://ui.shadcn.com/docs/installation/react-router — expected file structure after init
  - Vite proxy: https://vite.dev/config/server-options.html#server-proxy — proxy /api to backend
  - Zustand: https://zustand.docs.pmnd.rs/getting-started/introduction
  - React Query: https://tanstack.com/query/latest/docs/framework/react/overview
  - Tailwind CSS v4: https://tailwindcss.com/blog/tailwindcss-v4 — CSS-first configuration, no tailwind.config.js

  **Acceptance Criteria**:
  - [ ] `test -d apps/web` — directory created by shadcn CLI
  - [ ] `cat apps/web/components.json | grep -q "react-router"` — shadcn config present
  - [ ] `cat apps/web/package.json | grep -q "@water/web"` — workspace name set
  - [ ] `cat apps/web/package.json | grep -q "zustand"` — Zustand installed
  - [ ] `cat apps/web/package.json | grep -q "@tanstack/react-query"` — React Query installed
  - [ ] `bun run --cwd apps/web dev &` starts Vite dev server on port 5173
  - [ ] `curl -s http://localhost:5173/ | grep -q 'root'` — HTML contains root div
  - [ ] `bun run --cwd apps/web build` exits 0 (production build succeeds)
  - [ ] `bun run --cwd apps/web typecheck` exits 0
  - [ ] `bun test --cwd apps/web` exits 0
  - [ ] `grep -r "packages/db" apps/web/` returns nothing (no DB imports)
  - [ ] `test ! -f apps/web/tailwind.config.js` — no legacy Tailwind config (v4 uses CSS-first)
  - [ ] `cat apps/web/tsconfig.json | grep -q "verbatimModuleSyntax"` — set to false

  **QA Scenarios**:
  ```
  Scenario: shadcn CLI scaffold is complete
    Tool: Bash
    Steps: ls apps/web/ && cat apps/web/components.json && cat apps/web/package.json
    Expected: Directory exists with components.json, package.json, vite.config.ts, src/, index.html
    Evidence: .sisyphus/evidence/task-5-scaffold.txt

  Scenario: Dev server starts and serves HTML
    Tool: Bash
    Steps: bun run --cwd apps/web dev & sleep 3 && curl -s http://localhost:5173/ && kill %1
    Expected: HTML response containing <div id="root">
    Evidence: .sisyphus/evidence/task-5-dev-server.txt

  Scenario: Production build succeeds
    Tool: Bash
    Steps: bun run --cwd apps/web build && ls apps/web/dist/
    Expected: Build exits 0, dist/ contains index.html and assets/
    Evidence: .sisyphus/evidence/task-5-build.txt

  Scenario: Frontend does NOT import database package
    Tool: Bash
    Steps: grep -r "packages/db\|@water/db" apps/web/ || echo "PASS: No DB imports"
    Expected: "PASS: No DB imports"
    Evidence: .sisyphus/evidence/task-5-no-db-import.txt

  Scenario: Tailwind CSS v4 configured correctly (no legacy config)
    Tool: Bash
    Steps: test ! -f apps/web/tailwind.config.js && test ! -f apps/web/tailwind.config.ts && echo "PASS: CSS-first Tailwind v4"
    Expected: "PASS: CSS-first Tailwind v4"
    Evidence: .sisyphus/evidence/task-5-tailwind-v4.txt
  ```

  **Commit**: YES | Message: `feat(web): scaffold React SPA via shadcn CLI with Tailwind v4, add Zustand and React Query` | Files: apps/web/**


- [x] 6. Hono API Backend (apps/api) — via Hono CLI

  **What to do**:
  Scaffold the Hono backend using the official Hono CLI, then layer structured logging, config module, health endpoint, and DB integration on top. Adapt to harness engineering conventions.

  **Step 1: CLI Scaffold** (creates apps/api directory and contents):
  - Run from project root: `bun create hono@latest apps/api --template bun --pm bun`
  - Flag explanation:
    - `apps/api` → target directory (creates it)
    - `--template bun` → selects the Bun template (CRITICAL — without this, create-hono prompts interactively for template selection, which blocks the agent)
    - `--pm bun` → ensures Bun is used as package manager
  - This creates: `src/index.ts` (minimal Hono app with `export default app`), `package.json`, `tsconfig.json`, `.gitignore`, `README.md`
  - The generated `src/index.ts` will look like:
    ```ts
    import { Hono } from 'hono'
    const app = new Hono()
    app.get('/', (c) => c.text('Hello Hono!'))
    export default app
    ```

  **Step 2: Verify CLI output** (before modifying anything):
  - `ls apps/api/` — confirm directory created with expected files
  - `cat apps/api/package.json` — confirm hono dependency present
  - `cat apps/api/src/index.ts` — confirm Hono app structure
  - Record any deviations from expected structure in commit message

  **Step 3: Update package.json**:
  - Set `"name": "@water/api"` in `apps/api/package.json`
  - Set `"private": true`
  - Add workspace dependencies: `"@water/db": "workspace:*"`, `"@water/shared": "workspace:*"`
  - Install additional deps: `bun add zod dotenv --cwd apps/api`
  - Install dev deps: `bun add -d @types/node --cwd apps/api`
  - **IMPORTANT**: Do NOT install `@hono/node-server` — Bun natively serves Hono via `export default app` pattern. The CLI already sets this up correctly.

  **Step 4: Update scripts**:
  - Ensure `apps/api/package.json` has:
    ```json
    {
      "scripts": {
        "dev": "bun run --hot src/index.ts",
        "build": "bun build src/index.ts --outdir dist --target bun",
        "start": "bun dist/index.js",
        "typecheck": "tsc --noEmit",
        "test": "bun test"
      }
    }
    ```
  - Note: `--hot` for dev (Bun's hot reload), `--target bun` for build (not node)

  **Step 5: Update tsconfig.json**:
  - Ensure it extends root: `"extends": "../../tsconfig.json"`
  - Ensure `"verbatimModuleSyntax": false`
  - Add path alias if needed: `"@/*": ["./src/*"]`

  **Step 6: Restructure src/ to harness conventions**:
  - Rewrite `apps/api/src/index.ts`: Import app from `./app`, configure port via config module, use `export default { port, fetch: app.fetch }` pattern for Bun
  - Create `apps/api/src/app.ts`: Hono app instance with middleware chain (CORS, error handler, structured logger)
  - Create `apps/api/src/config.ts`: Zod-validated config reading env vars:
    ```ts
    const configSchema = z.object({
      PORT: z.coerce.number().default(3000),
      DATABASE_URL: z.string().url(),
      CORS_ORIGIN: z.string().default('http://localhost:5173'),
    })
    ```
  - Create `apps/api/src/routes/health.ts`: GET /health endpoint that queries DB health_check table via `@water/db`
  - Create `apps/api/src/middleware/error-handler.ts`: Global error handler returning structured JSON errors with `@water/shared` error schema
  - Create `apps/api/src/middleware/logger.ts`: Structured request logging middleware (JSON format: timestamp, method, path, status, duration)
  - Create `apps/api/src/lib/logger.ts`: Structured logger utility (JSON output to stdout, context fields, log levels)

  **Step 7: Cleanup + local deps only** (NOT root bun install):
  - If `bun create` auto-installed dependencies (check for `apps/api/node_modules` or `apps/api/bun.lockb`), delete them: `rm -rf apps/api/node_modules apps/api/bun.lockb` — root `bun install` in Task 8 will handle monorepo resolution.
  - Install additional local deps: `bun add zod dotenv --cwd apps/api` and `bun add -d @types/node --cwd apps/api`
  - Do NOT run `bun install` from the monorepo root — Task 8 handles root-level dependency resolution after all Wave 2 tasks complete. Running it here during parallel execution risks lockfile corruption.

  **Step 8: Smoke test**:
  - `bun run --cwd apps/api dev &` — verify server starts on port 3000
  - `curl http://localhost:3000/health` — verify health endpoint works (requires Docker Postgres running)
  - `bun run --cwd apps/api build` — verify production build succeeds
  - `bun run --cwd apps/api typecheck` — verify TypeScript checks pass

  **Step 9: Write tests**:
  - `apps/api/src/__tests__/health.test.ts` — test health endpoint returns 200 with status ok (use Hono's `app.request()` for unit testing without starting server)
  - `apps/api/src/__tests__/error-handler.test.ts` — test error handler returns structured JSON matching `@water/shared` error schema

  **Must NOT do**:
  - Do NOT use `console.log` — use structured logger
  - Do NOT hardcode port or URLs — use config module
  - Do NOT install `@hono/node-server` — Bun serves Hono natively via `export default app`
  - Do NOT use `app.listen()` — use `export default { port, fetch: app.fetch }` pattern for Bun
  - Do NOT add auth middleware yet — defer to product phase
  - Do NOT add complex routes — just /health for now
  - Do NOT delete Hono CLI's .gitignore or README.md unless they conflict with root

  **Recommended Agent Profile**:
  - Category: `unspecified-high` — Reason: CLI scaffolding + post-scaffold restructuring + middleware patterns + DB integration
  - Skills: [] — No specialized skills needed
  - Omitted: [`agents-sdk`] — Not building Cloudflare agents

  **Parallelization**: Can Parallel: YES (with Tasks 5, 7) | Wave 2 | Blocks: 8 | Blocked By: 1, 3, 4

  **References**:
  - Hono getting started (Bun): https://hono.dev/docs/getting-started/bun — `bun create hono@latest`, bun template, `export default app` pattern
  - Hono starter template: https://github.com/honojs/starter/tree/main/templates/bun — exact files created by CLI
  - Hono middleware: https://hono.dev/docs/guides/middleware — CORS, error handling
  - Hono testing: https://hono.dev/docs/guides/testing — `app.request()` for unit tests without server
  - Structured logging: `docs/golden-principles.md` principle #4
  - Parse at boundaries: `docs/golden-principles.md` principle #1 — Zod config schema

  **Acceptance Criteria**:
  - [ ] `test -d apps/api` — directory created by Hono CLI
  - [ ] `cat apps/api/package.json | grep -q "@water/api"` — workspace name set
  - [ ] `cat apps/api/package.json | grep -q "hono"` — Hono dependency present
  - [ ] `grep -q "@hono/node-server" apps/api/package.json && echo "FAIL" || echo "PASS"` — no node-server package
  - [ ] `bun run --cwd apps/api dev &` starts Hono server on port 3000
  - [ ] `curl -s http://localhost:3000/health | grep -q '"status"'` — returns JSON with status field
  - [ ] `bun run --cwd apps/api build` exits 0
  - [ ] `bun run --cwd apps/api typecheck` exits 0
  - [ ] `bun test --cwd apps/api` exits 0
  - [ ] `grep -r "console.log" apps/api/src/ | grep -v test | grep -v __tests__` returns nothing
  - [ ] `grep -q "app.listen" apps/api/src/ || echo "PASS"` — no app.listen() calls (uses export default pattern)

  **QA Scenarios**:
  ```
  Scenario: Hono CLI scaffold is complete
    Tool: Bash
    Steps: ls apps/api/ && cat apps/api/package.json
    Expected: Directory exists with src/index.ts, package.json, tsconfig.json. Hono dependency present.
    Evidence: .sisyphus/evidence/task-6-scaffold.txt

  Scenario: Health endpoint returns DB status
    Tool: Bash
    Steps: docker compose up -d && sleep 2 && bun run --cwd apps/api dev & sleep 2 && curl -s http://localhost:3000/health && kill %1
    Expected: {"status":"ok","db":"connected"} (or similar structured response)
    Evidence: .sisyphus/evidence/task-6-health-endpoint.txt

  Scenario: No console.log in production code
    Tool: Bash
    Steps: grep -r "console.log" apps/api/src/ --include="*.ts" | grep -v __tests__ | grep -v test || echo "PASS: No console.log"
    Expected: "PASS: No console.log"
    Evidence: .sisyphus/evidence/task-6-no-console-log.txt

  Scenario: Error handler returns structured JSON
    Tool: Bash
    Steps: bun test --cwd apps/api --grep "error"
    Expected: Error handler tests pass, JSON error response verified
    Evidence: .sisyphus/evidence/task-6-error-handler.txt

  Scenario: Uses Bun-native serving (not @hono/node-server)
    Tool: Bash
    Steps: grep -r "@hono/node-server\|app.listen" apps/api/src/ || echo "PASS: Bun-native serving"
    Expected: "PASS: Bun-native serving"
    Evidence: .sisyphus/evidence/task-6-bun-native.txt
  ```

  **Commit**: YES | Message: `feat(api): scaffold Hono backend via CLI with health endpoint and structured logging` | Files: apps/api/**


- [x] 7. Shared Types Package (packages/shared)

  **What to do**:
  Create the shared types package that defines the API contract between frontend and backend using Zod schemas.

  - `bun init -y` in `packages/shared`
  - Set `"name": "@water/shared"` and `"private": true` in `packages/shared/package.json`
  - Install: `bun add zod --cwd packages/shared`
  - Create `packages/shared/src/index.ts`: Re-export all schemas and types
  - Create `packages/shared/src/schemas/health.ts`: Zod schema for health endpoint response (`{ status: "ok" | "error", db: "connected" | "disconnected" }`)
  - Create `packages/shared/src/schemas/api-error.ts`: Zod schema for API error response (`{ error: string, code: string, details?: unknown }`)
  - Create `packages/shared/src/schemas/index.ts`: Re-export all schemas
  - Create `packages/shared/tsconfig.json` extending root
  - Add scripts:
    ```json
    {
      "scripts": {
        "typecheck": "tsc --noEmit",
        "test": "bun test"
      }
    }
    ```
  - Write test: `packages/shared/src/__tests__/schemas.test.ts` — verifies Zod schemas parse valid data and reject invalid data

  **Must NOT do**:
  - Do NOT import from apps/ or packages/db
  - Do NOT add business domain types yet — only API contract types
  - Do NOT make this a dumping ground — keep it focused on shared contracts

  **Recommended Agent Profile**:
  - Category: `quick` — Reason: Small package, few files, straightforward Zod schemas
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: YES (with Tasks 5, 6) | Wave 2 | Blocks: 8 | Blocked By: 1, 3

  **References**:
  - Zod: https://zod.dev/
  - Parse don't validate: `docs/golden-principles.md` principle #1

  **Acceptance Criteria**:
  - [ ] `bun run --cwd packages/shared typecheck` exits 0
  - [ ] `bun test --cwd packages/shared` exits 0
  - [ ] `grep -r "apps/" packages/shared/` returns nothing (no app imports)
  - [ ] `grep -r "packages/db" packages/shared/` returns nothing (no DB imports)

  **QA Scenarios**:
  ```
  Scenario: Schemas validate correctly
    Tool: Bash
    Steps: bun test --cwd packages/shared
    Expected: All schema tests pass (valid data accepted, invalid data rejected)
    Evidence: .sisyphus/evidence/task-7-schemas.txt

  Scenario: No forbidden imports
    Tool: Bash
    Steps: grep -r "apps/\|packages/db" packages/shared/ || echo "PASS: No forbidden imports"
    Expected: "PASS: No forbidden imports"
    Evidence: .sisyphus/evidence/task-7-no-forbidden-imports.txt
  ```

  **Commit**: YES | Message: `feat(shared): add shared types package with Zod API contract schemas` | Files: packages/shared/**


- [x] 8. Full-Stack Integration

  **What to do**:
  Wire frontend ↔ backend ↔ database together and verify the complete round-trip.

  **Step 0: Audit CLI output + resolve all deps** (FIRST — before any modifications):
  - `ls apps/web/ && cat apps/web/package.json` — understand shadcn's generated structure
  - `ls apps/api/ && cat apps/api/package.json` — understand Hono's generated structure
  - `cat apps/web/vite.config.ts` — check existing Vite config before modifying
  - `cat apps/api/src/index.ts` — check existing entry point before restructuring
  - Run `bun install` from monorepo root — resolve ALL workspace:* dependencies (this is the FIRST root-level install, deferred from Wave 2 to avoid lockfile corruption)
  - Update root `tsconfig.json` — add references for `apps/web` and `apps/api` (they now exist after Tasks 5/6)
  - Create `.env` from template if not exists: `test -f .env || cp .env.example .env`

  **Step 1: Wire integrations**: Update `apps/api` to import and use Zod schemas from `@water/shared` for response validation
  - Update `apps/web` to import types from `@water/shared` for type-safe API calls
  - Update `apps/web/vite.config.ts` proxy: `/api` → `http://localhost:3000`
  - Update `apps/web/src/routes/health.tsx` to actually call the backend health endpoint and display result
  - Create `apps/web/src/hooks/use-health.ts`: React Query hook for health check
  - Run the full validate pipeline: `bun run validate`
  - Update root `dev` script to start both apps concurrently (consider `concurrently` package or Bun's built-in parallel)
  - Write integration test: test that verifies full round-trip (may require starting both servers)

  **Must NOT do**:
  - Do NOT import `packages/db` in `apps/web` (use API only)
  - Do NOT skip the Zod validation on API responses — parse at boundary

  **Recommended Agent Profile**:
  - Category: `deep` — Reason: Cross-package integration, needs to verify full round-trip, potential debugging
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 9, 10 | Blocked By: 4, 5, 6, 7

  **References**:
  - Vite server proxy: https://vite.dev/config/server-options.html#server-proxy
  - React Query: https://tanstack.com/query/latest/docs/framework/react/guides/queries
  - Golden principles: `docs/golden-principles.md` — parse at boundaries

  **Acceptance Criteria**:
  - [ ] `docker compose up -d && bun run dev` starts both apps
  - [ ] `curl -s http://localhost:3000/health` returns `{"status":"ok","db":"connected"}`
  - [ ] `curl -s http://localhost:5173/api/health` returns same (proxied)
  - [ ] `bun run validate` exits 0 (all lint, typecheck, test, build pass)
  - [ ] `grep -r "packages/db" apps/web/` returns nothing

  **QA Scenarios**:
  ```
  Scenario: Full-stack round-trip works
    Tool: Bash
    Steps: docker compose up -d && sleep 2 && bun run dev & sleep 5 && curl -s http://localhost:5173/api/health && curl -s http://localhost:3000/health && kill %1
    Expected: Both endpoints return health status JSON with db connected
    Evidence: .sisyphus/evidence/task-8-roundtrip.txt

  Scenario: Validate pipeline passes
    Tool: Bash
    Steps: bun run validate
    Expected: Exit 0 (lint + typecheck + test + build all pass)
    Evidence: .sisyphus/evidence/task-8-validate.txt
  ```

  **Commit**: YES | Message: `feat(integration): wire full-stack round-trip with shared types and API proxy` | Files: apps/web/**, apps/api/**, package.json


- [x] 9. Import Boundary Check Script

  **What to do**:
  Implement the `scripts/check-boundaries.sh` placeholder from Task 3 with actual import boundary enforcement.

  The script should check:
  1. `packages/shared` does NOT import from `apps/*` or `packages/db`
  2. `packages/db` does NOT import from `apps/*`
  3. `apps/web` does NOT import from `packages/db` (frontend never touches DB)
  4. No circular dependencies between packages

  Implementation approach: Use `grep -r` to scan import/require statements in each package and check for forbidden patterns. Output clear error messages with remediation instructions (agent-legible).

  Example output on violation:
  ```
  ❌ BOUNDARY VIOLATION: apps/web/src/routes/health.tsx imports from packages/db
     FIX: Frontend must not import database package. Use API endpoints instead.
     See: ARCHITECTURE.md → Import Boundaries
  ```

  Also consider: create `scripts/check-boundaries.ts` using Bun's file APIs for more robust checking (can parse import statements properly with regex or basic AST). The shell script can call this.

  **Must NOT do**:
  - Do NOT use ESLint import rules (we're using Biome)
  - Do NOT make the script overly complex — start simple, iterate later
  - Do NOT block on edge cases — catch the 80% of obvious violations

  **Recommended Agent Profile**:
  - Category: `quick` — Reason: Single script, clear rules
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: YES (with Task 10) | Wave 3 | Blocks: 11 | Blocked By: 8

  **References**:
  - ARCHITECTURE.md import boundary rules (created in Task 2)
  - Golden principles: one domain one directory

  **Acceptance Criteria**:
  - [ ] `bun run check:boundaries` exits 0 on clean codebase
  - [ ] Manually introducing a `packages/db` import in `apps/web` and running `bun run check:boundaries` exits non-zero with clear error
  - [ ] Error messages include file path, violation description, and remediation hint

  **QA Scenarios**:
  ```
  Scenario: Clean codebase passes boundary check
    Tool: Bash
    Steps: bun run check:boundaries
    Expected: Exit 0, no violations reported
    Evidence: .sisyphus/evidence/task-9-clean-boundaries.txt

  Scenario: Violation is detected and reported clearly
    Tool: Bash
    Steps: echo 'import { db } from "@water/db"' >> apps/web/src/test-violation.ts && bun run check:boundaries; EXIT=$?; rm apps/web/src/test-violation.ts; exit $EXIT
    Expected: Exit non-zero, error message shows file path and remediation hint
    Evidence: .sisyphus/evidence/task-9-violation-detected.txt
  ```

  **Commit**: YES | Message: `chore(lint): implement import boundary check script` | Files: scripts/check-boundaries.sh, scripts/check-boundaries.ts (optional)


- [x] 10. CI Pipeline — GitHub Actions

  **What to do**:
  Create GitHub Actions workflow for continuous integration.

  Create `.github/workflows/ci.yml`:
  ```yaml
  name: CI
  on:
    push:
      branches: [main]
    pull_request:
      branches: [main]

  jobs:
    validate:
      runs-on: ubuntu-latest
      services:
        postgres:
          image: postgres:16-alpine
          env:
            POSTGRES_USER: postgres
            POSTGRES_PASSWORD: postgres
            POSTGRES_DB: water
          ports:
            - 5432:5432
          options: >-
            --health-cmd "pg_isready -U postgres"
            --health-interval 10s
            --health-timeout 5s
            --health-retries 5
      env:
        DATABASE_URL: postgres://postgres:postgres@localhost:5432/water
      steps:
        - uses: actions/checkout@v4
        - uses: oven-sh/setup-bun@v2
          with:
            bun-version: latest
        - run: bun install
        - run: bun run lint
        - run: bun run typecheck
        - run: bun run check:boundaries
        - run: bun run db:migrate
        - run: bun run test
        - run: bun run build
  ```

  Also create `.github/pull_request_template.md` with sections: Summary, Changes, Testing, Checklist (ran validate, updated docs if needed, no boundary violations).

  **Must NOT do**:
  - Do NOT add deployment steps yet
  - Do NOT add complex caching (keep simple first)
  - Do NOT add manual approval gates

  **Recommended Agent Profile**:
  - Category: `unspecified-high` — Reason: CI config needs careful YAML, Postgres service container setup
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: YES (with Task 9) | Wave 3 | Blocks: 11 | Blocked By: 8

  **References**:
  - GitHub Actions Postgres: https://docs.github.com/en/actions/using-containerized-services/creating-postgresql-service-containers
  - oven-sh/setup-bun: https://github.com/oven-sh/setup-bun

  **Acceptance Criteria**:
  - [ ] `test -f .github/workflows/ci.yml` exits 0
  - [ ] YAML is valid: `python3 -c "import yaml; yaml.safe_load(open('.github/workflows/ci.yml'))" 2>/dev/null || bun -e "const fs=require('fs'); const c=fs.readFileSync('.github/workflows/ci.yml','utf8'); if(!c.startsWith('name:')) throw new Error('Invalid')"` exits 0
  - [ ] CI workflow includes all validate steps: lint, typecheck, check:boundaries, test, build
  - [ ] Postgres service container is configured with health check
  - [ ] `test -f .github/pull_request_template.md` exits 0

  **QA Scenarios**:
  ```
  Scenario: CI workflow file is valid
    Tool: Bash
    Steps: cat .github/workflows/ci.yml | head -5
    Expected: Valid YAML starting with "name: CI"
    Evidence: .sisyphus/evidence/task-10-ci-valid.txt

  Scenario: All validation steps present
    Tool: Bash
    Steps: grep -E '(lint|typecheck|check:boundaries|test|build)' .github/workflows/ci.yml | wc -l
    Expected: >= 5 lines matching validation commands
    Evidence: .sisyphus/evidence/task-10-ci-steps.txt
  ```

  **Commit**: YES | Message: `ci(pipeline): add GitHub Actions workflow with Postgres service and full validation` | Files: .github/workflows/ci.yml, .github/pull_request_template.md


- [x] 11. Quality Scorecard + PLANS.md Finalization

  **What to do**:
  Finalize the quality scorecard with real data from the bootstrapped project and solidify the execution plan template.

  - Update `docs/quality/scorecard.md` with actual assessments of each package:
    - `apps/web`: ⚠️ (scaffold only, no product features, minimal tests)
    - `apps/api`: ⚠️ (scaffold only, health endpoint only, basic tests)
    - `packages/db`: ✅ (connection works, migration runs, config validated)
    - `packages/shared`: ✅ (schemas work, tests pass, no forbidden imports)
  - Update `docs/plans/_template.md` with lessons learned from this bootstrap
  - Update `AGENTS.md` if any commands or patterns changed during implementation
  - Update `ARCHITECTURE.md` if the actual structure diverged from planned
  - Verify all docs reference real, existing paths (no stale references)
  - Create `docs/quality/tech-debt.md`: Known technical debt tracker. Initial items:
    - Import boundary script is grep-based (should be AST-based)
    - No integration tests (only unit tests)
    - No Dockerfile yet (deployment prep)
    - No auth system
    - No structured logging aggregation (just JSON stdout)
  - Run final `bun run validate` to confirm everything passes

  **Must NOT do**:
  - Do NOT grade things higher than they deserve
  - Do NOT leave aspirational content in scorecard — only grade what exists
  - Do NOT add new features — only document and grade

  **Recommended Agent Profile**:
  - Category: `writing` — Reason: Documentation updates, quality assessment, requires careful prose
  - Skills: [] — No specialized skills needed

  **Parallelization**: Can Parallel: NO | Wave 3 (final) | Blocks: none | Blocked By: 2, 10

  **References**:
  - Quality scorecard: initial template from Task 2
  - OpenAI article: "Quality document grades each product domain and architectural layer, tracking gaps over time"

  **Acceptance Criteria**:
  - [ ] `cat docs/quality/scorecard.md | grep -c '✅\|⚠️\|❌'` shows >= 4 assessments
  - [ ] `cat docs/quality/tech-debt.md | wc -l` shows > 10 lines (real tech debt items)
  - [ ] `bun run validate` exits 0
  - [ ] No stale file references in AGENTS.md or ARCHITECTURE.md

  **QA Scenarios**:
  ```
  Scenario: Scorecard reflects actual state
    Tool: Bash
    Steps: cat docs/quality/scorecard.md
    Expected: Each package graded with ✅, ⚠️, or ❌ (not all ➖)
    Evidence: .sisyphus/evidence/task-11-scorecard.txt

  Scenario: Full validate passes after finalization
    Tool: Bash
    Steps: bun run validate
    Expected: Exit 0
    Evidence: .sisyphus/evidence/task-11-final-validate.txt
  ```

  **Commit**: YES | Message: `docs(quality): finalize scorecard, tech debt tracker, and execution plan template` | Files: docs/quality/scorecard.md, docs/quality/tech-debt.md, docs/plans/_template.md, AGENTS.md, ARCHITECTURE.md

<!-- TASKS END -->

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback → fix → re-run → present again → wait for okay.

- [ ] F1. Plan Compliance Audit — oracle
  Verify every task's deliverable matches the plan specification. Check that all AGENTS.md constraints are followed, all golden principles are reflected in code, and all architectural boundaries are respected.

- [ ] F2. Code Quality Review — unspecified-high
  Review all generated code for: structured logging compliance, Zod validation at boundaries, no hardcoded values, proper error handling, TypeScript strict mode compliance, consistent naming conventions.

- [ ] F3. Real Manual QA — unspecified-high
  Execute the full QA scenario: `git clone` → `bun install` → `docker compose up -d` → `bun run dev` → verify both apps running → `curl /health` → `bun run validate` → `bun run check:boundaries`. Capture all output as evidence.

- [ ] F4. Scope Fidelity Check — deep
  Verify: no product-domain code was added (harness only), no placeholder/empty packages, all docs reference real paths, AGENTS.md < 120 lines, no `bun:sql` usage, no `console.log` in production code, no `verbatimModuleSyntax: true`.

## Commit Strategy
- One commit per task (11 commits total)
- Commit message format: `type(scope): description`
- Every commit must pass the validation suite that exists at that point (progressive)
- Final state after all tasks: `bun run validate` passes with full pipeline
- Tag after completion: `v0.1.0-harness`

## Success Criteria
1. A new engineer (or agent) can clone the repo and be productive within 5 minutes
2. `bun run validate` catches real architectural violations
3. AGENTS.md serves as a complete map to understand the project
4. The knowledge base has zero stale references
5. Full-stack round-trip (browser → API → DB → API → browser) works
6. Every command in the stable surface (dev, test, lint, typecheck, format, validate, check:boundaries) exits 0
7. The repo is ready for product feature development via execution plans
