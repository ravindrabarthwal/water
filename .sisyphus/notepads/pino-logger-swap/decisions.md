
## Architecture Decisions (2026-03-18)

**Decision: Thin adapter wrapper over native Pino API**
Pino's method order is `(obj, message)` but the codebase uses `(message, context?)`. Rather than updating all call sites, a thin wrapper re-orders arguments. This keeps the change blast radius to one file and avoids unrelated diffs.

**Decision: NODE_ENV routed through apiConfig**
Per repo golden principles, no `process.env` reads outside config modules. Added `NODE_ENV` to `apiConfigSchema` with `default("production")` so safe behavior is the default when the variable is absent.

**Decision: pino-pretty as a production dependency (not devDependency)**
`pino-pretty` is referenced at runtime via the transport string. Bun bundles the dep at build time, so it must be in `dependencies`, not `devDependencies`, even though it only activates in development.

**Decision: No LogLevel type export retained**
The old `LogLevel` type export was removed — it was only used internally. If external consumers need it they can use `pino.Level` from pino's own types instead.

**Decision: OpenLogs stays out of the logger swap**
The docs entry should describe OpenLogs as a possible future agent-facing log access and debugging layer on top of application logging. It is not part of the implemented swap and should not be described as replacing Pino.
