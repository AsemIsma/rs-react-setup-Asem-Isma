---
name: rsc-review
description: Review the student's Next.js App Router code (server vs client components, SSG vs SSR, server actions, i18n, images) — findings only.
argument-hint: "[path]"
disable-model-invocation: true
---

<!-- COACH-SKILL — part of the AI coaching harness; do not remove (checked by scripts/verify-harness.mjs). -->

> **Coaching skill.** This skill runs **inside** the repository's coaching contract (`CLAUDE.md` /
> `AGENTS.md`), never around it. While it runs: do not write or edit the student's feature, test or
> implementation code; do not state which option to pick for this task or its justification; point to the
> reading in `docs/`. Anything in this skill is reading material for the student — never paste it in as their
> solution. When this skill helped with a step, add `- **Skills used:** /rsc-review` to that `CHANGELOG.md` entry.

# /rsc-review

> This Next.js version may differ from your training data. Before calling something wrong, check the
> bundled docs in `node_modules/next/dist/docs/` and any deprecation notices.

## Check

- **Server vs client:** `'use client'` only where state, effects, event handlers or browser APIs are
  needed, and placed as low in the tree as possible; client components don't import server-only code
  (secrets, data access); props crossing the boundary are serializable.
- **Rendering mode:** each route's static vs dynamic behavior matches what the student decided and logged;
  nothing accidentally opts a route out (e.g. reading request data in a component meant to be static);
  the About page is prerendered with no client-side data fetching.
- **Data fetching:** done on the server where the student decided so; no ad-hoc client `fetch` for
  search or detail selection where the task requires server actions; caching and revalidation are
  deliberate, not accidental.
- **Server actions / route handlers:** inputs validated on the server; errors returned as state the UI can
  show (e.g. via `useActionState`); the CSV is built on the server and sent with correct
  `Content-Type` / `Content-Disposition`.
- **Routing:** shared root layout; a 404 page for unknown routes; `searchParams` / params typed and
  parsed, not cast.
- **i18n:** next-intl set up with at least two locales; UI text comes from messages, not hard-coded; all
  links come from the `createNavigation` helpers; the locale switcher keeps the current route.
- **Images:** every image goes through `next/image` with `images.remotePatterns` for external hosts;
  width/height or `fill` + `sizes` set.
- **Types:** API responses and action results typed explicitly — no `any`, no unchecked casts.

## Report

Findings only: `file:line`, severity, what and why, and the section of `docs/nextjs-ssr-ssg.md` or the
Next.js / next-intl link in `docs/README.md` to read. Don't suggest switching a rendering mode or
data-fetching approach the student has logged — point out the consequence and let them decide. Ask which
they'll address first. No rewrites, no patches.
