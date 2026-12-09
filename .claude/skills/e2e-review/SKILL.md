---
name: e2e-review
description: Review the student's Playwright E2E specs (form journeys, validation, uploads, locators) — findings only, no test code.
argument-hint: "[spec path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /e2e-review` to that `CHANGELOG.md` entry.

# /e2e-review

## Check

- **Journeys:** the flows from `docs/TASK.md` are covered — fill and submit each form, see validation
  errors on bad input, upload an image (`setInputFiles`), the new card appearing with its highlight — and
  each spec asserts a **user-visible** outcome.
- **Both forms:** the same scenarios are checked for the uncontrolled and the React Hook Form version,
  without copy-pasting every step (whatever reuse approach the student chose).
- **Fixtures:** test images live in a known fixtures location; both a valid file and an invalid
  (wrong type or too large) one are used.
- **Locators:** label- and role-based (`getByLabel`, `getByRole`) — a failing label lookup is an
  accessibility finding too.
- **Stability:** web-first assertions (`await expect(...)`) instead of fixed timeouts; tests are
  independent.
- **Structure:** whatever organization the student chose (page-object helpers or inline) is applied
  consistently — don't suggest switching; that's their logged decision.
- Specs run against the built app (`pnpm e2e`) and pass.

## Report

Findings only: `file:line`, severity, what and why, and the Playwright link in `docs/README.md` to read.
Ask which they'll fix first.

## Don't

- Don't write, generate, or rewrite specs, locators, or page objects — the E2E suite is graded work.
- Don't use the browser MCP to record or generate tests; use it only to let the student explore
  locators themselves.
