# Pino Logger Swap

## TL;DR
> **Summary**: Replace the custom API logger with Pino, keep config-module based log level control, update dependent middleware, and record the decision.
> **Deliverables**: Pino-backed API logger, green validation, and decision-log documentation.
> **Effort**: Small
> **Parallel**: NO

## TODOs

<!-- TASKS START -->

- [x] 1. Replace custom API logger with Pino

  **What to do**:
  - Add the appropriate Pino dependency for the API workspace
  - Replace `apps/api/src/lib/logger.ts` with a Pino-backed logger
  - Keep structured logging and config-module based level selection
  - Use developer-friendly output in development and JSON output otherwise
  - Update dependent API middleware if needed without changing behavior beyond logging implementation

  **Must NOT do**:
  - Do NOT add direct env reads outside `apps/api/src/config.ts`
  - Do NOT modify frontend code
  - Do NOT change API route behavior beyond logging internals
  - Do NOT integrate OpenLogs in this pass

  **Acceptance Criteria**:
  - [ ] `apps/api/src/lib/logger.ts` uses Pino
  - [ ] API middleware continues to compile against the logger interface
  - [ ] `bun run typecheck` exits 0
  - [ ] `bun run test` exits 0
  - [ ] `bun run build` exits 0

- [x] 2. Document the logger decision

  **What to do**:
  - Add a dated entry to `docs/decisions/log.md`
  - Explain why Pino replaces the custom logger
  - Note that OpenLogs is an optional future layer, not a logger replacement

  **Must NOT do**:
  - Do NOT change unrelated decision-log entries

  **Acceptance Criteria**:
  - [ ] `docs/decisions/log.md` contains a new dated logger entry
  - [ ] The entry references Pino and OpenLogs accurately

## Final Verification Wave

- [x] F1. Code quality and scope review
- [x] F2. Validation and manual API logging QA
