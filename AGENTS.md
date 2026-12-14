# AGENTS.md — NEXACORP AI Receptionist

Codex and other coding agents read this file automatically. Keep it current.

## What this is
A multi-tenant SaaS app. An AI receptionist answers web chat and phone calls (Twilio), qualifies leads, books appointments, and shows it all in a dashboard (CRM, calls, analytics, billing).

## Stack
- Next.js 14.2 (App Router) + TypeScript + Tailwind
- Prisma 5 + PostgreSQL (`prisma/schema.prisma`)
- OpenAI SDK (`src/lib/ai.ts`), Twilio, Stripe (the dependency is installed but nothing is wired up yet)
- Auth: custom JWT (`src/lib/auth.ts`), Bearer token in the `Authorization` header
- Node >= 18.17

## Commands
```bash
npm install            # also runs prisma generate
cp .env.example .env.local   # then fill in DATABASE_URL, NEXTAUTH_SECRET, OPENAI_API_KEY at minimum
npm run db:push        # sync schema to local Postgres
npm run dev            # http://localhost:3000
npm run type-check
npm run lint
npm run build
```
Before you report any task as done, run `npm run type-check` and `npm run build`. Both must pass.

## Layout
- `src/app/<page>/page.tsx`: dashboard, crm, calls, chat, appointments, analytics, billing, settings, admin. Landing page: `src/app/page.tsx`
- `src/app/api/`: auth/{login,register}, chat, conversations, leads, leads/[id], appointments, twilio/voice
- `src/lib/`: ai.ts (OpenAI), auth.ts (JWT/bcrypt), db.ts (Prisma client), utils.ts
- `src/components/layout/`: DashboardLayout, Sidebar
- Prisma models: User, Company, Lead, Conversation, Appointment, Message, Subscription

## Known state (verified Dec 2026)
1. **All dashboard pages use hardcoded mock arrays.** No page fetches from `/api/*`. The UI is a demo shell.
2. **The Twilio voice flow is broken.** `api/twilio/voice` posts to `/api/twilio/gather`, which does not exist. The fallback `<Dial>` calls `TWILIO_PHONE_NUMBER` (our own number), so it loops.
3. There is no Twilio request-signature validation on the webhook.
4. `auth.ts` falls back to a hardcoded secret `'dev-secret-change-in-production'`. It should throw in production instead. `.env.example` also defines `JWT_SECRET`, but the code reads `NEXTAUTH_SECRET`.
5. `ai.ts` hardcodes `gpt-4-turbo-preview` and ignores the `OPENAI_MODEL` env var.
6. `package.json` has a `db:seed` script, but `prisma/seed.ts` does not exist.
7. `POST /api/leads` accepts `companyId` from the request body when no user is authenticated. Anyone can write leads into any tenant.
8. There is no Stripe checkout and no Stripe webhook route. There is no login/register UI page that stores the token.
9. `.env.example` lists ElevenLabs, Google Calendar, HubSpot, Salesforce, S3, Sentry, and more. None are implemented. Treat them as a wishlist.

## Rules
- Make the core loop real before adding new features or pages.
- Every API query must be scoped by `companyId` from the authenticated JWT, never from the request body (public endpoints like the chat widget must use a per-company public key instead).
- Never commit `.env*` files except `.env.example`.
- Keep changes small and in reviewable commits.
