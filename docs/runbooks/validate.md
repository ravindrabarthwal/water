# Validation Runbook

## Goal

Describe the validation path agents should use, and how to react when a check fails.

## Planned command surface

Task 3 will wire the root command surface to include these commands:

- `bun run lint`
- `bun run typecheck`
- `bun run test`
- `bun run build`
- `bun run validate`
- `bun run check:boundaries`

The intended `bun run validate` flow is:

1. lint
2. typecheck
3. test
4. build

## Current repo reality

The root `package.json` does not define any scripts yet. That means `bun run validate` cannot succeed today. Use direct checks that match the current repo state instead.

## What to run today

- Run `bunx @biomejs/biome check .` for formatting and lint validation.
- Run `tsc --noEmit -p tsconfig.json` if you need to validate the root TypeScript config.
- Run targeted checks on changed docs, paths, and references for documentation tasks.

## Failure handling

- **Lint or format failure**: fix the reported file, then rerun the same command.
- **TypeScript config failure**: fix `tsconfig.json` or workspace references before changing product code.
- **Boundary failure**: once Task 9 lands, move imports to the correct layer or package instead of suppressing the check.
- **Build or test failure**: fix the root cause first, then rerun the narrow check and the full validation flow.

## Documentation tasks

For docs-only work, validation should include:

- file existence checks
- link and path checks against the actual repo tree
- line-count checks where the plan specifies them, especially `AGENTS.md`
