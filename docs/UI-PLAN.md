# UI plan

## Principles

- The fastest path in the app is "I have some time, what should I play?"
- Adding a game takes two fields: title and estimated hours.
- Every suggestion says why it was picked.
- Usable on a phone-width screen and a desktop; follows the system light/dark theme.

## Screens

| Screen  | Route      | Purpose                                               | Milestone |
| ------- | ---------- | ----------------------------------------------------- | --------- |
| Pick    | `/`        | Choose time and mood, get suggestions                 | 2         |
| Library | `/library` | Add, filter, sort, set status and tags; export/import | 1–2       |

Tags are edited inside the library table; there is no separate game detail page yet.
Steam import (Milestone 3) will need its own screen.

## Main flow

1. Enter available time and mood.
2. Get up to 3 suggestions with reasons.
3. Start one (status becomes playing) or say "Not tonight".

## Prototype result

Question: what should the main screen look like? Three variants were compared on
`prototype/main-screen`: A (Tonight, picking first), B (Library, list first) and
C (Board, one column per status).

## Verdict

A mix: A is the main screen and B's table becomes a separate Library page. C is
dropped. On a phone, A shows the top pick immediately, while B and C push picks
further down the page.
