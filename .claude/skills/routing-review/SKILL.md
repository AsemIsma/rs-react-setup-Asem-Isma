---
name: routing-review
description: Review the student's routing (route tree, URL state, params, navigation, 404) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /routing-review` to that `CHANGELOG.md` entry.

# /routing-review

## Check

- **Route tree:** nested routes and layouts (`Outlet`) match the UI structure; a catch-all route renders the
  404 page; About is reachable.
- **URL as the source of truth:** page, search and selected detail are read from the URL (params / search
  params), not mirrored into component state that can drift; the visible state always matches the URL.
- **Navigation:** links are real links (`Link` / `NavLink`), not click handlers on `div`s; back/forward and
  reload restore the same view; shared links open the same state.
- **Data loading:** loading and error states per route; stale responses ignored when params change quickly.
- **Types:** route params and search params are parsed and validated, not cast (`as`) or typed `any`.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/router.md` to read. Ask which
they'll address first. No rewrites, no patches.
