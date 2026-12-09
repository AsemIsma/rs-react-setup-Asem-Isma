---
name: forms-review
description: Review the student's two forms and shared schema (uncontrolled vs React Hook Form, validation, file upload) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /forms-review` to that `CHANGELOG.md` entry.

# /forms-review

## Check

- **One schema:** both forms validate with the same Zod/Yup schema — no duplicated rules, no hand-written
  validators beside it; custom rules (password strength, matching passwords, file type/size, country in
  the list) live in the schema; form data types are inferred from the schema, not redeclared.
- **Uncontrolled form:** no React Hook Form and no `useState` per field; values are read on submit the way
  the student decided (`FormData` or refs); schema errors map back to the right fields; the form resets
  after a successful submit.
- **React Hook Form form:** connected through the schema resolver; fields registered (or wrapped in
  `Controller` only where a custom input needs it); the submit button state follows the task's rules;
  errors come from `formState`, not duplicated local state.
- **Values:** numbers, booleans and files come out of each form as the schema expects (no string
  `"on"`/`"5"` slipping through); checkboxes and file inputs handled correctly in both.
- **Image upload:** type and size validated before conversion; the base64 conversion is wherever the
  student decided and is testable; failed reads are handled.
- **After submit:** the submission is stored, the modal closes, and the new card can be identified.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/forms.md` or the schema/RHF
link in `docs/README.md` to read. Don't suggest switching schema library or uncontrolled strategy —
those are the student's logged decisions. Ask which they'll address first. No rewrites, no patches.
