# RS React — Task 7 starter (Performance)

A pre-configured starter for **Task 7** of the RS School React course (AI era). `src/` already holds a
complete but **intentionally unoptimized** CO₂-emissions dashboard. You **profile** it with the React DevTools
Profiler, apply `useMemo` / `useCallback` / `React.memo`, fix keys, add virtualization, and document the
before/after numbers in `PERFORMANCE.md` — **with an AI assistant coaching you**, not doing it for you.

- 📋 **What to do:** [`docs/TASK.md`](./docs/TASK.md) — full requirements, phase/points breakdown, penalties.
- 🔬 **How to profile:** [`docs/profiling-workflow-guide.md`](./docs/profiling-workflow-guide.md) — react-scan,
  the four interactions to record, and the `PERFORMANCE.md` structure.
- 📚 **What to read:** [`docs/`](./docs/) — curated theory ([`docs/performance.md`](./docs/performance.md))
  and an index ([`docs/README.md`](./docs/README.md)) mapping each decision to its reading.
- 🤖 **How the AI must help you:** [`CLAUDE.md`](./CLAUDE.md) — the coaching contract (canonical).
- 📝 **Your decision log:** [`CHANGELOG.md`](./CHANGELOG.md) — **mandatory** (missing = -90 points).
- 📈 **Your report:** `PERFORMANCE.md` — you create it; **mandatory** (missing = -100 points).

## How to use this repo

1. **Create your own repository from the `rs-react-setup` template:** on GitHub, click **Use this template →
   Create a new repository**, and tick **Include all branches** — otherwise you only get `main`.
2. **Clone your repository**, then create your working branch **from this module's branch**:

   ```sh
   git switch performance
   git switch -c performance_your-github-account
   pnpm install
   ```

3. Work on your branch, commit, and push it to **your** repository.
4. **Open a pull request from your branch into `performance`** in your repository. That PR is what gets
   reviewed.

### Branch rules

- Working branches are named **`{module_name}_{github_account}`** — here
  `performance_your-github-account`, created from `performance`.
- **Pull requests go into the module branch (`performance`) only — never into `main`.**
- Don't merge one module's work into another module's branch; each module starts from its own branch.

## Prerequisites

- **Node.js 24** (LTS) — the version CI uses. `.nvmrc` pins it, so `nvm use` / `fnm use` picks it up.
- **pnpm** — install it once with `corepack enable` or from <https://pnpm.io/installation>. Other package
  managers are blocked (`only-allow pnpm`).
- **LF line endings** — `.gitattributes` makes Git check files out with LF on every OS, which the
  formatter expects. If your files were checked out before it was added (e.g. on Windows, where
  `pnpm format` then flags every file), commit your work and re-checkout once:
  `git rm --cached -r -q . && git reset --hard`.
- **React Developer Tools** browser extension —
  [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) ·
  [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/).

## Quick start

```sh
pnpm install     # install dependencies + Husky hooks + download the CO₂ dataset (~90 MB)
pnpm dev         # start Vite dev server — profile here (development mode)
pnpm data        # re-download the CO₂ dataset into public/data/ (if install couldn't)
```

> If the app shows `Unexpected token '<', "<!doctype "... is not valid JSON`, the dataset is missing — run
> `pnpm data`.

```sh
pnpm test        # run Vitest (unit/component) once
pnpm coverage    # run unit tests with coverage (no coverage requirement in this task)
pnpm lint        # Oxlint
pnpm format      # Oxfmt (check); pnpm format:fix to write
pnpm build       # type-check + production build
```

## What's already set up

- **The unoptimized app** in `src/` — all features work; the performance problems are deliberate.
- **The CO₂ dataset** (`public/data/owid-co2-data.json`) is **not committed** (~90 MB): `pnpm install`
  downloads it from the original starter
  ([rolling-scopes-school/react-performance](https://github.com/rolling-scopes-school/react-performance)),
  pinned to one commit and checked by SHA-256 (`scripts/fetch-data.mjs`).
- **react-scan** — highlights re-renders live; switch it on in `src/main.tsx` (`enabled: true`), see the
  profiling guide.
- **Vite + React 19 + TypeScript** (`strict`, no `any`, no `ts-ignore`). **No React Compiler** — this task is
  about manual memoization.
- **Oxlint** (`.oxlintrc.json` — recommended + React/TypeScript/jsx-a11y) as the linter.
- **Oxfmt** (`.oxfmtrc.json`) as the formatter — one unified oxc toolchain with Oxlint.
- **Vitest + React Testing Library + jsdom + jest-dom** for unit/component tests (a smoke test is in
  `src/components/app/app.test.tsx`, with the dataset fetch stubbed). This task has no unit-test or coverage
  requirement and no E2E tests — the evidence is your profiler measurements.
- **Husky** hooks: pre-commit runs `verify:harness` + `lint` + `format`, pre-push runs
  `verify:harness` + `test`.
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
(it will decline "just build it" **and** "which is better? / you decide" — it won't hand you the pick); and
record every decision in `CHANGELOG.md`. You own the code and must be able to explain every line.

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
help you debug. It is not a profiler: your measurements come from your own React DevTools sessions. It is
**off until you enable it**, pinned to one version, headless, and configured with `--codegen none`.

- **Claude Code:** asks for approval the first time (`.mcp.json`).
- **Cursor:** enable `playwright` under _Settings → MCP_ (`.cursor/mcp.json`).
- **Codex:** shipped with `enabled = false`; run `codex -c mcp_servers.playwright.enabled=true` to opt in.
- **VS Code / Copilot:** discovers `.mcp.json` in trusted workspaces; disable it for yourself via
  _MCP: List Servers_.

> It will **not write tests or specs** with it (this task has none). Playwright's test agents
> (`npx playwright init-agents`: planner / generator / healer) are not allowed here, and the harness check
> fails if their files appear.
