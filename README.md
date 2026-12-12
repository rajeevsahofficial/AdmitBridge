# Admit Bridge

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Before launch:
1. Edit `lib/site.ts` (phone, WhatsApp, email, address).
2. Set `NEXT_PUBLIC_SITE_URL` and, to receive enquiries, `CONTACT_WEBHOOK_URL`.
3. Deploy to Vercel (import the repo, add the env vars).
