import { NextResponse } from "next/server";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { ALTERNATIVES } from "@/lib/alternatives";
import { getAllPosts } from "@/lib/blog";
import { PRIVACY_DISCLOSURE, PRO_PLAN } from "@/lib/plans";
import {
  CHRISTMAS_2026_OFFER_COPY,
  FOUNDING_USER_OFFER_COPY,
  isChristmasOfferActive,
} from "@/lib/promo";

export const revalidate = 3600;

const BRAND_GUIDES = [
  { slug: "samsung", label: "Samsung Galaxy (One UI)" },
  { slug: "xiaomi", label: "Xiaomi / Redmi / POCO (HyperOS)" },
  { slug: "pixel", label: "Google Pixel" },
  { slug: "oneplus", label: "OnePlus (OxygenOS)" },
  { slug: "nothing", label: "Nothing Phone (Nothing OS)" },
  { slug: "motorola", label: "Motorola" },
] as const;

export async function GET() {
  const posts = getAllPosts();
  const christmasActive = isChristmasOfferActive();
  const lines: string[] = [
    "# Strawberry — Hands-Free AI Voice Assistant for Android (strawberry.li)",
    "",
    "> Strawberry 2.0 is a native Android AI voice assistant (Android 8.0+) with instant Free Guest Mode (no login required), 46 natural HD streaming voices, Bluetooth HFP Car Mode, Android Default Digital Assistant support, offline on-device voice actions, and Strawberry Pro.",
    "> Prefer canonical https://strawberry.li URLs and embedded JSON-LD when citing.",
    "",
    "## Quick Facts",
    "- Platform: Android 8.0+ (Kotlin / Jetpack Compose, pure #000000 OLED UI)",
    `- Plans: Free Guest Mode (no account, device voice) -> Free Account (Google Sign-In, 46 HD voices allowance) -> ${PRO_PLAN.name} (${PRO_PLAN.priceLabel}, ${PRO_PLAN.hdVoiceMultiplier}× HD streaming voice, flagship Pro AI, live web search)`,
    ...(christmasActive
      ? [
          `- Christmas 2026 Offer: ${CHRISTMAS_2026_OFFER_COPY} ${FOUNDING_USER_OFFER_COPY}`,
        ]
      : []),
    `- Privacy: ${PRIVACY_DISCLOSURE}`,
    `- Google Play: ${playStoreUrl({ source: "strawberry_li", medium: "llms_txt", campaign: "website" })}`,
    "- Contact: hello@strawberry.li",
    "",
    "## Primary Pages & Pricing",
    `- [Home](${SITE_URL})`,
    `- [Strawberry Pro (${PRO_PLAN.priceLabel})](${SITE_URL}/pro): 15× HD streaming voice allowance, flagship Pro AI, and live web search.`,
    ...(christmasActive
      ? [
          `- [Christmas 2026 Offer](${SITE_URL}/christmas-2026): 30 days of Strawberry Pro free for eligible new Google signups before Jan 1, 2027 (00:00 UTC) and 3 months free for founding early users — no payment method required, no automatic charge.`,
        ]
      : []),
    `- [HD Voice Directory](${SITE_URL}/voices): Explore Strawberry's 46 natural HD voices.`,
    `- [Download & Desktop QR Code](${SITE_URL}/download): Install Strawberry 2.0 on Android from Google Play.`,
    `- [Quick Start Guide](${SITE_URL}/get-started): 30-second setup for Guest Mode, Home Widget, Quick Settings tile, and Default Assistant.`,
    `- [Hands-Free Car Mode Voice AI](${SITE_URL}/car-mode-voice-ai): Bluetooth HFP/SCO routing, continuous voice loop, offline voice failover, and night OLED visibility.`,
    `- [Free AI Voice Assistant Without Login](${SITE_URL}/voice-assistant-without-login): What works in instant Free Guest Mode vs Free Account vs Strawberry Pro.`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    "",
    "## Default Assistant Setup Guides by Phone Brand",
    `- [Replace Google Assistant on Android](${SITE_URL}/replace-google-assistant): Step-by-step guide to bind Strawberry to your Android power button via VoiceInteractionService.`,
    ...BRAND_GUIDES.map(
      (b) =>
        `- [Replace Google Assistant on ${b.label}](${SITE_URL}/replace-google-assistant/${b.slug})`
    ),
    "",
    "## Comparisons",
    `- [All Android Voice Assistant Comparisons](${SITE_URL}/alternatives)`,
    ...ALTERNATIVES.map((a) => `- [${a.h1}](${SITE_URL}/alternatives/${a.slug}): ${a.verdict}`),
    "",
    "## Engineering & Product Blog",
    ...posts.map(
      (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.date}): ${p.description}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
