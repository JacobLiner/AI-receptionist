# Codex handoff: kickoff prompt

## 1. Get the code onto your desktop
```bash
git clone https://github.com/JacobLiner/AI-receptionist.git
cd AI-receptionist
git checkout claude/laughing-mendel-a560c6
```
Open that folder in the Codex desktop app. Codex reads `AGENTS.md` automatically.

## 2. Local prerequisites
- Node 18.17+ and a local Postgres (Docker works: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password -e POSTGRES_DB=nexacorp_ai postgres:16`)
- `.env.local` with at least: `DATABASE_URL`, `NEXTAUTH_SECRET`, `OPENAI_API_KEY`, `NEXT_PUBLIC_APP_URL`
- For phone testing: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`, plus a tunnel (ngrok or cloudflared) so Twilio can reach localhost
- Put keys in `.env.local` only. Don't paste them into the Codex chat.

## 3. Paste this prompt into Codex

```
Read AGENTS.md first, especially "Known state". The UI is a mock-data shell, and the voice flow is broken. Don't add new pages or integrations. Your job is to make the core loop work end to end:

Phase 1: Foundation
- Create prisma/seed.ts with one demo Company, one admin User (password from env SEED_ADMIN_PASSWORD), and ~20 leads, conversations, and appointments.
- Fix auth.ts: use JWT_SECRET (fall back to NEXTAUTH_SECRET), and throw at startup in production if neither is set. Remove the hardcoded secret.
- Add /login and /register pages that call the existing API routes, store the JWT in an httpOnly cookie (switch getAuthUser to read the cookie, keeping Bearer support), and redirect unauthenticated dashboard visits to /login.
- Fix POST /api/leads so it never trusts companyId from the body. Add a per-Company public widget key for unauthenticated chat and lead capture.

Phase 2: Real data in the UI
- Replace the hardcoded arrays in dashboard, crm, calls, appointments, and analytics with React Query calls to the existing APIs. Add any missing GET routes (scoped by companyId). Leave billing and admin on mock data for now, but label them clearly as "Demo".

Phase 3: Voice that works
- Add src/app/api/twilio/gather/route.ts. Take SpeechResult, look up or create the Conversation by CallSid (Channel = PHONE), call chat() in lib/ai.ts with the history, save both Messages, reply with <Say> + another <Gather> to loop, and end the call on goodbye or after N turns.
- Remove the self-dial fallback. Transfer to a Company-level escalation phone field (add it to the schema) or take a voicemail.
- Validate X-Twilio-Signature on both Twilio routes with twilio.validateRequest.
- After the call, extract lead info (name, phone, need) with OpenAI JSON mode and upsert a Lead.
- Make ai.ts read OPENAI_MODEL (default to a current model).

Constraints: keep commits small, one per item. After each phase, run npm run type-check, npm run lint, and npm run build, and fix every failure. At the end, list what works, what is still mocked, and the exact manual steps to test a real call through ngrok.
```

## 4. Repo facts Codex may ask about
- Remote: https://github.com/JacobLiner/AI-receptionist
- Branches: `claude/ai-receptionist-platform-AIwcp` (original build) and `claude/laughing-mendel-a560c6` (this handoff, plus AGENTS.md)
- About 6.7k lines in `src/`, one feature commit, no tests

## 5. Load your preferences into Codex (one time)
Copy `CODEX_GLOBAL_AGENTS.md` to `~/.codex/AGENTS.md` (Windows: `%USERPROFILE%\.codex\AGENTS.md`). This repo's `AGENTS.md` also includes the same preferences.
