# Quality Scorecard

Use this scorecard to track maturity by domain and layer.

## Legend

- ✅ solid
- ⚠️ needs work
- ❌ missing
- ➖ not applicable

## Initial state

This repository is still in bootstrap mode. The app and package workspaces are not scaffolded yet, so most cells are not applicable today. As scaffolded code appears in later tasks, replace `➖` with `⚠️` first, then upgrade cells only when the layer is truly operational and validated.

| Domain | types | config | repo | service | runtime | ui |
|---|---|---|---|---|---|---|
| web | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| api | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| db | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| shared | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |

## How to update this file

- Move a cell from `➖` to `⚠️` when the layer exists but is still bootstrap quality.
- Move a cell from `⚠️` to `✅` only after tests, validation, and docs all match.
- Use `❌` when a layer should exist for that domain but is broken or absent.
- Add notes below the table when a grade changes for an important reason.
