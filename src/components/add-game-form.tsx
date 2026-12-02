import { addGame } from "@/lib/games";
import { updateLibrary } from "@/lib/library-store";
import { field, primary } from "./styles";

export function AddGameForm() {
  return (
    <form
      className="flex flex-wrap gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        updateLibrary((games) =>
          addGame(games, {
            title: String(data.get("title")),
            hours: Number(data.get("hours")),
          }),
        );
        form.reset();
      }}
    >
      <input
        name="title"
        required
        pattern=".*\S.*"
        placeholder="Game title"
        aria-label="Game title"
        className={`${field} min-w-0 flex-1 basis-full sm:basis-0`}
      />
      <input
        name="hours"
        type="number"
        required
        min={0.5}
        step={0.5}
        placeholder="Hours"
        aria-label="Estimated hours"
        className={`${field} w-28`}
      />
      <button className={primary}>Add game</button>
    </form>
  );
}
