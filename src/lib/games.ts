export const STATUSES = ["backlog", "playing", "finished", "dropped"] as const;
export type Status = (typeof STATUSES)[number];

export const MOODS = ["chill", "challenge", "story"] as const;
export type Mood = (typeof MOODS)[number];

export type Game = {
  id: number;
  title: string;
  hours: number;
  /** Shortest worthwhile sitting, in minutes. */
  session: number;
  moods: Mood[];
  status: Status;
};

export type SortKey = "title" | "hours";

const DEFAULT_SESSION = 60;
const FILE_VERSION = 1;

export function addGame(
  games: Game[],
  input: { title: string; hours: number },
): Game[] {
  const title = input.title.trim();
  if (!title || !isPositive(input.hours)) return games;

  return [
    ...games,
    {
      id: nextId(games),
      title,
      hours: input.hours,
      session: DEFAULT_SESSION,
      moods: [],
      status: "backlog",
    },
  ];
}

export function updateGame(
  games: Game[],
  id: number,
  patch: Partial<Omit<Game, "id">>,
): Game[] {
  return games.map((game) => (game.id === id ? { ...game, ...patch } : game));
}

/** Changes a game's title and hours. Invalid input leaves the library as it is. */
export function editGame(
  games: Game[],
  id: number,
  input: { title: string; hours: number },
): Game[] {
  const title = input.title.trim();
  if (!title || !isPositive(input.hours)) return games;

  return updateGame(games, id, { title, hours: input.hours });
}

export function removeGame(games: Game[], id: number): Game[] {
  return games.filter((game) => game.id !== id);
}

export function listGames(
  games: Game[],
  options: { status: Status | "all"; query: string; sort: SortKey },
): Game[] {
  const query = options.query.trim().toLowerCase();

  return games
    .filter(
      (game) => options.status === "all" || game.status === options.status,
    )
    .filter((game) => game.title.toLowerCase().includes(query))
    .sort((a, b) =>
      options.sort === "hours"
        ? a.hours - b.hours || a.title.localeCompare(b.title)
        : a.title.localeCompare(b.title),
    );
}

export function serializeLibrary(games: Game[]): string {
  return JSON.stringify({ version: FILE_VERSION, games }, null, 2);
}

/** Reads an exported library. Throws if anything in it is not usable. */
export function parseLibrary(text: string): Game[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("This is not a JSON file.");
  }

  if (
    !isObject(data) ||
    data.version !== FILE_VERSION ||
    !Array.isArray(data.games)
  ) {
    throw new Error("This is not a backlogg library file.");
  }

  const games: unknown[] = data.games;
  if (!games.every(isGame)) {
    throw new Error("Some games in this file are incomplete or invalid.");
  }
  if (new Set(games.map((game) => game.id)).size !== games.length) {
    throw new Error("Some games in this file share the same id.");
  }
  return games;
}

/**
 * Time-based so that a deleted game's id is not handed to the next new game,
 * which would otherwise inherit anything still remembered about the old one.
 */
function nextId(games: Game[]): number {
  return games.reduce((id, game) => Math.max(id, game.id + 1), Date.now());
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPositive(value: unknown): boolean {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isGame(value: unknown): value is Game {
  return (
    isObject(value) &&
    Number.isInteger(value.id) &&
    typeof value.title === "string" &&
    value.title.trim() !== "" &&
    isPositive(value.hours) &&
    isPositive(value.session) &&
    Array.isArray(value.moods) &&
    value.moods.every((mood) => (MOODS as readonly unknown[]).includes(mood)) &&
    (STATUSES as readonly unknown[]).includes(value.status)
  );
}
