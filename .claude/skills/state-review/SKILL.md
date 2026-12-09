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

- **Store shape:** server data (products) kept apart from client state (cart); the cart item shape is
  consistent with the student's logged decision; derived values (totals, item count) are computed by
  selectors, not stored.
- **Updates:** no direct mutation — changes go through actions / `set` (Immer inside Redux Toolkit reducers
  is fine); edge cases handled (quantity 0, removing the last item, adding an item twice).
- **Selective subscriptions:** components select only the slice they render; selectors don't return new
  objects/arrays on every call (unstable references cause re-renders); no component subscribes to the
  whole store.
- **Context vs store:** the theme lives in Context, the cart in the store; the Context value is stable
  (memoized where needed) so consumers don't re-render needlessly; the theme attribute on `<html>` is set
  in a `useEffect`.
- **Persistence:** the cart rehydrates on load without a flash of empty state; corrupt or old
  `localStorage` data doesn't crash the app.
- **Testability:** store logic is testable without rendering; the store can be reset between tests.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/state-management.md` or
`docs/context-api.md` to read. Don't suggest switching library or persistence approach — those are the
student's logged decisions. Ask which they'll address first. No rewrites, no patches.
