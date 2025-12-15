import { ArrowRight, ShieldCheck, Zap, Music2 } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { getTracks } from "@/lib/catalog";

export default function Home() {
  const tracks = getTracks().slice(0, 3);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge>Royalty-free • Clear terms • Instant download</Badge>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Music licensing that just works.
            </h1>
            <p className="mt-4 text-lg text-zinc-300">
              Curated instrumentals built for creators, agencies, and indie studios. License in seconds. Download WAV + license PDF instantly.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/catalog">Browse catalog <ArrowRight className="ml-2 inline h-4 w-4" /></Button>
              <a className="text-sm text-zinc-400 no-underline hover:underline" href="/license">See license terms</a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Card>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <p className="font-medium">Fast</p>
                </div>
                <p className="mt-2 text-sm text-zinc-400">One-click checkout. No email ping‑pong.</p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  <p className="font-medium">Clear</p>
                </div>
                <p className="mt-2 text-sm text-zinc-400">Simple tiers for creators → agencies.</p>
              </Card>
              <Card>
                <div className="flex items-center gap-2">
                  <Music2 className="h-4 w-4" />
                  <p className="font-medium">Built to loop</p>
                </div>
                <p className="mt-2 text-sm text-zinc-400">Short-form friendly, edit-friendly tracks.</p>
              </Card>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/40 p-6">
            <p className="text-sm text-zinc-400">Featured drops</p>
            <div className="mt-4 grid gap-3">
              {tracks.map(t => (
                <a key={t.id} href={`/track/${t.id}`} className="no-underline">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4 hover:bg-zinc-900/20 transition">
                    <div className="flex items-baseline justify-between">
                      <p className="font-medium">{t.title}</p>
                      <p className="text-xs text-zinc-500">{t.bpm} BPM • {t.duration}</p>
                    </div>
                    <p className="mt-1 text-sm text-zinc-400 line-clamp-2">{t.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.moods.slice(0,3).map(m => <Badge key={m}>{m}</Badge>)}
                      {t.genres.slice(0,2).map(g => <Badge key={g}>{g}</Badge>)}
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-5">
              <Button href="/catalog" className="w-full">Open full catalog</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900/80">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Start small. Scale forever.</h2>
          <p className="mt-2 text-zinc-400 max-w-3xl">
            This starter site is designed to grow into a catalog machine: drop tracks weekly, tag them once, and let search + collections do the selling.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Card>
              <p className="font-medium">Collections win</p>
              <p className="mt-2 text-sm text-zinc-400">Lo‑fi study, tech corporate, dark tension, cinematic underscore.</p>
            </Card>
            <Card>
              <p className="font-medium">Quality control</p>
              <p className="mt-2 text-sm text-zinc-400">AI speed + your mastering = consistent “library-grade” output.</p>
            </Card>
            <Card>
              <p className="font-medium">Low effort ops</p>
              <p className="mt-2 text-sm text-zinc-400">No accounts, no subscriptions, just licensing + downloads.</p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
