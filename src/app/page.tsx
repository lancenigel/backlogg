import Link from "next/link";
import { primary } from "@/components/styles";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col font-sans">
      <SiteHeader current="/" />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-5 py-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Start with your library
        </h2>
        <Link href="/library" className={primary}>
          Open library
        </Link>
      </div>
    </main>
  );
}
