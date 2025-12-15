"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import type { Track } from "@/lib/catalog";
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";

type Tier = "creator" | "commercial" | "agency";

const TIERS: { id: Tier; name: string; price: number; bullets: string[] }[] = [
  { id: "creator", name: "Creator", price: 29, bullets: ["YouTube/TikTok/IG videos", "Monetized channels OK", "1 channel / 1 brand"] },
  { id: "commercial", name: "Commercial", price: 99, bullets: ["Ads, SaaS, promos", "Web + social + internal", "1 brand"] },
  { id: "agency", name: "Agency", price: 299, bullets: ["Client work & campaigns", "Multiple deliverables", "Priority support"] },
];

export function LicenseModal({ track, open, onClose }: { track: Track; open: boolean; onClose: () => void }) {
  const [tier, setTier] = useState<Tier>("creator");
  const selected = useMemo(() => TIERS.find(t => t.id === tier)!, [tier]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="absolute inset-x-0 top-10 mx-auto w-[95%] max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-zinc-400">License track</p>
            <h2 className="text-lg font-semibold">{track.title}</h2>
            <p className="text-sm text-zinc-400">{track.id} • {track.bpm} BPM • {track.duration}</p>
          </div>
          <button
            onClick={onClose}
            className="h-10 w-10 rounded-xl border border-zinc-800 bg-zinc-900/60 grid place-items-center hover:bg-zinc-900"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {TIERS.map(t => (
            <button
              key={t.id}
              onClick={() => setTier(t.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition",
                tier === t.id ? "border-zinc-100 bg-zinc-900/50" : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900/30"
              )}
            >
              <div className="flex items-baseline justify-between">
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-zinc-200">€{t.price}</p>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-zinc-400">
                {t.bullets.map(b => <li key={b}>• {b}</li>)}
              </ul>
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4">
          <p className="text-sm font-medium">What happens after payment</p>
          <ol className="mt-2 space-y-1 text-sm text-zinc-400">
            <li>1) You pay securely via Stripe Checkout</li>
            <li>2) You instantly download the WAV + license PDF</li>
            <li>3) You can request stems if available</li>
          </ol>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-400">
            Selected: <span className="text-zinc-100 font-medium">{selected.name}</span> • €{selected.price}
          </p>
          <form action="/api/checkout" method="POST">
            <input type="hidden" name="trackId" value={track.id} />
            <input type="hidden" name="tier" value={tier} />
            <Button className="w-full sm:w-auto">License & Download</Button>
          </form>
        </div>

        <p className="mt-4 text-xs text-zinc-500">
          Note: This starter site provides clear, simple licenses. Consult counsel to tailor terms for your jurisdiction and risk tolerance.
        </p>
      </div>
    </div>
  );
}
