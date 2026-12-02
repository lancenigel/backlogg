import { expect, test } from "vitest";
import type { Game } from "./games";
import { type Request, suggest } from "./pick";

const game = (id: number, patch: Partial<Game> = {}): Game => ({
  id,
  title: `Game ${id}`,
  hours: 20,
  session: 60,
  moods: [],
  status: "backlog",
  ...patch,
});

const ids = (games: Game[], request: Partial<Request> = {}) =>
  suggest(games, { minutes: 60, mood: "any", skipped: [], ...request }).map(
    (s) => s.game.id,
  );

test("leaves out finished and dropped games", () => {
  expect(
    ids([game(1, { status: "finished" }), game(2, { status: "dropped" })]),
  ).toEqual([]);
});

test("leaves out games that need a longer sitting", () => {
  expect(ids([game(1, { session: 120 }), game(2, { session: 60 })])).toEqual([
    2,
  ]);
});

test("keeps only games matching the chosen mood", () => {
  const games = [game(1), game(2, { moods: ["chill", "story"] })];

  expect(ids(games, { mood: "story" })).toEqual([2]);
});

test("puts started games first, then the shortest, up to three", () => {
  const games = [
    game(1, { hours: 30 }),
    game(2, { hours: 5 }),
    game(3, { hours: 50, status: "playing" }),
    game(4, { hours: 10 }),
  ];

  expect(ids(games)).toEqual([3, 2, 4]);
});

test("offers the next game when one is skipped", () => {
  expect(ids([game(1), game(2)], { skipped: [1] })).toEqual([2]);
});

test("explains each pick", () => {
  const [first] = suggest([game(1, { hours: 4, moods: ["chill"] })], {
    minutes: 60,
    mood: "chill",
    skipped: [],
  });

  expect(first.reasons).toEqual([
    "Worth playing in a 60-minute sitting",
    "Matches your chill mood",
    "Only 4 h to finish",
  ]);
});
