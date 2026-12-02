import type { Metadata } from "next";
import { LibraryScreen } from "@/components/library-screen";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Library · backlogg",
};

export default function LibraryPage() {
  return (
    <main className="flex w-full flex-1 flex-col font-sans">
      <SiteHeader current="/library" />
      <LibraryScreen />
    </main>
  );
}
