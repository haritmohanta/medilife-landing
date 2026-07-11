# Medilife — 10-Minute Medicine Delivery

Landing page for Medilife, a hyperlocal medicine delivery service that fulfils orders via WhatsApp in 10 minutes from trusted neighbourhood pharmacies.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion** (`motion/react`) for animations
- **TypeScript**

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=<full number with country code, e.g. 917501917215>
NEXT_PUBLIC_SITE_URL=https://medilife.in
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server with fast refresh |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Deployment

Push to GitHub and connect the repo to Vercel. Set the two env vars above in Vercel's project settings.
