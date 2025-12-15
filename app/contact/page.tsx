import { Card } from "@/components/Card";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-2 text-zinc-400">
        For exclusives, custom packs, or agency onboarding.
      </p>

      <div className="mt-6 grid gap-4">
        <Card>
          <p className="text-sm text-zinc-400">Email</p>
          <p className="mt-2 text-lg font-semibold">licensing@yourdomain.com</p>
          <p className="mt-2 text-sm text-zinc-400">
            Include: intended usage, territory, duration, budget, and deadline.
          </p>
        </Card>

        <Card>
          <p className="text-sm font-medium">Fast onboarding checklist</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-400">
            <li>• Tell us your mood/genre needs</li>
            <li>• We send a short curated pack</li>
            <li>• One invoice, clear license</li>
          </ul>
        </Card>
      </div>
    </main>
  );
}
