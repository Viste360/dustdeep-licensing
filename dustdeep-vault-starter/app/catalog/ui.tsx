"use client";

import { useMemo, useState } from "react";
import type { Track } from "@/lib/catalog";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { Search } from "lucide-react";

export default function CatalogClient({ initialQuery, initialTracks }: { initialQuery: string; initialTracks: Track[] }) {
  const [q, setQ] = useState(initialQuery);
  const tracks = useMemo(() => initialTracks, [initialTracks]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Catalog</h1>
          <p className="mt-2 text-zinc-400">Search by mood, genre, tag, title — license in seconds.</p>
        </div>
        <form className="w-full sm:w-[420px]" action="/catalog" method="GET">
          <div className="flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/40 px-3 py-2">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search: lofi, tension, corporate, study..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"
            />
          </div>
        </form>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {tracks.map(t => (
          <a key={t.id} href={`/track/${t.id}`} className="no-underline">
            <Card className="hover:bg-zinc-900/20 transition">
              <div className="flex items-baseline justify-between">
                <p className="text-lg font-medium">{t.title}</p>
                <p className="text-xs text-zinc-500">{t.id} • {t.bpm} BPM • {t.duration}</p>
              </div>
              <p className="mt-2 text-sm text-zinc-400 line-clamp-2">{t.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.moods.map(m => <Badge key={m}>{m}</Badge>)}
                {t.genres.map(g => <Badge key={g}>{g}</Badge>)}
              </div>
              <p className="mt-4 text-xs text-zinc-500">Click to preview & license</p>
            </Card>
          </a>
        ))}
      </div>
    </main>
  );
}
