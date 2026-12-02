import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { parseLibrary } from "@/lib/games";
import { RECOVERY_KEY, STORAGE_KEY } from "@/lib/library-store";
import LibraryPage from "./page";

function add(title: string, hours: string) {
  fireEvent.change(screen.getByLabelText("Game title"), {
    target: { value: title },
  });
  fireEvent.change(screen.getByLabelText("Estimated hours"), {
    target: { value: hours },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add game" }));
}

test("adds a game and saves its status", () => {
  const view = render(<LibraryPage />);
  add("Celeste", "8");
  fireEvent.change(screen.getByLabelText("Status of Celeste"), {
    target: { value: "playing" },
  });

  view.unmount();
  render(<LibraryPage />);

  expect(
    screen.getByLabelText<HTMLSelectElement>("Status of Celeste").value,
  ).toBe("playing");
});

test("filters the list by status", () => {
  render(<LibraryPage />);
  add("Celeste", "8");

  fireEvent.click(screen.getByRole("button", { name: /finished/i }));

  expect(screen.queryByText("Celeste")).toBeNull();
  expect(screen.getByText("No games match.")).toBeDefined();
});

test("keeps a copy of unreadable saved data before overwriting it", () => {
  window.localStorage.setItem(STORAGE_KEY, "broken");
  render(<LibraryPage />);
  expect(screen.getByRole("alert").textContent).toContain("could not be read");

  add("Celeste", "8");

  expect(window.localStorage.getItem(RECOVERY_KEY)).toBe("broken");
  expect(screen.getByText("Celeste")).toBeDefined();
});

test("saves mood and sitting length tags", () => {
  render(<LibraryPage />);
  add("Celeste", "8");

  fireEvent.click(screen.getByLabelText("story"));
  fireEvent.change(screen.getByLabelText("Shortest sitting for Celeste"), {
    target: { value: "30" },
  });

  expect(
    parseLibrary(window.localStorage.getItem(STORAGE_KEY)!)[0],
  ).toMatchObject({ moods: ["story"], session: 30 });
});
