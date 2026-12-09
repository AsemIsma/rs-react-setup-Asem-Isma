# docs/ — what to read, and when

Reference material for this task. When a decision comes up, read the relevant entry here (or the official
docs it links), then make your choice and record a one-line justification in `CHANGELOG.md`.

- **[`TASK.md`](./TASK.md)** — the assignment: what to build, the feature/points breakdown, and penalties.
  Read this first.
- **[`nextjs-ssr-ssg.md`](./nextjs-ssr-ssg.md)** — curated reading on SSR vs CSR vs SSG, React Server
  Components and Next.js.
- **`node_modules/next/dist/docs/`** — the Next.js docs bundled with the exact version installed here
  (after `pnpm install`). Next.js changes quickly; when an article and these docs disagree, trust these.

## Decision → reading map

| When you're deciding…                                             | Read                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Server vs client components** (what gets `'use client'`)        | `nextjs-ssr-ssg.md` → _React Server Components_ · [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)                                                                                                                  |
| **Static (SSG) vs dynamic (SSR) rendering** per route             | `nextjs-ssr-ssg.md` → _Understanding client and server rendering_ · [Caching and revalidating](https://nextjs.org/docs/app/getting-started/caching-and-revalidating) · [`generateStaticParams`](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) |
| **Server actions vs client-side data libraries**                  | [Forms and Server Actions](https://nextjs.org/docs/app/guides/forms) · [Fetching data](https://nextjs.org/docs/app/getting-started/fetching-data) · [`useActionState`](https://react.dev/reference/react/useActionState)                                                    |
| **CSV export** (server action vs route handler)                   | [Route handlers](https://nextjs.org/docs/app/getting-started/route-handlers) · [Forms and Server Actions](https://nextjs.org/docs/app/guides/forms) · [`Content-Disposition`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition)      |
| **Internationalization** (routing, messages, localized links)     | [next-intl](https://next-intl.dev/) · [`createNavigation`](https://next-intl.dev/docs/getting-started/app-router/with-i18n-routing#i18n-navigation)                                                                                                                         |
| **Images** (`next/image`, external hosts)                         | [Image optimization](https://nextjs.org/docs/app/getting-started/images) · [`remotePatterns`](https://nextjs.org/docs/app/api-reference/components/image#remotepatterns)                                                                                                    |
| **Unit testing strategy** (what RTL can and can't cover with RSC) | [Vitest](https://vitest.dev/) · [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) · [Testing Next.js with Vitest](https://nextjs.org/docs/app/guides/testing/vitest)                                                                   |
| **E2E scope & structure** (locale, routes, search, CSV)           | [Playwright](https://playwright.dev/docs/intro) · [Downloads](https://playwright.dev/docs/downloads) · [Testing Next.js with Playwright](https://nextjs.org/docs/app/guides/testing/playwright)                                                                             |

> The feature requirements themselves live in `TASK.md`. This folder is for the **background reading** that
> helps you make the task's decisions yourself.
