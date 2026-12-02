# backlogg
A video game backlog that answers "what do I play next?" from your time and mood.
Spec: docs/SPEC.md. UI plan: docs/UI-PLAN.md.

## Stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, ESLint, Prettier,
Vitest + React Testing Library. Package manager: pnpm. Node >= 22.22.2.

## Commands
- Dev: `pnpm run dev`
- Test: `pnpm run test` (watch: `pnpm run test:watch`)
- Lint/format: `pnpm run lint`, `pnpm run format`, `pnpm run format:check`
- Types: `pnpm run typecheck`
- Build: `pnpm run build`

## Rules
- Run lint + tests before saying a task is done. Never claim success without running them.
- Small, focused changes. Don't refactor unrelated code.
- Don't add dependencies without saying why.
- Never read, print, or commit .env or secrets.
- Read HANDOFF.md at the start of every session; update it at the end.
- Record non-obvious decisions in docs/decisions/.
- If Memorix is available: at session end also call memorix_session_end with the HANDOFF.md content.

## Branches (see docs/decisions/0002-branching.md)
- `main` (production) ← `demo` (showcase) ← `dev` (integration).
- Work on `feat/*` or `fix/*` from `dev`. `prototype/*` is throwaway; never merge it.

## Conventions
- Routes live in `src/app/`; import from `src/` with the `@/` alias.
- UI in `src/components/`; game logic and browser storage in `src/lib/`.
- Tests sit next to the code as `*.test.ts(x)`. Vitest can't render async Server Components.
- Components are PascalCase; Server Components by default, `"use client"` only when needed.
- Style with Tailwind utilities; global styles stay in `src/app/globals.css`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
