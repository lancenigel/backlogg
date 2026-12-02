import { PickScreen } from "@/components/pick-screen";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col font-sans">
      <SiteHeader current="/" />
      <PickScreen />
    </main>
  );
}
