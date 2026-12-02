# Handoff (updated 2026-12-02)

## Goal

Build backlogg, a video game backlog that answers "what do I play next?".

## Done

- Next.js + TypeScript + Tailwind scaffold with lint, format and test tooling
- Spec (docs/SPEC.md), UI plan (docs/UI-PLAN.md), branching (ADR 0002)
- Main-screen prototype; verdict: A's pick screen plus B's table as a Library page
- Milestone 1 (`feat/library`) and Milestone 2 (`feat/pick`), merged into `dev`

## In progress (exact state, branch, failing tests)

Nothing half-finished. On `dev`, format check, lint, 25 tests, type check and build
pass. `demo` and `main` do not have the new features yet. Nothing from this session's
branches has been pushed.

## Next steps (ordered)

1. Try `dev`; if it is good, promote it to `demo`.
2. Add a way to delete a game and to edit its title and hours (not in the spec yet).
3. Push `main`, `demo` and `dev` to origin once approved.
4. Milestone 3: game database search, then Steam import (both need API keys and a
   server route).

## Gotchas

- ESLint 10 is outside the declared peer range of eslint-plugin-react, -import and
  -jsx-a11y (pulled in by eslint-config-next). Lint passes today; if a lint rule
  crashes, pin `eslint` to ^9.
- `next dev` rewrites the marked blocks in AGENTS.md; commit them as they are.
- pnpm is provided by Corepack (`corepack enable pnpm`).
- `cacheComponents` is on: client code using `useSearchParams` needs `<Suspense>`.
- Games live in `localStorage`; "Not tonight" is kept in memory and resets on reload.
- New games have no mood, so they only appear under "Any" until tagged.
- `cacheComponents` keeps the previous page hidden in the DOM after navigation; scope
  browser-test selectors to visible elements.

## Key files

- `docs/SPEC.md`, `docs/UI-PLAN.md`, `docs/decisions/`
- `src/lib/games.ts`, `src/lib/pick.ts`, `src/lib/library-store.ts`
- `src/components/pick-screen.tsx`, `src/components/library-screen.tsx`
