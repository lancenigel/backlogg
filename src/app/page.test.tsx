import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { type Game, parseLibrary, serializeLibrary } from "@/lib/games";
import { STORAGE_KEY } from "@/lib/library-store";
import Home from "./page";

const game = (id: number, title: string, hours: number): Game => ({
  id,
  title,
  hours,
  session: 60,
  moods: [],
  status: "backlog",
});

function save(...games: Game[]) {
  window.localStorage.setItem(STORAGE_KEY, serializeLibrary(games));
}

const topPick = () =>
  screen.getAllByRole("heading", { level: 3 })[0].textContent;

test("asks for games when the library is empty", () => {
  render(<Home />);

  expect(screen.getByRole("link", { name: "Add games" })).toBeDefined();
});

test("starting the top pick saves it as playing", () => {
  save(game(1, "Celeste", 8));
  render(<Home />);

  fireEvent.click(screen.getByRole("button", { name: "Start playing" }));

  const saved = parseLibrary(window.localStorage.getItem(STORAGE_KEY)!);
  expect(saved[0].status).toBe("playing");
  expect(screen.getByRole("button", { name: "Mark finished" })).toBeDefined();
});

test("Not tonight moves on to the next game and can be undone", () => {
  save(game(1, "Celeste", 8), game(2, "Hades", 22));
  render(<Home />);
  expect(topPick()).toBe("Celeste");

  fireEvent.click(screen.getAllByRole("button", { name: "Not tonight" })[0]);
  expect(topPick()).toBe("Hades");

  fireEvent.click(screen.getByRole("button", { name: "Bring back 1 skipped" }));
  expect(topPick()).toBe("Celeste");
});
