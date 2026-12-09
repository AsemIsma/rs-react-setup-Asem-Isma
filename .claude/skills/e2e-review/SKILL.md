---
name: e2e-review
description: Review the student's Playwright E2E specs (locale, routes, server actions, CSV download, locators) — findings only, no test code.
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

- **Journeys:** the flows from `docs/TASK.md` are covered — switching locale, navigating across
  server-rendered routes (including the 404 page), searching via the server action, selecting an item to
  load its detail, CSV export — and each spec asserts a **user-visible** outcome.
- **Server rendering:** specs that claim "server-rendered" check something meaningful (content present on
  first load / with JavaScript disabled where the student chose to prove it), not only that the page loads.
- **Downloads:** CSV export is asserted through Playwright's download handling (file name, contents),
  not by reading internal state.
- **Network:** the external API is handled the way the student decided; note that requests made on the
  server are not visible to `page.route` — whatever approach they chose must account for that.
- **Locators:** role- and name-based (`getByRole`, `getByLabel`); locale-independent where a spec runs in
  more than one language.
- **Stability:** web-first assertions (`await expect(...)`) instead of fixed timeouts; tests are
  independent.
- **Structure:** whatever organization the student chose (page-object helpers or inline) is applied
  consistently — don't suggest switching; that's their logged decision.
- Specs run against the production server (`next build && next start`, i.e. `pnpm e2e`) and pass.

## Report

Findings only: `file:line`, severity, what and why, and the Playwright link in `docs/README.md` to read.
Ask which they'll fix first.

## Don't

- Don't write, generate, or rewrite specs, locators, or page objects — the E2E suite is graded work.
- Don't use the browser MCP to record or generate tests; use it only to let the student explore
  locators themselves.
