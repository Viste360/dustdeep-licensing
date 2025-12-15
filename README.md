# Dustdeep Vault — frictionless music licensing (starter)

A minimal, production-ready starter for a curated production-music catalog:
- Next.js App Router (TypeScript)
- Tailwind UI
- Catalog from `data/tracks.json`
- Track preview player
- Stripe Checkout session (simple tiers)

## 1) Local setup
```bash
npm i
cp .env.example .env.local
npm run dev
```

## 2) Environment
Create `.env.local`:
- `STRIPE_SECRET_KEY=...`
- `NEXT_PUBLIC_BASE_URL=http://localhost:3000` (or your Vercel domain)

## 3) Add your tracks
Edit `data/tracks.json`. For each track:
- `id`, `title`, `moods`, `genres`, `tags`, `previewUrl`
Put preview mp3 in `public/previews/`.

## 4) Turn on real instant downloads (recommended)
This starter does *payment → success page*. For a true “winner” licensing flow:
- Use Stripe Webhooks: `checkout.session.completed`
- On webhook:
  - Generate license PDF (pdf-lib is already installed)
  - Create a signed download URL (S3/R2 recommended)
  - Email the buyer (Resend/Postmark)

## 5) Deployment
Push to GitHub, then import to Vercel.

---

**Naming note:** “Dustdeep Vault” is a placeholder brand. Swap copy + domain for your final company name.
