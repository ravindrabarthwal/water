# Decision Log

This file records bootstrap decisions that already shape the repository. Add a dated entry when a future change replaces one of these defaults.

## Initial bootstrap decisions

### Bun over npm or pnpm

Chosen for a single runtime, package manager, and test runner. It keeps the command surface smaller and faster for agents.

### Hono over Express or Elysia

Chosen for a small, portable HTTP layer with clear docs and simple composition. It keeps the backend scaffold easy to read and adapt.

### Drizzle over Prisma

Chosen for TypeScript-native schemas and SQL-shaped data access. It is easier for agents to reason about than heavier abstraction layers.

### pg over Bun SQL

Chosen because Bun SQL has a concurrency bug called out during planning, including an unmerged PR #4109. Use `pg` with Drizzle instead of Bun SQL.

### Biome over ESLint plus Prettier

Chosen for one fast tool, one config file, and simpler repo-wide automation.

### React SPA over TanStack Start

Chosen to keep frontend and backend as separate deployable surfaces. That makes the harness easier to reason about and swap later.

### Bun workspaces over Turborepo

Chosen because the repo only needs workspace orchestration, not another task runner layer. Bun workspaces are enough for this project, and the shadcn `--monorepo` path would force Turborepo plus an extra shared UI package that this plan rejects.

### shadcn CLI for frontend scaffolding

Chosen because the official CLI can generate the React Router, Vite, Tailwind CSS v4, and shadcn/ui baseline in one step. That avoids hand-written boilerplate.

### Hono CLI for backend scaffolding

Chosen because `bun create hono@latest` produces the minimal backend baseline quickly, then the repo can layer config, middleware, logging, and route structure on top.

### CLI-first scaffolding principle

Chosen because official generators create less drift than custom boilerplate. Generate first, then adapt the result to the harness conventions.

### No shared UI package yet

Chosen on YAGNI grounds. shadcn components should live in `apps/web/app/components/ui/` until a second consumer creates a real need to extract them.

### Tailwind CSS v4 via shadcn

Chosen because the shadcn CLI configures Tailwind CSS v4 with CSS-first setup, `@theme`, and `@plugin` directives. No `tailwind.config.js` should be introduced unless the toolchain truly requires it.

### `verbatimModuleSyntax` stays false

Chosen because this repo mixes server and client concerns across planned workspaces, and `verbatimModuleSyntax: true` creates avoidable friction at those boundaries. Keep it explicitly `false` in shared TypeScript config unless the architecture changes enough to justify revisiting it.

### 2026-03-18, Pino over the custom logger

Chosen to align with the repo's boring tech and structured logging principles. The API layer now uses Pino behind a thin adapter, keeping existing call sites stable while giving pretty output in development and structured JSON in non-development. OpenLogs is only a possible later layer for agent-facing log access and debugging, not a replacement for the application logger.
