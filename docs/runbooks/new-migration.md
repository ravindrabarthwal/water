# New Migration Runbook

## Goal

Add a database schema change through the future `packages/db` workflow without drifting from the documented architecture.

## Current repo state

`packages/db` exists only as a reserved directory today. Drizzle config, schema files, migration scripts, and `docker-compose.yml` arrive in later tasks.

## Planned migration flow

Once `packages/db` is scaffolded, use this sequence:

1. Update schema files in `packages/db/src/schema/`.
2. Generate a migration with the package script or Drizzle CLI.
3. Apply the migration against local Postgres.
4. Run DB tests and the repo validation flow.
5. Document any new operational requirement in the relevant runbook.

## Rules

- Keep migrations in `packages/db` only.
- Read connection values through the config module, never inline connection strings.
- Use `pg` with Drizzle, not Bun SQL.
- Keep business logic out of migration files.

## When the tooling lands

Task 3 and Task 4 are expected to provide commands such as `bun run db:generate` and `bun run db:migrate`. Until then, treat this document as the contract for how migrations should work, not as proof that the commands already exist.
