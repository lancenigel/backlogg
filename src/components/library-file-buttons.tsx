import { useRef, useState } from "react";
import { type Game, parseLibrary, serializeLibrary } from "@/lib/games";
import { updateLibrary } from "@/lib/library-store";
import { quiet } from "./styles";

export function LibraryFileButtons({ games }: { games: Game[] }) {
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  function exportFile() {
    const url = URL.createObjectURL(
      new Blob([serializeLibrary(games)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "backlogg-library.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importFile(file: File) {
    try {
      const imported = parseLibrary(await file.text());
      if (
        games.length > 0 &&
        !window.confirm(
          `Replace your ${games.length} games with ${imported.length} from this file?`,
        )
      ) {
        return;
      }
      updateLibrary(() => imported);
      setMessage(`Imported ${imported.length} games.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Import failed.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={quiet}
        onClick={exportFile}
        disabled={games.length === 0}
      >
        Export
      </button>
      <button
        type="button"
        className={quiet}
        onClick={() => input.current?.click()}
      >
        Import
      </button>
      <input
        ref={input}
        type="file"
        accept="application/json,.json"
        aria-label="Library file to import"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Cleared so that choosing the same file again still fires.
          event.target.value = "";
          if (file) void importFile(file);
        }}
      />
      <p role="status" className="text-sm text-zinc-500">
        {message}
      </p>
    </div>
  );
}
