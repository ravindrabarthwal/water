
## Pino Swap Implementation (2026-03-18)

- Pino's native method signature is `logger.info(obj, message)` — reversed from the existing codebase's `(message, context?)` pattern. A thin adapter wrapper preserves the old call shape so zero middleware files needed updating.
- `pino-pretty` must be installed as a separate package (not bundled with pino). It is loaded via `transport: { target: "pino-pretty" }` at logger construction time.
- Pino v9 uses `transport` option at construction to wire the pretty printer. The transport spawns a worker thread; this works fine with Bun.
- In production (non-development), omitting `transport` entirely gives Pino's default structured JSON output to stdout — no extra config needed.
- `NODE_ENV` must flow through the config module to avoid raw `process.env` reads in feature code per repo conventions. Added `NODE_ENV: z.string().default("production")` to `apiConfigSchema`.
- Test output shows Pino JSON with `"msg"` field (Pino's standard) instead of `"message"` — this is expected and correct for structured log consumers.
- Two pre-existing test failures exist (`health.test.ts` Zod enum mismatch, `db/connection.test.ts` DB not running); neither is related to the logger swap.

## Bun Build Static Inlining (2026-03-18)

Bun's bundler (like esbuild) statically replaces `process.env.SOME_VAR` (dot notation) with the literal value at build time. This is intentional and documented behavior — it enables dead-code elimination for environment-conditional branches.

**Dot notation is inlined**: `process.env.NODE_ENV` → `"development"` (literal, baked at build)
**Bracket notation is NOT inlined**: `process.env["NODE_ENV"]` → remains a runtime read
**`Bun.env.*` is NOT inlined**: `Bun.env.NODE_ENV` → remains a runtime read

Rule: when a config value must reflect the runtime environment (not the build environment), use bracket notation or `Bun.env`. For values that SHOULD be baked at build time (e.g. feature flags set at deploy time), dot notation is fine.

`NODE_ENV` in particular is almost always a runtime concern — build env and runtime env differ (CI builds, Docker multi-stage builds, etc.). Always use `process.env["NODE_ENV"]` for it.

Other env vars like `PORT`, `DATABASE_URL`, `CORS_ORIGIN`, `LOG_LEVEL` are typically injected at runtime too; it's worth auditing whether those should also use bracket notation to be safe. For now only `NODE_ENV` was the proximate cause.
