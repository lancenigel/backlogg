import {
  type Game,
  MOODS,
  type Status,
  STATUSES,
  updateGame,
} from "@/lib/games";
import { updateLibrary } from "@/lib/library-store";
import { TIMES } from "@/lib/pick";
import { field } from "./styles";

function change(id: number, patch: Partial<Omit<Game, "id">>) {
  updateLibrary((games) => updateGame(games, id, patch));
}

export function LibraryRow({ game }: { game: Game }) {
  const sittings = TIMES.some((time) => time.minutes === game.session)
    ? TIMES
    : [...TIMES, { minutes: game.session, sitting: `${game.session} min` }];

  return (
    <li className="flex flex-col gap-1 py-2 text-sm">
      <div className="flex items-center gap-3">
        <span className="min-w-0 flex-1 font-medium wrap-break-word">
          {game.title}
        </span>
        <span className="text-zinc-500 tabular-nums">{game.hours} h</span>
        <select
          value={game.status}
          aria-label={`Status of ${game.title}`}
          onChange={(event) =>
            change(game.id, { status: event.target.value as Status })
          }
          className={`${field} py-1`}
        >
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
      <details>
        <summary className="cursor-pointer text-zinc-500">
          {game.moods.length > 0 ? game.moods.join(", ") : "No mood yet"} ·{" "}
          {game.session} min sitting
        </summary>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-2">
          <fieldset className="flex flex-wrap gap-3 capitalize">
            <legend className="sr-only">Moods of {game.title}</legend>
            {MOODS.map((mood) => (
              <label key={mood} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={game.moods.includes(mood)}
                  onChange={(event) =>
                    change(game.id, {
                      moods: MOODS.filter((option) =>
                        option === mood
                          ? event.target.checked
                          : game.moods.includes(option),
                      ),
                    })
                  }
                />
                {mood}
              </label>
            ))}
          </fieldset>
          <label className="flex items-center gap-2">
            Shortest sitting
            <select
              value={game.session}
              aria-label={`Shortest sitting for ${game.title}`}
              onChange={(event) =>
                change(game.id, { session: Number(event.target.value) })
              }
              className={`${field} py-1`}
            >
              {sittings.map((time) => (
                <option key={time.minutes} value={time.minutes}>
                  {time.sitting}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
    </li>
  );
}
