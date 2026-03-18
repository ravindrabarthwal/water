# Quality Scorecard

Use this scorecard to grade the current repo honestly. These marks reflect the repository as it exists today, not the original bootstrap target.

## Legend

- ✅ solid
- ⚠️ needs work
- ❌ missing
- ➖ not applicable

## Workspace summary

| Workspace | Overall | Why |
|---|---|---|
| `apps/web` | ⚠️ | Real SPA scaffold with health flow, tests, and builds, but still harness-first and thin on domain structure |
| `apps/api` | ⚠️ | Real Hono runtime with config, middleware, and DB-backed health route, but no deeper service or repo layering yet |
| `packages/db` | ✅ | Typed config, connection, schema, migration, and tests are in place and aligned with current scope |
| `packages/shared` | ✅ | Focused shared contract package with Zod schemas and tests, small but complete for current needs |

## Layer matrix

| Domain | types | config | repo | service | runtime | ui |
|---|---|---|---|---|---|---|
| web | ⚠️ | ⚠️ | ➖ | ❌ | ⚠️ | ⚠️ |
| api | ⚠️ | ⚠️ | ❌ | ❌ | ⚠️ | ➖ |
| db | ✅ | ✅ | ✅ | ➖ | ➖ | ➖ |
| shared | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |

## Notes behind the grades

- `apps/web` is intentionally scaffold-first. It has routing, UI, React Query wiring, and a shared-contract health client, but it still lacks a stronger local config module and any real service layer.
- `apps/api` has a working runtime path with middleware and a DB-backed health endpoint. It does not yet have product-facing repo or service directories, so those cells stay `❌` instead of being rounded up.
- `packages/db` is the strongest package today. It owns config, connection setup, schema exports, migrations, and a real connectivity test.
- `packages/shared` is narrow by design. It only handles shared API contracts today, and that is enough to grade it `✅` for its current responsibility.

## How to update this file

- Move a cell from `⚠️` to `✅` only when tests, validation, and docs all match the stronger grade.
- Use `❌` when a layer should exist for the current responsibility but does not.
- Keep `➖` only for layers that are genuinely out of scope for that workspace.
- Add or refresh the notes when a grade changes for a specific reason.
