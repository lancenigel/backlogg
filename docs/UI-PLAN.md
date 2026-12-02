# UI plan

## Principles

- The fastest path in the app is "I have some time, what should I play?"
- Adding a game takes two fields: title and estimated hours.
- Every suggestion says why it was picked.
- Usable on a phone-width screen and a desktop; follows the system light/dark theme.

## Screens

| Screen      | Purpose                                        | Milestone |
| ----------- | ---------------------------------------------- | --------- |
| Main        | Choose a game or see the library (layout TBD)  | 1–2       |
| Add game    | Title and hours; later mood and session length | 1–2       |
| Game detail | Edit status and tags                           | 1–2       |
| Settings    | Export and import data; later Steam import     | 1, 3      |

## Main flow

1. Enter available time and mood.
2. Get up to 3 suggestions with reasons.
3. Start one (status becomes playing) or say "Not tonight".

## Prototype question

What should the main screen look like? Three variants are compared on a throwaway
branch (`prototype/main-screen`):

- **A, Tonight:** picking comes first; the library is secondary.
- **B, Library:** a filterable list comes first; picking sits beside it.
- **C, Board:** one column per status; picking highlights cards.

The winner gets rebuilt properly, with tests, on a `feat/` branch.

## Verdict

Not decided yet.
