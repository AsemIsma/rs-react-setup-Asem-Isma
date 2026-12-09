---
name: a11y-review
description: Review keyboard, focus and ARIA behavior of the student's components (dialog, combobox, tabs, accordion) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /a11y-review` to that `CHANGELOG.md` entry.

# /a11y-review

## Check

- **Modal / dialog:** `role="dialog"` with `aria-modal` and an accessible name; focus moves in on open, is
  trapped while open, ESC closes it, and focus returns to the trigger on close; background is inert.
- **Combobox:** input with `role="combobox"`, `aria-expanded`, `aria-controls`, and
  `aria-activedescendant` (or real focus) tracking the highlighted option; arrow keys, Enter and ESC work;
  options have `role="option"` and `aria-selected`.
- **Tabs / accordion:** tabs use `tablist` / `tab` / `tabpanel` with `aria-selected` and `aria-controls`,
  arrow-key navigation and roving `tabindex`; accordion headers are buttons with `aria-expanded` pointing
  at their panel.
- **Labels and ids:** every control has an accessible name; ids for ARIA wiring come from `useId`, so
  multiple instances don't collide.
- **General:** everything operable by keyboard alone; focus visible; pending states announced
  (`role="status"`).
- Tests query by role and accessible name — a good accessibility signal.

## Report

Findings only: `file:line`, severity, what and why, with a link to the relevant reading (`docs/README.md`, `docs/portals.md`, the
WAI-ARIA Authoring Practices pattern for the widget). Ask which they'll
fix first. No rewrites, no patches.
