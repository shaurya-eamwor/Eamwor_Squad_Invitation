# EamWor Squad

A Next.js App Router site for the student-run Python and machine-learning build crew. It includes the public home, crew, project, and stack pages plus an application form.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The public pages work without credentials. The application API returns a friendly unavailable response until its services are configured.

## Application and delayed reply

`POST /api/contact` validates the application with Zod, filters the honeypot field, applies a shared Upstash Redis rate limit, emails the crew through Resend, and schedules `/api/respond` through QStash with a 60-second delay. The callback verifies the QStash signature, drafts a short reply with OpenAI, and sends it to the applicant with the crew inbox BCC'd. Queue delivery is scheduled for 60 seconds after the application email succeeds; provider delivery can have small timing variance.

Configure these variables in `.env.local` for development and in **Vercel → Project → Settings → Environment Variables** for the deployed project. Add them to Production and Preview only when those environments should send real messages.

| Variable | Where to get it / purpose |
| --- | --- |
| `APP_URL` | Deployed public origin, e.g. `https://your-project.vercel.app` |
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

Import the pushed public GitHub repository into Vercel, add the environment variables above, then deploy from the project folder with `vercel --prod`. Set `APP_URL` to the final Vercel production origin and redeploy after changing it. The sender domain must be verified in Resend, and Upstash QStash needs the production callback URL reachable over HTTPS.
