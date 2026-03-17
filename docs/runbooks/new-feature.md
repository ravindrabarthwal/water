# New Feature Runbook

## Goal

Add a feature without breaking the harness rules or leaving hidden decisions behind.

## Steps

1. Read `docs/product/brief.md` and confirm the feature fits the current scope.
2. Read `ARCHITECTURE.md` and place each change in the correct layer and package.
3. Create a plan from `docs/plans/_template.md` if the work spans more than two files or is likely to take more than an hour.
4. Define or update shared contracts in `packages/shared` before wiring consumers.
5. Implement the smallest end-to-end slice that proves the feature works.
6. Add or update tests so the feature contract is explicit.
7. Run the relevant validation commands from `docs/runbooks/validate.md`.
8. Update docs if the feature changes commands, architecture, or operational workflow.

## Placement rules

- Put pure schemas and shared types in `packages/shared`.
- Put DB access in `packages/db`.
- Put API runtime code in `apps/api`.
- Put UI code in `apps/web`.
- Do not bypass package or layer boundaries for convenience.

## PR checklist

- Scope is one logical change.
- Tests describe the new behavior.
- Docs match the new reality.
- Decision log updated if a new default or dependency was introduced.
