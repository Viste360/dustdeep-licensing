import { Card } from "@/components/Card";

export default function Success({ searchParams }: { searchParams: { session_id?: string } }) {
  const id = searchParams?.session_id;
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Payment received ✅</h1>
      <p className="mt-2 text-zinc-400">
        This starter site confirms payment. Next step: enable a webhook to auto-generate download links + license PDFs.
      </p>

      <div className="mt-6 grid gap-4">
        <Card>
          <p className="text-sm text-zinc-400">Session ID</p>
          <p className="mt-2 font-mono text-sm text-zinc-200 break-all">{id ?? "—"}</p>
        </Card>

        <Card>
          <p className="text-sm font-medium">Enable instant delivery</p>
          <ol className="mt-2 space-y-1 text-sm text-zinc-400 list-decimal list-inside">
            <li>Create a Stripe webhook for <span className="font-mono">checkout.session.completed</span></li>
            <li>Generate a signed download URL for the WAV</li>
            <li>Create a license PDF for the buyer</li>
            <li>Email both automatically</li>
          </ol>
        </Card>
      </div>
    </main>
  );
}
