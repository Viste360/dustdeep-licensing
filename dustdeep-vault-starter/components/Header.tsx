import { AudioLines } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900/80 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-2 no-underline hover:no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-800 bg-zinc-900/60">
            <AudioLines className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Dustdeep Vault</p>
            <p className="text-xs text-zinc-400">Frictionless music licensing</p>
          </div>
        </a>
        <nav className="flex items-center gap-4 text-sm">
          <a href="/catalog" className="no-underline text-zinc-300 hover:text-white">Catalog</a>
          <a href="/license" className="no-underline text-zinc-300 hover:text-white">Licenses</a>
          <a href="/contact" className="no-underline text-zinc-300 hover:text-white">Contact</a>
        </nav>
      </div>
    </header>
  );
}
