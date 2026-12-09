---
name: a11y-review
description: Review accessibility of the student's forms and modal (labels, error announcements, focus, combobox) — findings only.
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

- **Labels:** every input has a visible label wired with `htmlFor` / `id` (ids from `useId` if a form can
  render more than once); radio and checkbox groups use `fieldset` + `legend`.
- **Errors:** invalid fields get `aria-invalid` and `aria-describedby` pointing at their error message;
  errors are announced (`role="alert"` or a live region) without stealing focus while the user types; on
  a failed submit, focus moves to the first invalid field or an error summary.
- **Required and hints:** required fields are marked in a way screen readers announce, not by colour
  alone; password-strength feedback is text, not colour alone.
- **File input:** keyboard-reachable with an accessible name; the accepted types and size limit are
  stated in text.
- **Modal:** `role="dialog"` with `aria-modal` and an accessible name; focus moves in on open, is trapped,
  ESC closes it, and focus returns to the trigger.
- **Country autocomplete:** combobox roles and `aria-*` wiring, arrow keys / Enter / ESC.
- **New card highlight:** not conveyed by colour alone.
- Tests query by role and label — a good accessibility signal.

## Report

Findings only: `file:line`, severity, what and why, with a link to the relevant reading (`docs/forms.md`, `docs/portals.md`,
`docs/README.md`). Ask which they'll
fix first. No rewrites, no patches.
