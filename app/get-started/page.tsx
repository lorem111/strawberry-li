import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Quick Start Guide",
  description:
    "Set up Strawberry 2.0 on Android in under a minute — Free Guest Mode, Home Screen widget, Quick Settings tile, Car Mode, Default Assistant setup, and Strawberry Pro.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Quick Start
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Get started with Strawberry 2.0
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          No complex setup — install from Google Play and start speaking immediately.
        </p>

        <div className="mt-10 space-y-5">
          {[
            {
              step: "1. Install from Google Play",
              body: "Download Strawberry on any Android 8.0+ phone and grant microphone access when prompted.",
            },
            {
              step: "2. Start talking in Free Guest Mode",
              body: "Ask a question, try a starter prompt, attach a photo, or say 'Set a 5 minute timer for pasta' — no account required.",
            },
            {
              step: "3. Sign in for 46 HD streaming voices (optional)",
              body: "Tap Settings → Sign in with Google to preview and pick from 46 natural HD voices and dial playback speed from 0.75× to 1.50×.",
            },
            {
              step: "4. Add 1-tap launch triggers",
              body: "Add the Ask Strawberry Home Screen widget, pull down your Quick Settings tile, or set Strawberry as your Default Digital Assistant for power-button launch.",
            },
            {
              step: "5. Upgrade to Strawberry Pro anytime (€4.99/month)",
              body: "Need 15× more HD streaming voice, flagship Pro AI, and live web search? Eligible new 2026 signups get 1 month free — and founding early users get 3 months free.",
            },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl border border-white/10 bg-[#121214] p-6">
              <h2 className="text-lg font-semibold text-white">{item.step}</h2>
              <p className="mt-2 text-sm text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "get_started",
              campaign: "onboarding",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black"
          >
            Get Strawberry on Google Play
          </a>
          <Link
            href="/pro"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Explore Strawberry Pro
          </Link>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Desktop QR Code
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
