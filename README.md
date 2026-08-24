# Cdistributions — Cash Home Buyer Website

A Next.js 14 (App Router) + Tailwind CSS landing page for a nationwide
cash-home-buying business. Built with its own visual identity (navy/slate
blue, warm gold "stamp" accents, Fraunces + Public Sans typography) — not a
copy of any reference site's design or copy.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
app/
  layout.tsx      Fonts + metadata
  page.tsx         Assembles all sections
  globals.css      Design tokens / base styles
components/
  Header.tsx       Sticky nav
  Hero.tsx         Headline + trust bullets + quote form
  QuoteForm.tsx     Interactive lead form (client component)
  Process.tsx       3-step "how it works"
  Coverage.tsx      Nationwide coverage / stat section (signature element)
  Testimonials.tsx  Review cards
  FAQ.tsx           Accordion FAQ
  Footer.tsx        CTA band + footer with contact info
```

## To customize

- **Contact info**: phone/email live in `components/Header.tsx` and
  `components/Footer.tsx`.
- **Copy**: all section copy is inline in each component file — edit
  directly, no CMS wired up.
- **Colors/fonts**: defined in `tailwind.config.ts` under `theme.extend`.

## Connecting Volume Reach (SMS CRM)

The quote form (`components/QuoteForm.tsx`) submits to a server route at
`app/api/lead/route.ts`, which forwards the lead to Volume Reach. The API
key lives only on the server — it's never exposed in the browser.

**To finish wiring it up:**

1. Log into Volume Reach and go to **Settings → Public API** (also
   documented at volumereach.com/docs under "Public API" and "Public API —
   Integrations").
2. Copy your **API key**, and the exact **endpoint URL** they show for
   creating a contact/lead.
3. Open `app/api/lead/route.ts` — the `payload` object there is a
   reasonable guess at the field names (`full_name`, `phone`, `email`,
   `address`, `tags`, `consent`). Compare it against the real request
   example in Volume Reach's docs and adjust field names if theirs differ.
4. Set two environment variables (locally in a `.env.local` file, and in
   Vercel under Settings → Environment Variables once deployed):
   ```
   VOLUMEREACH_API_KEY=your-key-here
   VOLUMEREACH_API_URL=https://the-endpoint-volume-reach-gives-you
   ```
5. Test a submission locally with `npm run dev` before going live.

**Compliance note:** The form includes two separate consent checkboxes
(transactional vs. marketing SMS) per TCPA requirements — don't remove the
distinction or make marketing consent required to submit.

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Go to vercel.com, sign in with GitHub, and import the repo.
   Vercel auto-detects Next.js — no config needed.
3. Before or right after the first deploy, add `VOLUMEREACH_API_KEY` and
   `VOLUMEREACH_API_URL` in Settings → Environment Variables, then redeploy
   so the lead form actually works in production.
4. Add your domain under Settings → Domains and point its DNS at Vercel.

`npm run build && npm run start` also works for a production build on any
other Node host (Netlify, Railway, etc.) if you'd rather not use Vercel.
