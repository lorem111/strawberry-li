# Strawberry Website (`strawberry.li`)

Marketing site, product guides, voice previews, and Android setup documentation for **Strawberry: AI Voice Assistant**.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For newsletter | API key used by `/api/subscribe` to store newsletter subscribers |
| `RESEND_AUDIENCE_ID` | Optional | Audience ID for contact segmentation |

## Scripts

- `npm run dev` — Start local Next.js development server on port `3535`
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4 (pure `#000000` OLED dark aesthetic)
- Google Play Store distribution with Play Install Referrer UTM attribution
