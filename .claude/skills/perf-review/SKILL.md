---
name: perf-review
description: Review the student's optimizations with evidence first — profiler data, re-render causes, memoization only where measured, keys, virtualization — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /perf-review` to that `CHANGELOG.md` entry.

# /perf-review

## Gate

Ask for the **evidence first**: the baseline in `PERFORMANCE.md` and a React DevTools Profiler recording
(or react-scan output) for the interaction the change targets. **No evidence → stop** and coach how to
measure (`docs/profiling-workflow-guide.md`). An optimization without a measurement isn't part of this task.

## Check

- **Cause named before the fix:** for each change, the student can say which component re-rendered and why
  (props, state, context, parent render), and the `CHANGELOG.md` entry points at that evidence.
- **`useMemo`:** wraps a computation the profiler shows as costly, or a value passed to a memoized child;
  dependencies are complete and don't change on every render (a new object/array in the deps defeats it).
- **`useCallback`:** used where a stable function identity matters (a prop of a `React.memo` child, an
  effect dependency) — not on every handler by default.
- **`React.memo`:** on components the profiler shows re-rendering with unchanged output; their props are
  actually stable (no inline objects, arrays or functions passed from the parent); no custom comparator
  that hides a real change.
- **Keys:** every list and table row has a key that is stable across sort, search and year changes, and
  unique among siblings — no index or random keys.
- **Virtualization:** only the visible rows (plus overscan) are mounted; scrolling, sorting and search
  still work; row height and the container fit the layout.
- **Work in render:** heavy filtering, sorting or formatting isn't repeated on every keystroke or render
  without need.
- **Still functional:** sort, search, year selection, column toggling and the country list behave exactly
  as before.
- **Re-measured:** each change has a before/after profile; `PERFORMANCE.md` uses the same interactions,
  metrics and mode (development) as the baseline, and the % improvement is computed from the student's own
  numbers.
- Don't suggest enabling the React Compiler or any automatic memoization — it is out of scope (penalized).

## Report

Findings only: `file:line`, severity, what and why, the profiler evidence it relates to, and the section of
`docs/performance.md` or `docs/profiling-workflow-guide.md` to read. Then ask which they'll address first
and how they'll measure the effect. No rewrites, no patches, and never fill in `PERFORMANCE.md` numbers.
