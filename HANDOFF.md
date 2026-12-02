# Handoff (updated 2026-12-02)

## Goal

Build backlogg. The product definition is still TBD (see docs/SPEC.md).

## Done

- Next.js + TypeScript + Tailwind scaffold with lint, format and test tooling
- Placeholder home page and one smoke test
- Agent setup: AGENTS.md, .claude settings, agents and commands

## In progress (exact state, branch, failing tests)

Spec interview not finished. Branch `main`.

## Next steps (ordered)

1. Finish the spec interview and fill docs/SPEC.md.
2. Update the description in AGENTS.md and README.md.

## Gotchas

- ESLint 10 is outside the declared peer range of eslint-plugin-react, -import and
  -jsx-a11y (pulled in by eslint-config-next). Lint passes today; if a lint rule
  crashes, pin `eslint` to ^9.
- `next dev` rewrites the marked blocks in AGENTS.md; commit them as they are.
- pnpm is provided by Corepack (`corepack enable pnpm`).

## Key files

- `src/app/page.tsx`, `src/app/page.test.tsx`
- `vitest.config.mts`, `eslint.config.mjs`
- `docs/SPEC.md`, `docs/decisions/0001-stack.md`
