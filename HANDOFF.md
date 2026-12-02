# Handoff (updated 2026-12-02)

## Goal

Build backlogg, a video game backlog that answers "what do I play next?".

## Done

- Next.js + TypeScript + Tailwind scaffold with lint, format and test tooling
- Spec (docs/SPEC.md), UI plan (docs/UI-PLAN.md), branching (ADR 0002)
- Main-screen prototype; verdict: A's pick screen plus B's table as a Library page
- Milestones 1 and 2, including editing and deleting games

## In progress (exact state, branch, failing tests)

Nothing half-finished. `dev` is promoted to `demo`; format check, lint, 33 tests,
type check and build pass. `main` still holds only the scaffold. Nothing from this
session's branches has been pushed.

## Next steps (ordered)

1. Try `demo` with a real library and note what is awkward.
2. Push `main`, `demo` and `dev` to origin once approved.
3. Release: promote `demo` to `main` once approved.
4. Milestone 3: game database search (IGDB needs Twitch developer credentials), then
   Steam import (needs a Steam Web API key). Both need a server route; keys go in
   `.env.local`.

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
