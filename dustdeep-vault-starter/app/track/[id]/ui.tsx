"use client";

import { useState } from "react";
import type { Track } from "@/lib/catalog";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { LicenseModal } from "@/components/LicenseModal";

export default function TrackClient({ track }: { track: Track }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm text-zinc-400">License this track</p>
        <p className="mt-2 text-lg font-semibold">Instant checkout</p>
        <p className="mt-2 text-sm text-zinc-400">
          Choose a tier, pay, download WAV + license PDF. No accounts. No delays.
        </p>
        <div className="mt-4">
          <Button className="w-full" onClick={() => setOpen(true)}>Choose license</Button>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Need custom terms or exclusivity? <a className="hover:underline" href="/contact">Contact us</a>.
        </p>
      </Card>

      <Card>
        <p className="text-sm font-medium">Delivery</p>
        <ul className="mt-2 space-y-1 text-sm text-zinc-400">
          <li>• WAV (full quality)</li>
          <li>• License PDF (signed digitally)</li>
          <li>• Stems (if available, by request)</li>
        </ul>
      </Card>

      <LicenseModal track={track} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
