# AutoAnnotate

Rubric-guided AI data annotation and evaluation platform. Next.js 15 · React 19 · TypeScript · Tailwind · Supabase · Gemini · Stripe payment links.

## What is in the repo
- **Public website** (`src/app/(site)`): home, how it works, data annotation, use cases, specialised agents, customer stories, public sector, research, leaderboards, resources, events, reading group, blog, company, careers, press, partners, security, contact, expert community, FAQ, pricing, legal.
- **Auth**: signup, login, logout, password recovery/reset, protected `/app/*` routes (middleware), email-confirmation callback.
- **Application** (`src/app/app`): dashboard, projects, annotation workbench (CSV/JSONL/TXT import to Supabase Storage + DB, Gemini structured-output annotation, human review/override, agreement stats, CSV/JSONL export), usage & credits, billing, settings, notifications.
- **API**: `/api/annotate` (credit-metered Gemini), `/api/items`, `/api/contact`, `/api/stripe-webhook` (signature-verified plan activation).
- **Database**: `supabase/schema.sql` (tables, RLS, storage policies, signup trigger, credit-metering function).

## Setup
1. `cp .env.example .env.local` and fill it in (see table below).
2. In Supabase → SQL Editor, run `supabase/schema.sql` once.
3. Supabase → Authentication → URL Configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
4. `npm install && npm run dev`

## Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase project |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URL |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE` | public | Stripe payment links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Used by the Stripe webhook to activate plans |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | **server only** | AI annotation |
| `STRIPE_WEBHOOK_SECRET` | **server only** | Verifies payment webhooks |

## Payments
Redirecting back from Stripe never upgrades an account. In Stripe → Developers → Webhooks add `https://YOUR-DOMAIN/api/stripe-webhook` for the `checkout.session.completed` event, copy the signing secret into `STRIPE_WEBHOOK_SECRET`. The plan is derived from the amount paid ($47 starter, $57 growth, $97 scale) and matched to the account by checkout email (the billing page pre-fills it). Test-mode links are used until you swap in live links.

## Deploying on Hostinger (Node.js hosting)
Requires a Hostinger plan with **Node.js Web Apps** (Business / Cloud).
1. hPanel → **Websites → Add website → Node.js Apps → Import Git Repository**, connect GitHub, choose this repo and the branch to deploy.
2. Framework: **Next.js** (or Other). Node version **20 or 22**. Build command: `npm install && npm run build`. Start command: `npm start` (entry file `server.js`).
3. Add every variable from the table above under **Environment variables**, then deploy.
4. Point your domain at the app (hPanel handles SSL). Update Supabase Site URL / Redirect URLs and the Stripe webhook URL to the final domain.
5. Redeploy from hPanel (or by pushing to the connected branch) to ship updates.

## Known limitations
- Leaderboard figures are illustrative sample data and are labelled as such.
- Legal pages are templates; have counsel review them.
- Contact notifications email only if `RESEND_API_KEY` + `CONTACT_NOTIFY_EMAIL` are set; submissions are always stored in `contact_requests`.
- Live AI, Supabase and Stripe flows need your own keys (`GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_WEBHOOK_SECRET`) and were not exercisable from the build sandbox.
