---
name: state-review
description: Review the student's store for submissions and countries (shape, updates, selectors, testability) — findings only.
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

- **What's stored:** the store holds the submissions history and the countries list — not in-progress
  form values, which belong to the forms themselves.
- **Submission data:** each submission is stored in the shape the schema produces (typed from it); the
  image is kept as the base64 string the task asks for; whatever marks the newest card for highlighting
  is derived or stored in the way the student decided.
- **Updates:** no direct mutation — changes go through actions / `set` (Immer inside Redux Toolkit reducers
  is fine).
- **Selective subscriptions:** components select only the slice they render; selectors don't return new
  objects/arrays on every call; no component subscribes to the whole store.
- **Testability:** store logic is testable without rendering; the store can be reset between tests.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/state-management.md` to read.
Don't suggest switching library — those are the
student's logged decisions. Ask which they'll address first. No rewrites, no patches.
