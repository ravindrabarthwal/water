# Architecture

## Bird's eye view

Water is a harness-first monorepo. The first deliverable is not product code, it is a repo that agents can read, operate, and extend without hidden context. The workspace now includes a scaffolded React frontend, a scaffolded Hono API, an active database package, and a shared contract package. The repo is still pre-product, but the harness and workspace structure are real and runnable.

## Codemap

| Path | Role | Notes |
|---|---|---|
| `package.json` | Workspace root | Declares Bun workspaces and root dev tooling |
| `tsconfig.json` | Shared TypeScript baseline | `verbatimModuleSyntax` is explicitly `false` |
| `biome.json` | Formatting and lint baseline | Repo-wide formatter and linter config |
| `.env.example` | Shared local env template | Declares `DATABASE_URL`, `PORT`, `VITE_API_URL` |
| `apps/` | App workspace container | Holds the frontend and API workspaces |
| `apps/web` | React SPA | React Router app with shadcn/ui scaffold, health route, and typed API client |
| `apps/api` | Hono API | Bun-native Hono runtime with config, middleware, and health route |
| `packages/db` | Database access package | Drizzle schema, typed config, migrations, and connection utilities |
| `packages/shared` | Shared contracts package | Shared Zod schemas and inferred types for API contracts |
| `docs/` | In-repo knowledge base | Operational guidance for agents and humans |
| `.sisyphus/plans/` | Execution plans | Read-only plan inputs during task work |
| `.sisyphus/notepads/` | Local task learnings | Append-only notes captured during execution |

## Layered architecture contract

Every product domain should follow this layer contract.

```text
types/       -> Pure type definitions + Zod schemas. No imports from other layers.
config/      -> Environment config. Imports: types only.
repo/        -> Data access (Drizzle queries). Imports: types, config.
service/     -> Business logic. Imports: types, config, repo.
runtime/     -> Server setup, middleware, routes. Imports: types, config, service.
ui/          -> React components. Imports: types, config (frontend config only).
```

Rules that follow from the contract:

- Dependencies only point downward through the layer order above.
- `types/` stays pure and portable.
- `config/` is the only place that reads environment variables.
- `repo/` owns SQL and persistence details.
- `service/` contains business rules and orchestration.
- `runtime/` wires transport concerns such as routes and middleware.
- `ui/` never reaches into server or database code.

## Package import boundaries

These boundaries are mandatory even before mechanical enforcement lands.

| Package | Allowed imports | Forbidden imports |
|---|---|---|
| `packages/shared` | External libraries only | Anything from `apps/` or `packages/db` |
| `packages/db` | `packages/shared` types, external libraries | Anything from `apps/` |
| `apps/api` | `packages/db`, `packages/shared`, app-local code | Direct imports from `apps/web` |
| `apps/web` | `packages/shared`, app-local code | `packages/db`, direct imports from `apps/api` |

## Cross-cutting concerns

- **Logging** goes through explicit logger utilities that emit structured records.
- **Error handling** goes through explicit schemas and shared error shapes.
- **Config** goes through typed modules with validation at load time.
- **Validation** happens at system boundaries, not deep inside business logic.

## Naming conventions

- Files and directories: `kebab-case`
- Types and interfaces: `PascalCase`
- Functions and variables: `camelCase`
- Constants and env names: `SCREAMING_SNAKE_CASE`

## Current implementation status

The workspaces now contain real code, but they are still harness-first rather than product-complete. `packages/db` and `packages/shared` are the strongest packages today. `apps/web` and `apps/api` are intentionally thinner, with enough runtime structure to validate the stack but not enough domain depth to count as full product architecture. Use the layer contract above as the target shape for future feature work, and use `docs/quality/scorecard.md` for the current maturity snapshot.
