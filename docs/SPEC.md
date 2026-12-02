# Spec

## Problem / who it's for

People who own more video games than they play. Tracking apps help them record a
backlog; backlogg helps them shrink it by answering "what do I play next?" based on
the time and mood they have right now. It should be useful even for one person.

## Core features (MVP)

### Milestone 1: track games (stored in the browser, no accounts)

1. Add a game by title and estimated hours (S)
2. Set its status (backlog, playing, finished or dropped), edit it or delete it (S)
3. List, filter and sort games (S)
4. Export and import data as a file (S)

### Milestone 2: decide what to play

5. Tag games by mood and session length (S)
6. "Pick for me": enter available time and mood, get 3 suggestions with reasons (M)
7. "Not tonight" skips a suggestion (S)

### Milestone 3: less typing

8. Search a game database such as IGDB for cover art and details (M)
9. Import a Steam library (needs an API key and visible game details) (M)

### Later

Accounts and sync, progress stats, sharing a list with friends.

## Non-goals

Reviews, social feeds, a mobile app, and stores other than Steam in the first version.

## Done criteria

A user can add 20 games, ask for something to play in an hour, and start one of the
suggestions.

## Open questions

- Which main-screen layout? (See docs/UI-PLAN.md.)
- The name is very close to Backloggd; reconsider before a public launch.
- Where does IGDB/Steam data go once a server is involved (Milestone 3)?
