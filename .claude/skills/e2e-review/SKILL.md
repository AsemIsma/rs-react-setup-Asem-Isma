---
name: e2e-review
description: Review the student's Playwright E2E specs (keyboard/focus journeys, locators, stability) — findings only, no test code.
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

- **Journeys:** the real-browser behaviors from `docs/TASK.md` are covered — modal open/close, focus trap,
  ESC, focus returning to the trigger; combobox arrow-key navigation and selection; tabs/accordion
  switching — and each spec asserts a **user-visible** outcome (including where focus is).
- **Keyboard-first:** specs drive the UI with the keyboard (`press('Tab')`, `ArrowDown`, `Escape`) where the
  behavior is about keyboard support, not only with clicks.
- **E2E vs unit:** specs cover what jsdom can't show (real focus, layout, portals in a real browser) rather
  than repeating unit tests.
- **Locators:** role- and name-based (`getByRole`, `getByLabel`); focus asserted with `toBeFocused()`.
- **Stability:** web-first assertions (`await expect(...)`) instead of fixed timeouts; tests are independent.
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
