# Tech Debt Tracker

Track real debt that exists in the repo today. Keep this file concrete. If an item has no evidence in the tree, it does not belong here.

| Item | Evidence | Impact | Next step |
|---|---|---|---|
| Import boundary enforcement is grep-based | `scripts/check-boundaries.sh` uses shell `find` and `grep` pattern checks | Fast and simple, but brittle against multiline imports, alias drift, comments, and syntax the script does not parse | Replace the shell script with AST-aware enforcement, likely via `ast-grep`, `ts-morph`, or a TypeScript-aware checker |
| No broad integration test harness | Repo tests live in `apps/api/src/__tests__`, `apps/web/src/__tests__`, `packages/db/src/__tests__`, and `packages/shared/src/__tests__`. There are no repo-level integration or end-to-end tests | `bun run validate` proves unit and build health, but not a full browser-to-API-to-DB flow | Add at least one integration path that boots the stack and verifies the `/health` round trip end to end |
| No auth system yet | The current workspace tree contains `apps/web`, `apps/api`, `packages/db`, and `packages/shared`, but there is no auth package, auth route set, session middleware, or login flow in the repo today | Product work that assumes user identity, protected routes, or account-scoped data still has no foundation | Add one repo-wide auth approach, define the shared contracts, and wire the first protected path through web, API, and data layers |
| Structured logs stop at process stdout | `apps/api/src/lib/logger.ts` writes JSON directly to `process.stdout`, and the repo has no log shipper, sink configuration, or observability pipeline checked in | The API emits structured events locally, but there is no durable aggregation, search, or alerting path once the service runs outside a dev terminal | Add a documented log collection target and deployment wiring so structured logs are forwarded beyond local stdout |
| Container and deployment coverage is partial | The repo has `docker-compose.yml` for local Postgres and `apps/web/Dockerfile`, but there is no matching API container path or repo-level production deployment runbook | Local setup is documented, but production packaging and deploy steps are not covered consistently across the stack | Decide the supported deployment shape, then add the missing API container or alternate packaging path and document the full deploy flow |

## Review rule

When an item is fixed, remove it from this file in the same change that lands the fix. If the debt turns into a tracked feature or bug, link that artifact before removing the row.
