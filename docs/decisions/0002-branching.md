# 0002 — Branching

## Context

The project needs a stable version to release, a version that is safe to show people,
and a place to integrate unfinished work.

## Decision

| Branch            | Purpose                      | Gets changes from                 |
| ----------------- | ---------------------------- | --------------------------------- |
| `main`            | Production releases          | `demo`                            |
| `demo`            | What you show people         | `dev`                             |
| `dev`             | Integration of finished work | `feat/*`, `fix/*`                 |
| `feat/*`, `fix/*` | One change each, short-lived | branched from `dev`               |
| `prototype/*`     | Throwaway experiments        | branched from `dev`; never merged |

- Merge `feat/*` and `fix/*` into `dev` once format check, lint, tests, type check and
  build pass.
- Promote `dev` to `demo` when it is worth showing, and `demo` to `main` to release.
- Promotions only move forward. An urgent production fix branches from `main` as
  `fix/*`, then is merged back into `main`, `demo` and `dev`.

## Consequences

- `demo` can lag behind `dev` and stay stable during a showing.
- Three long-lived branches mean promotion is a deliberate extra step.
- No CI or deployment is set up yet; the checks are run by hand.
