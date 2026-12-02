"use client";

import { useState } from "react";
import {
  listGames,
  type SortKey,
  type Status,
  STATUSES,
  updateGame,
} from "@/lib/games";
import { updateLibrary, useLibrary } from "@/lib/library-store";
import { AddGameForm } from "./add-game-form";
import { LibraryFileButtons } from "./library-file-buttons";
import { field } from "./styles";

export function LibraryScreen() {
  const library = useLibrary();
  const [status, setStatus] = useState<Status | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("title");

  if (!library) return <p className="p-5 text-sm">Loading…</p>;

  const { games, error } = library;
  const rows = listGames(games, { status, query, sort });

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 px-5 py-6 lg:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="flex gap-1 overflow-x-auto lg:flex-col">
        {(["all", ...STATUSES] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={status === option}
            onClick={() => setStatus(option)}
            className="flex justify-between gap-3 rounded-lg px-3 py-2 text-sm capitalize aria-pressed:bg-zinc-200 aria-pressed:font-medium dark:aria-pressed:bg-zinc-800"
          >
            {option}
            <span className="text-zinc-500">
              {listGames(games, { status: option, query: "", sort }).length}
            </span>
          </button>
        ))}
      </div>

      <section className="flex min-w-0 flex-col gap-3">
        <h2 className="sr-only">Library</h2>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <AddGameForm />
        <div className="flex flex-wrap gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search your library"
            aria-label="Search your library"
            className={`${field} min-w-0 flex-1`}
          />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            aria-label="Sort by"
            className={field}
          >
            <option value="title">By title</option>
            <option value="hours">By hours</option>
          </select>
        </div>

        {rows.length === 0 ? (
          <p className="py-6 text-sm text-zinc-500">
            {games.length === 0
              ? "No games yet. Add your first one above."
              : "No games match."}
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((game) => (
              <li
                key={game.id}
                className="flex items-center gap-3 py-2 text-sm"
              >
                <span className="min-w-0 flex-1 font-medium wrap-break-word">
                  {game.title}
                </span>
                <span className="text-zinc-500 tabular-nums">
                  {game.hours} h
                </span>
                <select
                  value={game.status}
                  aria-label={`Status of ${game.title}`}
                  onChange={(event) =>
                    updateLibrary((all) =>
                      updateGame(all, game.id, {
                        status: event.target.value as Status,
                      }),
                    )
                  }
                  className={`${field} py-1`}
                >
                  {STATUSES.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
        )}

        <LibraryFileButtons games={games} />
        <p className="text-xs text-zinc-500">
          Games are saved in this browser only. Export to keep a backup.
        </p>
      </section>
    </div>
  );
}
