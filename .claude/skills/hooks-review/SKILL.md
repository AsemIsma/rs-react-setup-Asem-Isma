---
name: hooks-review
description: Review the student's use of advanced hooks (refs, layout effects, useId, imperative handles, concurrent features, custom hooks) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /hooks-review` to that `CHANGELOG.md` entry.

# /hooks-review

## Check

- **Rules of Hooks:** called at the top level, not in loops/conditions; custom hooks named `use…`.
- **Refs:** `useRef` used for DOM nodes and mutable values that shouldn't trigger re-renders — not as a
  substitute for state the UI depends on; refs aren't read or written during render.
- **`useLayoutEffect` vs `useEffect`:** layout effects only where the DOM must be measured or adjusted
  before paint (positioning, focus); everything else in `useEffect`; listeners added in effects are
  removed in cleanup.
- **`useId`:** used for ids that wire labels and `aria-*` attributes; not used as list keys.
- **`useImperativeHandle`:** the exposed handle is small and typed, covering only what the student
  decided needs to be imperative (focus, reset, scroll); no state exposed through it.
- **`useTransition` / `useDeferredValue`:** applied as the student decided; typing stays instant; a pending
  state is shown while the list lags.
- **Custom hooks:** each hides one effect + cleanup or one reusable piece of logic; minimal API; testable
  with `renderHook`.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/advanced-hooks.md` to read.
Don't suggest adding memoization — it isn't part of this task. Then ask
which they'll address first. No rewrites, no patches.
