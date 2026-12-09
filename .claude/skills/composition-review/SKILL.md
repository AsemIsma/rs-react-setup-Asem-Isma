---
name: composition-review
description: Review the component kit's API design (compound vs props-driven, controlled vs uncontrolled, context, portals) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /composition-review` to that `CHANGELOG.md` entry.

# /composition-review

## Check

- **API style:** the chosen pattern (compound components or props-driven) is applied consistently across
  the kit; don't suggest switching — that's the student's logged decision. If no decision is logged
  yet, stop and point them to that decision first.
- **Shared state:** compound parts share state through a context that is scoped to the component, typed,
  and fails clearly when a part is used outside its parent.
- **Controlled vs uncontrolled:** each component behaves the way the student decided; if both modes are
  supported, the default value and the change callback work together without a mode switch mid-life.
- **Props:** typed explicitly (no `any`), minimal, named for intent; native attributes passed through
  where it makes sense; refs forwarded where consumers need them.
- **Portals:** overlays (modal, popover) render through a portal and are still in the React tree for
  context and events.
- Function components only; stable keys on lists.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/advanced-hooks.md` or `docs/portals.md` to read. Ask the student what
they'd change and why. No rewrites, no patches.
