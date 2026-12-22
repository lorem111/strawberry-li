# Strawberry Website (`strawberry.li`)

Marketing site, product guides, voice previews, and Android setup documentation for **Strawberry: AI Voice Assistant**.

- **Live Website:** [https://strawberry.li](https://strawberry.li)
- **Google Play:** [Strawberry: AI Voice Assistant](https://play.google.com/store/apps/details?id=com.lorem.strawberry&referrer=utm_source%3Dgithub%26utm_medium%3Dsite_readme%26utm_campaign%3Drepository)
- **HD Voice Previews:** [strawberry.li/voices](https://strawberry.li/voices)
- **Replace Google Assistant Guides:** [strawberry.li/replace-google-assistant](https://strawberry.li/replace-google-assistant)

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
