import { describe, expect, test, vi } from "vitest";
import {
  addGame,
  editGame,
  type Game,
  listGames,
  parseLibrary,
  removeGame,
  serializeLibrary,
  updateGame,
} from "./games";

const game = (patch: Partial<Game>): Game => ({
  id: 1,
  title: "Hades",
  hours: 22,
  session: 60,
  moods: [],
  status: "backlog",
  ...patch,
});

describe("addGame", () => {
  test("adds a trimmed title to the backlog with a new id", () => {
    const games = addGame([game({ id: 4 })], {
      title: "  Celeste ",
      hours: 8,
    });

    expect(games[1]).toMatchObject({
      title: "Celeste",
      hours: 8,
      status: "backlog",
    });
    expect(games[1].id).toBeGreaterThan(4);
  });

  test("does not reuse the id of a deleted game", () => {
    vi.useFakeTimers({ now: 1000 });
    const first = addGame([], { title: "Hades", hours: 22 });
    vi.setSystemTime(2000);
    const second = addGame(removeGame(first, first[0].id), {
      title: "Celeste",
      hours: 8,
    });
    vi.useRealTimers();

    expect(second[0].id).not.toBe(first[0].id);
  });

  test.each([
    { title: "   ", hours: 8 },
    { title: "Celeste", hours: 0 },
    { title: "Celeste", hours: Number.NaN },
  ])("ignores invalid input %o", (input) => {
    expect(addGame([], input)).toEqual([]);
  });
});

test("updateGame changes only the chosen game", () => {
  const games = updateGame([game({ id: 1 }), game({ id: 2 })], 2, {
    status: "finished",
  });

  expect(games.map((g) => g.status)).toEqual(["backlog", "finished"]);
});

describe("editGame", () => {
  test("changes the title and hours", () => {
    const [edited] = editGame([game({})], 1, {
      title: " Hades II ",
      hours: 30,
    });

    expect(edited).toMatchObject({ title: "Hades II", hours: 30 });
  });

  test.each([
    { title: " ", hours: 30 },
    { title: "Hades II", hours: -1 },
  ])("ignores invalid input %o", (input) => {
    expect(editGame([game({})], 1, input)).toEqual([game({})]);
  });
});

test("removeGame removes only the chosen game", () => {
  const games = removeGame([game({ id: 1 }), game({ id: 2 })], 1);

  expect(games.map((g) => g.id)).toEqual([2]);
});

describe("listGames", () => {
  const games = [
    game({ id: 1, title: "Hades", hours: 22, status: "playing" }),
    game({ id: 2, title: "Celeste", hours: 8 }),
    game({ id: 3, title: "Unpacking", hours: 2 }),
  ];
  const titles = (options: Parameters<typeof listGames>[1]) =>
    listGames(games, options).map((g) => g.title);

  test("sorts by title or hours", () => {
    expect(titles({ status: "all", query: "", sort: "title" })).toEqual([
      "Celeste",
      "Hades",
      "Unpacking",
    ]);
    expect(titles({ status: "all", query: "", sort: "hours" })).toEqual([
      "Unpacking",
      "Celeste",
      "Hades",
    ]);
  });

  test("filters by status and search text", () => {
    expect(titles({ status: "playing", query: "", sort: "title" })).toEqual([
      "Hades",
    ]);
    expect(titles({ status: "all", query: "CEL", sort: "title" })).toEqual([
      "Celeste",
    ]);
  });
});

describe("export and import", () => {
  test("round-trips a library", () => {
    const games = [game({ moods: ["story"] })];

    expect(parseLibrary(serializeLibrary(games))).toEqual(games);
  });

  test.each([
    ["not json", "not a JSON file"],
    ['{"games": []}', "not a backlogg library"],
    ['{"version": 1, "games": [{"id": 1}]}', "incomplete or invalid"],
    [serializeLibrary([game({}), game({})]), "same id"],
  ])("rejects %s", (text, message) => {
    expect(() => parseLibrary(text)).toThrow(message);
  });
});
