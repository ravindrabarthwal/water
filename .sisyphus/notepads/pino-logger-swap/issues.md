
## Production Pretty-Print Bug (2026-03-18)

**Symptom**: `NODE_ENV=production bun run --cwd apps/api start` still emitted pino-pretty formatted lines.

**Root cause**: Bun's bundler statically replaces `process.env.NODE_ENV` (dot notation) with the literal value of `NODE_ENV` at build time. When `bun run build` was run in a shell where `NODE_ENV=development` was set (e.g. a dev terminal), Bun baked `NODE_ENV: "development"` into `dist/index.js`. This made `apiConfig.NODE_ENV === "development"` permanently `true` in the bundle, activating pino-pretty regardless of what `NODE_ENV` was at runtime.

**Fix**: Changed `process.env.NODE_ENV` to `process.env["NODE_ENV"]` (bracket notation) in `apps/api/src/config.ts`. Bun only inlines the static dot-notation form; bracket access is left as a runtime read and survives bundling correctly.

**Verified**: Built with `NODE_ENV=development` then ran with `NODE_ENV=production` — bundle now emits structured JSON. Ran with `NODE_ENV=development` — bundle emits pretty output (pino-pretty worker is async; needs ~1s after request to flush).

**Affected file**: `apps/api/src/config.ts` only. One character change: `.NODE_ENV` → `["NODE_ENV"]`.
