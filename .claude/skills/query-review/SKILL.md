---
name: query-review
description: Review the student's server-state layer (query library setup, cache keys, TTL, invalidation, loading/error) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /query-review` to that `CHANGELOG.md` entry.

# /query-review

## Check

- **Single path to the network:** every API call goes through the query library (endpoints / query
  functions); no ad-hoc `fetch` in components or effects; responses are typed explicitly.
- **Cache identity:** query keys (or endpoint args + tags) include every input that changes the result
  (search term, page, item id), so different requests don't share or overwrite cache entries.
- **Freshness / TTL:** the stale time comes from the student's `VITE_*` variable, typed in
  `src/vite-env.d.ts`, with a sensible fallback when it's missing or not a number; revisiting a cached view
  doesn't refetch while data is fresh.
- **Invalidation:** the manual refresh refetches or invalidates what the student decided, and nothing more
  or less.
- **UI states:** loading, error and empty results are each rendered; initial load vs background refetch
  are distinguished where it matters; errors (including GitHub rate limits) show a recoverable message.
- **Pagination:** changing pages doesn't flash an empty list unless that's intended; the previous page is
  served from cache.
- **Testability:** each test gets a fresh query client / store; unit tests mock the network and never hit
  the real GitHub API.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/queries.md` to read. Don't
suggest switching library, TTL value or invalidation approach — those are the student's logged decisions.
Ask which they'll address first. No rewrites, no patches.
