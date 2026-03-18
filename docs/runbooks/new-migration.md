# New Migration Runbook

## Goal

Add a database schema change through the live `packages/db` workflow without drifting from the documented architecture.

## Current repo state

`packages/db` is an active workspace with Drizzle config, schema files, migration files, and root commands for generating and applying migrations.

## Migration flow

Use this sequence:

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

## Available commands

- `bun run db:generate` generates a new migration from the `packages/db` schema.
- `bun run db:migrate` applies pending migrations against the configured database.
- `bun run db:studio` opens Drizzle Studio for the local database.
