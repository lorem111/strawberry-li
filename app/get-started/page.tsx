import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Quick Start Guide",
  description:
    "Set up Strawberry on Android in about a minute — talking without an account, picking a voice, widgets, power-button launch, and Pro.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Quick start guide
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          Install it, allow the mic, and you&apos;re basically done. Here&apos;s how to set up the
          rest in a couple minutes.
        </p>

        <div className="mt-10 space-y-5">
          {[
            {
              step: "1. Install from Google Play",
              body: "Download Strawberry on any Android 8.0+ phone and allow microphone access when asked.",
            },
            {
              step: "2. Just start talking",
              body: "Ask a question, attach a photo, or say 'Set a 5-minute timer for pasta.' Guest Mode works right away with no account.",
            },
            {
              step: "3. Pick a voice you like (optional)",
              body: "Open Settings and sign in with Google to choose from 46 HD voices and set your playback speed between 0.75× and 1.50×.",
            },
            {
              step: "4. Make it one tap away",
              body: "Drop the Ask Strawberry widget on your home screen, add the Quick Settings tile, or set Strawberry as your Default Digital Assistant so your power button launches it.",
            },
            {
              step: "5. Upgrade to Pro if you need more (€4.99/month)",
              body: "Pro adds 15× the free HD voice allowance, our stronger AI model, and live web search. Eligible new 2026 signups get 30 days free (3 months for early users) — no card required, no automatic charge.",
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
            See Strawberry Pro
          </Link>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Download QR code
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
