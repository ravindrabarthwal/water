# Water

Harness-first Bun monorepo for agent-led SaaS development.

## Quick start

```bash
bun install
docker compose up -d
bun run dev
bun run validate
```

## Start here

| Need | Read |
|---|---|
| System shape, layers, import rules | [`ARCHITECTURE.md`](ARCHITECTURE.md) |
| Working principles and engineering defaults | [`docs/golden-principles.md`](docs/golden-principles.md) |
| Product framing and scope guardrails | [`docs/product/brief.md`](docs/product/brief.md) |
| Why key stack decisions were made | [`docs/decisions/log.md`](docs/decisions/log.md) |
| Daily workflow and setup steps | [`docs/runbooks/dev.md`](docs/runbooks/dev.md) |
| Validation flow and failure handling | [`docs/runbooks/validate.md`](docs/runbooks/validate.md) |
| How to plan and ship a feature | [`docs/runbooks/new-feature.md`](docs/runbooks/new-feature.md) |
| How to add a database migration | [`docs/runbooks/new-migration.md`](docs/runbooks/new-migration.md) |
| Plan template and plan directories | [`docs/plans/`](docs/plans/) |
| Quality tracking template | [`docs/quality/scorecard.md`](docs/quality/scorecard.md) |

## Workspace layout

| Path | Purpose | Current state |
|---|---|---|
| `apps/web` | React SPA | Planned, not scaffolded yet |
| `apps/api` | Hono API | Planned, not scaffolded yet |
| `packages/db` | Drizzle and Postgres access | Directory reserved |
| `packages/shared` | Shared Zod contracts and types | Directory reserved |

## Always true

- **Use config modules**, never raw `process.env` or `import.meta.env` reads in feature code.
- **Parse at boundaries** with Zod for env, API input, and external data.
- **Use structured logging only**, never ad hoc `console.log` in app code.
- **Keep one domain per directory** and respect the package import boundaries in `ARCHITECTURE.md`.
- **Update docs when root behavior changes**, especially commands, architecture, or decisions.

## Common agent tasks

- **Create a feature**: start with [`docs/runbooks/new-feature.md`](docs/runbooks/new-feature.md), create a plan if the change spans more than two files, then implement and validate.
- **Add an API endpoint**: follow `ARCHITECTURE.md` for layer placement, define shared contracts in `packages/shared`, and keep runtime code in `apps/api` only.
- **Add a database migration**: follow [`docs/runbooks/new-migration.md`](docs/runbooks/new-migration.md), use `packages/db`, and document any new operational steps.

## Do not

- **Do not** change root config files without updating the matching docs.
- **Do not** add dependencies before checking [`docs/golden-principles.md`](docs/golden-principles.md) and [`docs/decisions/log.md`](docs/decisions/log.md).
- **Do not** assume planned workspaces already exist, check the tree first.

## Current reality

- Root scripts like `dev` and `validate` are planned by Task 3 and are not wired in `package.json` yet.
- The repo currently contains root config, empty `apps/`, and reserved `packages/db` plus `packages/shared` directories.
- Use the runbooks as operating guidance, but verify against the current tree before changing code.
