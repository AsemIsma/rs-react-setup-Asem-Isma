# docs/ — what to read, and when

Reference material for this task. When a decision comes up, read the relevant entry here (or the official
docs it links), then make your choice and record a one-line justification in `CHANGELOG.md`.

- **[`TASK.md`](./TASK.md)** — the assignment: what to optimize, the phase/points breakdown, and penalties.
  Read this first.
- **[`profiling-workflow-guide.md`](./profiling-workflow-guide.md)** — step by step: react-scan, recording
  the four interactions in the React DevTools Profiler, and the `PERFORMANCE.md` structure.
- **[`performance.md`](./performance.md)** — curated reading on memoization, keys, reconciliation,
  virtualization and the React DevTools.

Install the **React Developer Tools** extension first:
[Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) ·
[Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/).

## Decision → reading map

| When you're deciding…                                                           | Read                                                                                                                                                                         |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Measurement methodology** (which interactions, which metrics, how to compare) | `profiling-workflow-guide.md` · [React Developer Tools](https://react.dev/learn/react-developer-tools) · [`<Profiler>`](https://react.dev/reference/react/Profiler)          |
| **Where `useMemo` belongs** (which computed values)                             | `performance.md` → _useCallback, useMemo, React.memo_ · [`useMemo`](https://react.dev/reference/react/useMemo) — incl. _Should you add useMemo everywhere?_                  |
| **Where `useCallback` belongs** (which handlers)                                | [`useCallback`](https://react.dev/reference/react/useCallback) — incl. _Should you add useCallback everywhere?_                                                              |
| **Which components get `React.memo`** (and keeping their props stable)          | [`memo`](https://react.dev/reference/react/memo) — incl. _Minimizing props changes_                                                                                          |
| **Virtualization approach** (library vs hand-rolled window)                     | `performance.md` → _Virtualization techniques_ · [react-window](https://github.com/bvaughn/react-window) · [react-virtualized](https://github.com/bvaughn/react-virtualized) |

Also read while you work (these aren't decisions — they feed the ones above):

- **Finding the cause** of a slow render (who re-rendered, and why): `profiling-workflow-guide.md` → _Using
  react-scan_ · `performance.md` → _Reconciliation_ · [Render and commit](https://react.dev/learn/render-and-commit)
- **Keys** for lists and tables (a graded requirement): `performance.md` → _React keys_ ·
  [Keeping list items in order with `key`](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)

> The requirements themselves live in `TASK.md`. This folder is for the **background reading** that helps
> you make the task's decisions yourself.
