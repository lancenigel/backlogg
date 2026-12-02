"use client";

import { useSyncExternalStore } from "react";
import { type Game, parseLibrary, serializeLibrary } from "./games";

export const STORAGE_KEY = "backlogg.library";
/** Where unreadable saved data is copied before anything overwrites it. */
export const RECOVERY_KEY = "backlogg.library.unreadable";

export type Library = { games: Game[]; error: string | null };

const listeners = new Set<() => void>();
let saveError: string | null = null;
let cache: { raw: string | null; saveError: string | null; value: Library };

function read(): { raw: string | null; value: Library } {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
    const games = raw === null ? [] : parseLibrary(raw);
    return { raw, value: { games, error: saveError } };
  } catch {
    return {
      raw,
      value: {
        games: [],
        error:
          raw === null
            ? "Your browser is blocking storage, so games cannot be saved."
            : "Your saved library could not be read. A copy is kept if you add or import games.",
      },
    };
  }
}

function getSnapshot(): Library {
  const next = read();
  // useSyncExternalStore needs the same object until the data really changes.
  if (!cache || cache.raw !== next.raw || cache.saveError !== saveError) {
    cache = { raw: next.raw, saveError, value: next.value };
  }
  return cache.value;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function updateLibrary(change: (games: Game[]) => Game[]) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    let games: Game[] = [];
    if (raw !== null) {
      try {
        games = parseLibrary(raw);
      } catch {
        window.localStorage.setItem(RECOVERY_KEY, raw);
      }
    }
    window.localStorage.setItem(STORAGE_KEY, serializeLibrary(change(games)));
    saveError = null;
  } catch {
    saveError = "Your last change could not be saved.";
  }
  listeners.forEach((listener) => listener());
}

/** `null` until the browser has loaded the saved library. */
export function useLibrary(): Library | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
