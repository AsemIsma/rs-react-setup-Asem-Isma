# RS React — Task 8 starter (Next.js SSR / SSG)

A pre-configured starter for **Task 8** of the RS School React course (AI era). You build a
**server-rendered search + detail app** with **Next.js (App Router)** — React Server Components, server
actions, internationalization (next-intl), `next/image`, a server-generated CSV export — and
**end-to-end tests** (Playwright) — **with an AI assistant coaching you**, not writing it for you.

- 📋 **What to build:** [`docs/TASK.md`](./docs/TASK.md) — full requirements, feature/points breakdown, penalties.
- 📚 **What to read:** [`docs/`](./docs/) — the task spec plus curated theory
  ([`docs/nextjs-ssr-ssg.md`](./docs/nextjs-ssr-ssg.md)) and an index ([`docs/README.md`](./docs/README.md))
  mapping each decision to its reading.
- 🤖 **How the AI must help you:** [`AGENTS.md`](./AGENTS.md) — the coaching contract (canonical source:
  `CLAUDE.md`).
- 📝 **Your decision log:** [`CHANGELOG.md`](./CHANGELOG.md) — **mandatory** (missing = -90 points).

## How to use this repo

1. **Create your own repository from the `rs-react-setup` template:** on GitHub, click **Use this template →
   Create a new repository**, and tick **Include all branches** — otherwise you only get `main`.
2. **Clone your repository**, then create your working branch **from this module's branch**:

   ```sh
   git switch nextjs-ssr-ssg
   git switch -c nextjs-ssr-ssg_your-github-account
   pnpm install
   ```

3. Work on your branch, commit, and push it to **your** repository.
4. **Open a pull request from your branch into `nextjs-ssr-ssg`** in your repository. That PR is what gets
   reviewed.

### Branch rules

- Working branches are named **`{module_name}_{github_account}`** — here
  `nextjs-ssr-ssg_your-github-account`, created from `nextjs-ssr-ssg`.
- **Pull requests go into the module branch (`nextjs-ssr-ssg`) only — never into `main`.**
- Don't merge one module's work into another module's branch; each module starts from its own branch.

## Prerequisites

- **Node.js 24** (LTS) — the version CI uses. `.nvmrc` pins it, so `nvm use` / `fnm use` picks it up.
- **pnpm** — install it once with `corepack enable` or from <https://pnpm.io/installation>. Other package
  managers are blocked (`only-allow pnpm`).
- **LF line endings** — `.gitattributes` makes Git check files out with LF on every OS, which the
  formatter expects. If your files were checked out before it was added (e.g. on Windows, where
  `pnpm format` then flags every file), commit your work and re-checkout once:
  `git rm --cached -r -q . && git reset --hard`.

## Quick start

```sh
pnpm install     # install dependencies + set up Husky hooks
pnpm dev         # start the Next.js dev server
pnpm build       # production build (includes type-checking)
pnpm start       # serve the production build
pnpm test        # run Vitest (unit/component) once
pnpm coverage    # run unit tests with coverage
pnpm e2e         # run Playwright end-to-end tests (next build + next start)
pnpm lint        # ESLint (Next.js defaults)
pnpm format      # Oxfmt (check); pnpm format:fix to write
pnpm typecheck   # tsc --noEmit
```

> First E2E run: `pnpm exec playwright install chromium` downloads the browser once.

## What's already set up

- **Next.js 16 (App Router) + React 19 + TypeScript** — a fresh `create-next-app` project in `src/app/`
  (`strict`, no `any`, no `ts-ignore`). Next.js ships docs for the installed version in
  `node_modules/next/dist/docs/` — newer than most tutorials.
- **ESLint** (`eslint.config.mjs` — Next.js `core-web-vitals` + TypeScript presets) as the linter. This task
  is the course's **Oxlint carve-out**: Next.js defaults instead.
- **Oxfmt** (`.oxfmtrc.json`) as the formatter.
- **Vitest + React Testing Library + jsdom + jest-dom** for unit/component tests (`vitest.config.ts`; a smoke
  test is in `src/app/page.test.tsx`). Async Server Components don't render in RTL — cover them with E2E.
- **Playwright** for end-to-end tests (config in `playwright.config.ts`, specs in `e2e/`; a smoke spec is
  included), run against `next build && next start`. Vitest owns `src/**`, Playwright owns `e2e/**`.
- **Husky** hooks: pre-commit runs `verify:harness` + `lint` + `format`, pre-push runs
  `verify:harness` + `test`. (E2E runs in CI, not in local hooks — browser downloads are heavy.)
