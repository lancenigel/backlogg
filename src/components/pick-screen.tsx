"use client";

import Link from "next/link";
import { useState } from "react";
import { type Mood, MOODS, type Status, updateGame } from "@/lib/games";
import { updateLibrary, useLibrary } from "@/lib/library-store";
import { type Suggestion, suggest, TIMES } from "@/lib/pick";
import { primary, quiet } from "./styles";

export function PickScreen() {
  const library = useLibrary();
  const [minutes, setMinutes] = useState(60);
  const [mood, setMood] = useState<Mood | "any">("any");
  const [skipped, setSkipped] = useState<number[]>([]);

  if (!library) return <p className="p-5 text-sm">Loading…</p>;

  const { games, error } = library;
  const suggestions = suggest(games, { minutes, mood, skipped });
  const [top, ...rest] = suggestions;
  const skip = (id: number) => setSkipped((all) => [...all, id]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-5 py-10">
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {games.length === 0 ? (
        <section className="flex flex-col items-center gap-4 py-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Start with your library
          </h2>
          <p className="text-zinc-500">
            Add a few games and backlogg will pick one for you.
          </p>
          <Link href="/library" className={primary}>
            Add games
          </Link>
        </section>
      ) : (
        <>
          <section className="flex flex-col items-center gap-5 text-center">
            <h2 className="text-4xl font-semibold tracking-tight">
              What do you feel like tonight?
            </h2>
            <ChipRow label="Time available">
              {TIMES.map((time) => (
                <Chip
                  key={time.minutes}
                  active={minutes === time.minutes}
                  onClick={() => setMinutes(time.minutes)}
                >
                  {time.label}
                </Chip>
              ))}
            </ChipRow>
            <ChipRow label="Mood">
              {(["any", ...MOODS] as const).map((option) => (
                <Chip
                  key={option}
                  active={mood === option}
                  onClick={() => setMood(option)}
                >
                  <span className="capitalize">{option}</span>
                </Chip>
              ))}
            </ChipRow>
          </section>

          {top ? (
            <section aria-label="Suggestions" className="flex flex-col gap-3">
              <TopPick suggestion={top} onSkip={skip} />
              {rest.map((suggestion) => (
                <BackupPick
                  key={suggestion.game.id}
                  suggestion={suggestion}
                  onSkip={skip}
                />
              ))}
            </section>
          ) : (
            <p className="text-center">
              Nothing fits. Try more time or another mood
              {mood !== "any" && (
                <>
                  , or{" "}
                  <Link href="/library" className="underline">
                    tag your games
                  </Link>
                </>
              )}
              .
            </p>
          )}

          {skipped.length > 0 && (
            <button
              type="button"
              className="self-center text-sm underline"
              onClick={() => setSkipped([])}
            >
              Bring back {skipped.length} skipped
            </button>
          )}
        </>
      )}
    </div>
  );
}

function setStatus(id: number, status: Status) {
  updateLibrary((games) => updateGame(games, id, { status }));
}

type PickProps = { suggestion: Suggestion; onSkip: (id: number) => void };

function TopPick({ suggestion: { game, reasons }, onSkip }: PickProps) {
  const started = game.status === "playing";

  return (
    <article className="rounded-3xl bg-linear-to-br from-indigo-600 to-fuchsia-600 p-8 text-white">
      <p className="text-sm opacity-80">
        {started ? "Keep going" : "Play this"}
      </p>
      <h3 className="mt-1 text-3xl font-semibold wrap-break-word">
        {game.title}
      </h3>
      <ul className="mt-3 list-inside list-disc text-sm opacity-90">
        {reasons.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700"
          onClick={() => setStatus(game.id, started ? "finished" : "playing")}
        >
          {started ? "Mark finished" : "Start playing"}
        </button>
        <button
          type="button"
          className="rounded-lg border border-white/50 px-4 py-2 text-sm font-medium"
          onClick={() => onSkip(game.id)}
        >
          Not tonight
        </button>
      </div>
    </article>
  );
}

function BackupPick({ suggestion: { game, reasons }, onSkip }: PickProps) {
  return (
    <article className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
      <div className="min-w-0 flex-1 basis-48">
        <h3 className="font-medium wrap-break-word">{game.title}</h3>
        <p className="text-sm text-zinc-500">{reasons.join(" · ")}</p>
      </div>
      <div className="flex gap-2">
        {game.status === "backlog" && (
          <button
            type="button"
            className={quiet}
            onClick={() => setStatus(game.id, "playing")}
          >
            Start
          </button>
        )}
        <button type="button" className={quiet} onClick={() => onSkip(game.id)}>
          Not tonight
        </button>
      </div>
    </article>
  );
}

function ChipRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap justify-center gap-2"
    >
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="rounded-full border border-zinc-300 px-4 py-2 text-sm aria-pressed:border-indigo-600 aria-pressed:bg-indigo-600 aria-pressed:text-white dark:border-zinc-700"
    >
      {children}
    </button>
  );
}
