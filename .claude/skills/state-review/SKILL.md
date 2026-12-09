---
name: state-review
description: Review the student's global store and Context usage (store shape, selectors, mutations, persistence) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /state-review` to that `CHANGELOG.md` entry.

# /state-review

## Check

- **Client vs server state:** the store holds only client state (search input, selected item, UI flags);
  server data lives in the query cache and is not duplicated into the store.
- **Updates:** no direct mutation — changes go through actions / `set` (Immer inside Redux Toolkit reducers
  is fine).
- **Selective subscriptions:** components select only the slice they render; selectors don't return new
  objects/arrays on every call; no component subscribes to the whole store.
- **Pairing:** the state library matches the query library (Redux Toolkit → RTK Query, Zustand → TanStack
  Query).
- **Testability:** store logic is testable without rendering; the store can be reset between tests.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/state-management.md` to read.
Don't suggest switching library — those are the
student's logged decisions. Ask which they'll address first. No rewrites, no patches.
