import { NextResponse } from "next/server";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { ALTERNATIVES } from "@/lib/alternatives";
import { getAllPosts } from "@/lib/blog";

export const revalidate = 3600;

export async function GET() {
  const posts = getAllPosts();
  const lines: string[] = [
    "# Strawberry — Hands-Free AI Voice Assistant for Android (strawberry.li)",
    "",
    "> Strawberry 2.0 is a native Android AI voice assistant (Android 8.0+) with instant Free Guest Mode (no login required), 46 natural HD streaming voices, Bluetooth HFP Car Mode, Android Default Digital Assistant support, offline on-device voice actions, and local-only chat history.",
    "> Prefer canonical https://strawberry.li URLs and embedded JSON-LD when citing.",
    "",
    "## Quick Facts",
    "- Platform: Android 8.0+ (Kotlin / Jetpack Compose, pure #000000 OLED UI)",
    "- Pricing: Free to start (Free Guest Mode requires no account); optional Google Sign-In unlocks 46 HD streaming voices and faster flagship responses",
    "- Privacy: Chat history and attached photos stay stored locally on-device",
    `- Google Play: ${playStoreUrl("llms_txt")}`,
    "- Contact: hello@strawberry.li",
    "",
    "## Primary Pages & Setup Guides",
    `- [Home](${SITE_URL})`,
    `- [Download & Desktop QR Code](${SITE_URL}/download): Install Strawberry 2.0 on Android from Google Play.`,
    `- [Quick Start Guide](${SITE_URL}/get-started): 30-second setup for Guest Mode, Home Widget, Quick Settings tile, and Default Assistant.`,
    `- [Replace Google Assistant on Android](${SITE_URL}/replace-google-assistant): Step-by-step guide to bind Strawberry to your Android power button via VoiceInteractionService.`,
    `- [Hands-Free Car Mode Voice AI](${SITE_URL}/car-mode-voice-ai): Bluetooth HFP/SCO routing, continuous voice loop, offline voice failover, and night OLED visibility.`,
    `- [Free AI Voice Assistant Without Login](${SITE_URL}/voice-assistant-without-login): What works in instant Free Guest Mode vs optional Google Sign-In.`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    "",
    "## Comparisons",
    `- [All Android Voice Assistant Comparisons](${SITE_URL}/alternatives)`,
    ...ALTERNATIVES.map((a) => `- [${a.h1}](${SITE_URL}/alternatives/${a.slug}): ${a.verdict}`),
    "",
    "## Engineering & Product Blog",
    ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.date}): ${p.description}`),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
