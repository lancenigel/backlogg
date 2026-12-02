import Link from "next/link";

const LINKS = [
  { href: "/", label: "Pick" },
  { href: "/library", label: "Library" },
] as const;

export function SiteHeader({ current }: { current: "/" | "/library" }) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3 dark:border-zinc-800">
      <h1 className="text-xl font-semibold tracking-tight">backlogg</h1>
      <nav className="flex gap-1 text-sm">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current === link.href ? "page" : undefined}
            className="rounded-lg px-3 py-2 aria-[current=page]:bg-zinc-200 aria-[current=page]:font-medium dark:aria-[current=page]:bg-zinc-800"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
