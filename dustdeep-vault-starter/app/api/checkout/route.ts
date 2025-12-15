import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { getTrack } from "@/lib/catalog";

const schema = z.object({
  trackId: z.string().min(1),
  tier: z.enum(["creator","commercial","agency"]),
});

const PRICES = {
  creator: 29,
  commercial: 99,
  agency: 299,
} as const;

export async function POST(req: Request) {
  const form = await req.formData();
  const parsed = schema.safeParse({
    trackId: String(form.get("trackId") ?? ""),
    tier: String(form.get("tier") ?? ""),
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const track = getTrack(parsed.data.trackId);
  if (!track) return NextResponse.json({ error: "Track not found" }, { status: 404 });

  const secret = process.env.STRIPE_SECRET_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  if (!secret) {
    // Developer-friendly error
    return NextResponse.json({ error: "Missing STRIPE_SECRET_KEY" }, { status: 500 });
  }

  const stripe = new Stripe(secret);

  const tier = parsed.data.tier;
  const amount = PRICES[tier];

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{
      price_data: {
        currency: "eur",
        product_data: {
          name: `${track.title} — ${tier} license`,
          description: `Track ID: ${track.id}`,
        },
        unit_amount: amount * 100,
      },
      quantity: 1,
    }],
    metadata: {
      trackId: track.id,
      tier,
    },
    success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/track/${track.id}`,
  });

  return NextResponse.redirect(session.url!, { status: 303 });
}
