# Golden Principles

These are the operating rules for this repository. If a change conflicts with them, stop and resolve the conflict before adding more code.

1. **Parse, don't validate.** Use Zod schemas at every boundary, including API input, DB output, and env vars.
2. **The repository is the source of truth.** If it is not committed, documented, or generated from committed sources, it does not exist.
3. **Boring tech wins.** Prefer tools with strong docs, wide adoption, and clear failure modes over clever alternatives.
4. **Structured logging only.** No free-form `console.log`. Emit logs with stable fields and useful context.
5. **Config through modules, not env vars.** Read environment values in one place, validate them, and export typed config.
6. **One domain, one directory.** Keep feature boundaries clear and avoid cross-domain imports.
7. **Tests are documentation.** Tests should describe the contract of a module, not just chase coverage numbers.
8. **Small, focused commits.** Keep each change tied to one logical outcome.
9. **Execution plans for complex work.** If a change spans more than two files or roughly an hour of work, create a plan first.
10. **Agent-legible errors.** Lint, test, and build failures should point toward a fix instead of forcing guesswork.

## How to use these principles

- Check new dependencies against principle 3 before installing them.
- Check new runtime code against principles 1, 4, and 5 before merging it.
- Check larger changes against principle 9 before implementation starts.
- If a tradeoff breaks one principle, log the reason in `docs/decisions/log.md`.
