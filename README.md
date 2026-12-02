# backlogg

A video game backlog that answers "what do I play next?" based on the time and mood
you have. See [the spec](docs/SPEC.md).

Branches: `main` (production), `demo` (showcase), `dev` (integration).

## Setup

Requires Node.js 22.22.2 or newer.

```sh
corepack enable pnpm
pnpm install
cp .env.example .env.local
```

## Run

```sh
pnpm run dev           # http://localhost:3000
pnpm run test
pnpm run lint
pnpm run typecheck
pnpm run format
pnpm run build
```
