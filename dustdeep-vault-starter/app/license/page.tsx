import { Card } from "@/components/Card";

export default function LicensePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Licenses</h1>
      <p className="mt-2 text-zinc-400">
        Starter terms for frictionless licensing. Keep them simple. Upgrade later with legal review.
      </p>

      <div className="mt-6 grid gap-4">
        <Card>
          <h2 className="text-lg font-semibold">Creator License</h2>
          <p className="mt-2 text-sm text-zinc-400">
            For creators publishing on YouTube/TikTok/Instagram. Monetized channels OK.
          </p>
          <ul className="mt-3 text-sm text-zinc-400 space-y-1">
            <li>• Single channel / brand</li>
            <li>• Worldwide, perpetual for the specific production</li>
            <li>• No resale / redistribution of audio</li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Commercial License</h2>
          <p className="mt-2 text-sm text-zinc-400">
            For businesses (ads, product demos, apps, websites).
          </p>
          <ul className="mt-3 text-sm text-zinc-400 space-y-1">
            <li>• One brand</li>
            <li>• Paid media allowed</li>
            <li>• No claiming ownership</li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Agency License</h2>
          <p className="mt-2 text-sm text-zinc-400">
            For agencies producing work for clients. Multiple deliverables.
          </p>
          <ul className="mt-3 text-sm text-zinc-400 space-y-1">
            <li>• Client usage covered</li>
            <li>• Priority support</li>
            <li>• Custom terms available</li>
          </ul>
        </Card>

        <p className="text-xs text-zinc-500">
          Licensing education note: sync usage typically involves both master and composition rights. Keep ownership centralized under your umbrella entity for clarity. citeturn0search18
        </p>
      </div>
    </main>
  );
}
