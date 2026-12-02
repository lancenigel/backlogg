# 0001 — Stack

## Context

backlogg is a new web app. The product spec was not yet written when the stack was
chosen, so the suggested defaults were accepted.

## Decision

Next.js (App Router) with TypeScript and Tailwind CSS, managed with pnpm. ESLint and
Prettier for code quality, Vitest with React Testing Library for unit tests.

## Consequences

- One codebase for UI and server code.
- Next.js 16 differs from older releases; check the bundled docs in
  `node_modules/next/dist/docs/` before writing code.
- Async Server Components need end-to-end tests, which are not set up yet.
- No database or auth is chosen; revisit once the spec is written.