- **Per-assistant enforcement hooks** (on top of the instruction files below):
  - **Claude Code** (`.claude/settings.json`): starts in **plan mode**, uses the course's **Coach** output
    style (`.claude/output-styles/coach.md`, part of the system prompt), and a `UserPromptSubmit` hook
    re-states the coaching contract each turn. Personal overrides go in `.claude/settings.local.json` (git-ignored).
  - **Codex** (`.codex/config.toml`): a `UserPromptSubmit` hook re-injects the same contract every turn
    (runs once you _trust_ the project in Codex).
  - **Cursor** (`.cursor/hooks.json`): the contract is always applied via `.cursor/rules/coaching.mdc`;
    a `beforeSubmitPrompt` hook additionally **blocks** if the instruction files have been stripped.
- **Coaching skills** (`.claude/skills/`, mirrored to `.agents/skills/`) — see [below](#coaching-skills).
- **Playwright MCP, opt-in** (`.mcp.json`, `.cursor/mcp.json`, `.codex/config.toml`) — see
  [below](#browser-mcp-playwright-opt-in).

## Working with your AI assistant

Whichever assistant you use follows the **same** coaching rules. **[`AGENTS.md`](./AGENTS.md) is the
cross-tool standard baseline** — the open [agents.md](https://agents.md) convention read by Codex, OpenCode,
Kiro, Windsurf, Amazon Q, Aider, Gemini, Zed, VS Code, and more. The other files below carry the **same full
rules** (not pointers) as redundancy for assistants that prefer their own file:

| Assistant                   | Instruction file                  |
| --------------------------- | --------------------------------- |
| **Any tool / the standard** | `AGENTS.md`                       |
| Claude                      | `CLAUDE.md` (canonical source)    |
| GitHub Copilot              | `.github/copilot-instructions.md` |
| Gemini                      | `GEMINI.md`                       |
| Cursor                      | `.cursor/rules/coaching.mdc`      |

**Using another assistant?** Whatever tool you use, point it at **`AGENTS.md`** (or `CLAUDE.md`) — the same
coaching rules apply no matter which file loaded. Convenience hooks (plan-mode default, a per-turn reminder,
a tamper tripwire) ship for Claude/Codex/Cursor, but the rules **don't depend on them**.

The assistant will: **not** write the whole app; ask you to **plan first**; at each decision point lay out
the **options + the criteria to weigh them + what to read** in `docs/`, then let **you choose and justify**
(it will decline "just build it" **and** "which is better? / you decide" — it won't hand you the pick);
and record every decision in `CHANGELOG.md`. You own the code and must be able to explain every line.

> This repo ships a **coaching-harness integrity check** (`pnpm verify:harness`, run by the Husky hooks
> and CI): it confirms the instruction files and the in-code `AI-COACH-RULES` notes are present. Removing
> them is not the assignment — the check will fail your commit, and it's visible in review.

## Coaching skills

Slash-command helpers that **coach, never implement** — they report findings, point to the reading and ask
you questions; you make the changes. You run them on purpose (`/review`, `/quiz-me`, …); the AI can suggest
them but never triggers them by itself.

| Always available      | What it does                                                                   |
| --------------------- | ------------------------------------------------------------------------------ |
| `/explain [concept]`  | Explains a concept with a small example unrelated to your task + where to read |
| `/options [decision]` | Options + criteria + reading for a decision — you pick                         |
| `/review [path]`      | Findings on your changes (severity, rule, reading) — no rewrites               |
| `/test-ideas`         | Behaviors worth testing (Given/When/Then) — no test code                       |
| `/debug-coach`        | Hypotheses + what to inspect — not the fix                                     |
| `/quiz-me`, `/defend` | Self-check and a mock cross-check on your own code                             |
| `/log-decision`       | Drafts the `CHANGELOG.md` entry from **your** words                            |

**Topic skills** (`/hooks-review`, `/routing-review`, `/state-review`, `/query-review`, `/a11y-review`,
`/composition-review`, `/forms-review`, `/perf-review`, `/rsc-review`, `/e2e-review`) are switched on per task
in `.claude/settings.json` → `skillOverrides`. Turn on others for yourself in the git-ignored
`.claude/settings.local.json`:

```json
{ "skillOverrides": { "a11y-review": "on" } }
```

Skills used for a step are noted in `CHANGELOG.md`. Assistants other than Claude Code read the same skills
from `.agents/skills/`; the coaching rules are written into each skill, so they apply there too.

## Browser MCP (Playwright, opt-in)

Lets your assistant **open the running app** to inspect it — accessibility tree, console, network — so it can
help you debug and explore role-based locators. It is **off until you enable it**, pinned to one version,
headless, and configured with `--codegen none`.

- **Claude Code:** asks for approval the first time (`.mcp.json`).
- **Cursor:** enable `playwright` under _Settings → MCP_ (`.cursor/mcp.json`).
- **Codex:** shipped with `enabled = false`; run `codex -c mcp_servers.playwright.enabled=true` to opt in.
- **VS Code / Copilot:** discovers `.mcp.json` in trusted workspaces; disable it for yourself via
  _MCP: List Servers_.

> It will **not write your E2E tests** — those are graded work. Playwright's test agents
> (`npx playwright init-agents`: planner / generator / healer) are not allowed here, and the harness check
> fails if their files appear.
