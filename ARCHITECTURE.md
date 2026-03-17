# Architecture

## Bird's eye view

Water is a harness-first monorepo. The first deliverable is not product code, it is a repo that agents can read, operate, and extend without hidden context. Today the repository contains the root Bun workspace skeleton, shared tooling config, and reserved workspace directories. Later tasks will scaffold the web app, API, database package, and shared contract package inside that structure.

## Codemap

| Path | Role | Notes |
|---|---|---|
| `package.json` | Workspace root | Declares Bun workspaces and root dev tooling |
| `tsconfig.json` | Shared TypeScript baseline | `verbatimModuleSyntax` is explicitly `false` |
| `biome.json` | Formatting and lint baseline | Repo-wide formatter and linter config |
| `.env.example` | Shared local env template | Declares `DATABASE_URL`, `PORT`, `VITE_API_URL` |
| `apps/` | App workspace container | Empty today, later holds `web` and `api` |
| `apps/web` | React SPA | Planned workspace, not scaffolded yet |
| `apps/api` | Hono API | Planned workspace, not scaffolded yet |
| `packages/db` | Database access package | Reserved for Drizzle, config, and migrations |
| `packages/shared` | Shared contracts package | Reserved for shared Zod schemas and types |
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

The repo does not yet contain concrete `types/`, `config/`, `repo/`, `service/`, `runtime/`, or `ui/` directories inside workspaces. This document defines the contract those future tasks must follow. Treat it as the architectural boundary for upcoming scaffolding, not as proof that all layers already exist.
