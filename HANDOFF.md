# Handoff (updated 2026-12-02)

## Goal

Build backlogg, a video game backlog that answers "what do I play next?".

## Done

- Next.js + TypeScript + Tailwind scaffold with lint, format and test tooling
- Spec (docs/SPEC.md), UI plan (docs/UI-PLAN.md), branching (ADR 0002)

## In progress (exact state, branch, failing tests)

Main-screen prototype committed on `prototype/main-screen`; format check, lint, test,
type check and build passed there. No layout chosen yet. Nothing from this session's
branches has been pushed.

To view: `git switch prototype/main-screen && pnpm run dev`, then open
`/?variant=A`, `B` or `C`. Data is sample data and resets on reload.

Observed at phone width: A shows the top pick right away; B puts picks below the
table; C stacks columns, so highlighted picks can sit far down the page.

## Next steps (ordered)

1. Compare the three variants and record the verdict in docs/UI-PLAN.md on `dev`.
2. Rebuild the winner with tests on a `feat/` branch from `dev` (Milestone 1).
3. Milestone 2: tags, "Pick for me", "Not tonight".

## Gotchas

- ESLint 10 is outside the declared peer range of eslint-plugin-react, -import and
  -jsx-a11y (pulled in by eslint-config-next). Lint passes today; if a lint rule
  crashes, pin `eslint` to ^9.
- `next dev` rewrites the marked blocks in AGENTS.md; commit them as they are.
- pnpm is provided by Corepack (`corepack enable pnpm`).
- `cacheComponents` is on: client code using `useSearchParams` needs `<Suspense>`.

## Key files

- `docs/SPEC.md`, `docs/UI-PLAN.md`, `docs/decisions/`
- `src/app/page.tsx`, `src/app/page.test.tsx`
