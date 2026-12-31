# EamWor Squad

A Next.js App Router site for EamWor. The site introduces two ideas in exploration: personalized Maths and Science study support, and products that make money knowledge and psychology easier to understand. It invites people with experience in business and money, AI workflows, project management, and system design to get in touch. A lightweight pointer-reactive canvas adds a green particle field and honors reduced-motion preferences.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The public pages work without credentials. The application API returns a friendly unavailable response until its services are configured.

## Direct email form and AI confirmation

`POST /api/contact` validates the introduction with Zod and filters a honeypot field. In one request it uses OpenAI to draft a short personalized confirmation, then Resend emails the full message to Shaurya and the confirmation to the visitor with Shaurya BCC'd. There is no database, Redis service, or background queue.

## Why the AI API key is needed

The browser sends the message to the same-origin `/api/contact` route. It does not call OpenAI or Resend directly. The server uses `OPENAI_API_KEY` to draft the confirmation and `RESEND_API_KEY` to email both parties. Keep those keys in Vercel's Secret Environment Variables or local `.env.local`; never use a `NEXT_PUBLIC_` prefix, place a real key in `vercel.json`, or ship it in client code. The browser receives only a success or error status, never a provider credential.

Configure these variables in `.env.local` for development and in **Vercel → Project → Settings → Environment Variables** for the deployed project. Add them to Production and Preview only when those environments should send real messages. After saving production values, redeploy so the server routes load them.

| Variable | Where to get it / purpose |
| --- | --- |
| `APP_URL` | Deployed public origin, currently `https://eamwor-squad-invitation.vercel.app` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email link shown on the site; this is not a secret |
| `NEXT_PUBLIC_YOUTUBE_URL` | Public YouTube channel link shown on the site; this is not a secret |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives introductions and the BCC copy |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified with Resend |
| `OPENAI_API_KEY` | OpenAI API key for drafting the immediate confirmation |
| `OPENAI_MODEL` | Optional model name; defaults to `gpt-4o-mini` |

Never commit `.env.local` or real credentials. `.env.example` contains service placeholders and the site's public contact links. The contact API needs Resend and OpenAI credentials plus the inbox and verified sender address.

## Deploy

The existing GitHub repository is connected to the Vercel project. Add the environment variables above in Vercel and redeploy after changing them. The sender domain must be verified in Resend.
