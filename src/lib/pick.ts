import type { Game, Mood } from "./games";

export const TIMES = [
  { minutes: 30, label: "30 min", sitting: "30 min" },
  { minutes: 60, label: "1 hour", sitting: "1 hour" },
  { minutes: 120, label: "2 hours", sitting: "2 hours" },
  { minutes: 240, label: "All evening", sitting: "4 hours" },
];

/** Games this short get "quick to finish" as a reason. */
const SHORT_GAME_HOURS = 8;
const MAX_SUGGESTIONS = 3;

export type Request = {
  minutes: number;
  mood: Mood | "any";
  skipped: number[];
};

export type Suggestion = { game: Game; reasons: string[] };

/**
 * Unfinished games that fit the time and mood. Games already started come
 * first, then the quickest to finish.
 */
export function suggest(games: Game[], request: Request): Suggestion[] {
  const { minutes, mood, skipped } = request;

  return games
    .filter(
      (game) =>
        (game.status === "backlog" || game.status === "playing") &&
        !skipped.includes(game.id) &&
        game.session <= minutes &&
        (mood === "any" || game.moods.includes(mood)),
    )
    .sort(
      (a, b) =>
        Number(b.status === "playing") - Number(a.status === "playing") ||
        a.hours - b.hours ||
        a.title.localeCompare(b.title),
    )
    .slice(0, MAX_SUGGESTIONS)
    .map((game) => ({ game, reasons: reasonsFor(game, mood) }));
}

function reasonsFor(game: Game, mood: Request["mood"]): string[] {
  const reasons = [`Worth playing in a ${game.session}-minute sitting`];
  if (game.status === "playing") reasons.unshift("You already started it");
  if (mood !== "any") reasons.push(`Matches your ${mood} mood`);
  if (game.hours <= SHORT_GAME_HOURS) {
    reasons.push(`Only ${game.hours} h to finish`);
  }
  return reasons;
}
