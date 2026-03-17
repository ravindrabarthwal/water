# Water

Harness-first Bun monorepo for agent-led SaaS development.

## Quick start

```bash
bun install
docker compose up -d
bun run dev
bun run validate
```

## Command Reference (Task 3)

| Command | Purpose |
|---------|---------|
| `bun run dev` | Start all dev servers (web @ 5173, api @ 3000) |
| `bun run dev:web` | Start frontend only |
| `bun run dev:api` | Start backend only |
| `bun run build` | Build all apps for production |
| `bun run lint` | Check formatting and lint with Biome |
| `bun run format` | Auto-fix formatting and lint issues |
| `bun run typecheck` | TypeScript type check all workspaces |
| `bun run test` | Run all tests |
| `bun run validate` | Full pipeline: lint → typecheck → test → build |
| `bun run check:boundaries` | Verify import boundaries (placeholder, Task 9) |
| `bun run db:generate` | Generate database migration with Drizzle |
| `bun run db:migrate` | Apply pending database migrations |
| `bun run db:studio` | Launch Drizzle Studio browser UI |

See [`docs/runbooks/validate.md`](docs/runbooks/validate.md) for detailed failure handling and what to do when each command fails.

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

- Root command contracts are now wired by Task 3 (scripts in package.json).
- The repo currently contains root config, empty `apps/`, and reserved `packages/db` plus `packages/shared` directories.
- Tasks 4-8 scaffold the actual packages and apps that the command surface expects.
- Use the runbooks as operating guidance, but verify against the current tree before changing code.

