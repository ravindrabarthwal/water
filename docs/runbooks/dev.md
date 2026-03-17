# Local Development Runbook

## Goal

Get a clean checkout into a usable local development state with the least guesswork.

## Current repo state

Today the repository contains only the root workspace skeleton plus reserved `packages/db` and `packages/shared` directories. `apps/web`, `apps/api`, `docker-compose.yml`, and root scripts like `bun run dev` are planned but not implemented yet.

## Baseline setup

1. Clone the repository.
2. Run `bun install` at the repo root.
3. Copy `.env.example` to `.env` when a later task requires live services.

## Planned bootstrap flow

Use this flow once the matching files exist:

1. `bun install`
2. `docker compose up -d`
3. `bun run dev`

## Until the scaffold is complete

- Treat `docker compose up -d` as planned guidance. There is no `docker-compose.yml` yet.
- Treat `bun run dev` as planned guidance. The root `package.json` does not define that script yet.
- Use `README.md`, `AGENTS.md`, and `ARCHITECTURE.md` as the current source of truth.

## Before changing code

- Read `ARCHITECTURE.md` for layer and import boundaries.
- Read `docs/golden-principles.md` for non-negotiable rules.
- If the task spans multiple files or non-trivial design work, create a plan from `docs/plans/_template.md`.
