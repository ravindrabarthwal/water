# Execution Plan Template

Use this template for any change that spans more than two files, takes non-trivial design work, or needs explicit progress tracking.

Start by checking the real repo state before you write the plan. Plans fail when they inherit stale assumptions.

## Purpose

- What is changing?
- Why does it matter?
- What is explicitly out of scope?

## Repo Reality Check

- Current files, packages, and commands that already exist
- Gaps between the request and the actual tree
- Constraints that must be treated as facts, not assumptions

## Context

- Relevant files and directories
- Constraints and dependencies
- Existing decisions or invariants that must hold

## Scope Guardrails

- In scope
- Out of scope
- Docs that must stay read-only

## Plan of Work

- [ ] Step 1
- [ ] Step 2
- [ ] Step 3
- [ ] Step 4

## Progress Log

- [ ] `YYYY-MM-DD HH:MM` Started work
- [ ] `YYYY-MM-DD HH:MM` Implemented core change
- [ ] `YYYY-MM-DD HH:MM` Ran validation
- [ ] `YYYY-MM-DD HH:MM` Updated docs and follow-ups

## Validation

- Commands to run
- Expected outputs
- Evidence paths if needed
- Stale path or stale doc checks if docs changed

## Surprises & Discoveries

- Unexpected behavior
- Repo quirks
- Follow-up questions answered during execution

## Decision Log

- Decision made
- Why it was made
- Alternatives rejected

## Tech Debt & Follow-ups

- Debt introduced or confirmed during the work
- Work intentionally deferred
- Files or docs that should be revisited later

## Artifacts

- PRs
- screenshots
- logs
- migrations
- generated files

## Outcomes & Retrospective

- What shipped
- What remains
- What the next agent should know

## Completion Checklist

- [ ] Scope stayed within plan
- [ ] Validation ran and results were recorded
- [ ] Docs match the new repo reality
- [ ] Follow-up debt was captured
