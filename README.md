# EamWor Squad

A Next.js App Router site for EamWor, a student AI-directed build crew. Members explain the outcome, manage context and priorities, direct AI through the work, and review what is ready to ship. A lightweight pointer-reactive canvas adds a green particle field; it caps particle count and pixel density and honors reduced-motion preferences.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The public pages work without credentials. The application API returns a friendly unavailable response until its services are configured.

## Application and delayed reply

`POST /api/contact` validates the application with Zod, filters the honeypot field, applies a shared Upstash Redis rate limit, emails the crew through Resend, and schedules `/api/respond` through QStash with a 60-second delay. The callback verifies the QStash signature, drafts a short reply with OpenAI, and sends it to the applicant with the crew inbox BCC'd. Queue delivery is scheduled for 60 seconds after the application email succeeds; provider delivery can have small timing variance.

## Why the AI API key is needed

The browser sends an application to the same-origin `/api/contact` route. It does not call OpenAI directly. After the queue delay, the server-only `/api/respond` route uses `OPENAI_API_KEY` to authenticate the model request that drafts the response. The key proves that EamWor's backend is authorized to use the AI provider and is billed to its provider account. Resend and QStash credentials follow the same server-only pattern. Keep keys in Vercel's encrypted Environment Variables or local `.env.local`; never use a `NEXT_PUBLIC_` prefix, place a real key in `vercel.json`, or ship it in client code. The browser receives only the response text, never the provider credential.

Configure these variables in `.env.local` for development and in **Vercel → Project → Settings → Environment Variables** for the deployed project. Add them to Production and Preview only when those environments should send real messages. After saving production values, redeploy so the server routes load them.

| Variable | Where to get it / purpose |
| --- | --- |
| `APP_URL` | Deployed public origin, currently `https://eamwor-squad-invitation.vercel.app` |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives applications and the BCC copy |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified with Resend |
| `OPENAI_API_KEY` | OpenAI API key for drafting the delayed response |
| `OPENAI_MODEL` | Optional model name; defaults to `gpt-4o-mini` |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `QSTASH_TOKEN` | Upstash QStash token |
| `QSTASH_CURRENT_SIGNING_KEY` | Current QStash signing key |
| `QSTASH_NEXT_SIGNING_KEY` | Next QStash signing key |

Never commit `.env.local` or real credentials. `.env.example` contains placeholders only. The contact API requires Resend, Redis, QStash, and the site URL; the delayed callback also requires both QStash signing keys and OpenAI.

## Deploy

The existing GitHub repository is connected to the Vercel project. Add the environment variables above in Vercel and redeploy after changing them. The sender domain must be verified in Resend, and Upstash QStash needs the production callback URL reachable over HTTPS.
