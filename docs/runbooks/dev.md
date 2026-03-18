# Local Development Runbook

## Goal

Get a clean checkout into a usable local development state with the least guesswork.

## Current repo state

Today the repository includes active `apps/web`, `apps/api`, `packages/db`, and `packages/shared` workspaces, plus `docker-compose.yml` and root scripts such as `bun run dev`.

## Baseline setup

1. Clone the repository.
2. Run `bun install` at the repo root.
3. Copy `.env.example` to `.env` when a later task requires live services.

## Bootstrap flow

Use this flow for a local checkout:

1. `bun install`
2. `docker compose up -d`
3. `bun run dev`

## Notes

- `docker compose up -d` starts the local Postgres service defined in `docker-compose.yml`.
- `bun run dev` starts the workspace dev servers from the root `package.json`.
- Use `README.md`, `AGENTS.md`, and `ARCHITECTURE.md` alongside this runbook when you need broader repo guidance.

## Before changing code

- Read `ARCHITECTURE.md` for layer and import boundaries.
- Read `docs/golden-principles.md` for non-negotiable rules.
- If the task spans multiple files or non-trivial design work, create a plan from `docs/plans/_template.md`.
