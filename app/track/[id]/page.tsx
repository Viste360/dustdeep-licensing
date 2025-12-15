import { notFound } from "next/navigation";
import { getTrack } from "@/lib/catalog";
import { Badge } from "@/components/Badge";
import { Player } from "@/components/Player";
import TrackClient from "./ui";

export default function TrackPage({ params }: { params: { id: string } }) {
  const track = getTrack(params.id);
  if (!track) return notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950/40 p-6">
          <p className="text-xs text-zinc-500">Track</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{track.title}</h1>
          <p className="mt-2 text-zinc-400">{track.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {track.moods.map(m => <Badge key={m}>{m}</Badge>)}
            {track.genres.map(g => <Badge key={g}>{g}</Badge>)}
            {track.stems ? <Badge>stems available</Badge> : <Badge>stems: no</Badge>}
          </div>

          <div className="mt-6">
            <Player src={track.previewUrl} />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3 text-sm text-zinc-400">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
              <p className="text-xs text-zinc-500">BPM</p>
              <p className="mt-1 text-zinc-100 font-medium">{track.bpm}</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
              <p className="text-xs text-zinc-500">Duration</p>
              <p className="mt-1 text-zinc-100 font-medium">{track.duration}</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
              <p className="text-xs text-zinc-500">Track ID</p>
              <p className="mt-1 text-zinc-100 font-medium">{track.id}</p>
            </div>
          </div>

          <p className="mt-6 text-xs text-zinc-500">
            Tip: Put your strongest moods first (lofi, tension, corporate, cinematic). Buyers search by mood.
          </p>
        </div>

        <TrackClient track={track} />
      </div>
    </main>
  );
}
