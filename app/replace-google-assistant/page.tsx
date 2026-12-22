import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { OEM_GUIDES } from "@/lib/oem-guides";

const PAGE_TITLE = "How to Replace Google Assistant on Android";
const PAGE_DESCRIPTION =
  "Step-by-step guides to set Strawberry as your default digital assistant on Samsung Galaxy, Pixel, Xiaomi, OnePlus, Nothing Phone, and Motorola—including power button shortcuts and battery fixes.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/replace-google-assistant" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/replace-google-assistant`,
    siteName: "Strawberry",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const FAQS = [
  {
    q: "Does this work on Samsung Galaxy, Pixel, Xiaomi, and other Android brands?",
    a: "Yes. Strawberry uses Android's standard Digital Assistant API (VoiceInteractionService and ACTION_ASSIST), so you can select it under Settings → Apps → Default apps → Digital assistant app on Samsung One UI, Pixel, Xiaomi HyperOS/MIUI, OnePlus OxygenOS, Nothing OS, and Motorola.",
  },
  {
    q: "Will I lose timers, alarms, or Google Maps directions?",
    a: "No. Strawberry still handles everyday phone actions like timers, alarms, Google Maps turn-by-turn navigation, media controls (play, pause, next, previous), and opening installed apps.",
  },
  {
    q: "Can I try Strawberry without replacing Google Assistant yet?",
    a: "Sure. You can drop the 1-tap Strawberry widget onto your home screen or add its Quick Settings tile to your notification shade and leave your current default assistant alone.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ReplaceGoogleAssistantPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Android Setup Guide
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Replace Google Assistant on Android
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Android lets you swap out Google Assistant (or Gemini and Bixby) for
          any app that registers as a digital assistant. Flip one system setting
          and your power button hold or corner swipe opens Strawberry straight
          into listening—while still handling timers, alarms, music controls,
          and Maps.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl("seo_replace_assistant")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Get Strawberry on Google Play
          </a>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30"
          >
            Install via QR Code
          </Link>
        </div>

        {/* 6-Card OEM Brand Directory */}
        <section className="mt-16" aria-labelledby="oem-directory-heading">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
                Pick Your Phone
              </p>
              <h2
                id="oem-directory-heading"
                className="mt-2 text-2xl font-bold text-white sm:text-3xl"
              >
                Brand-by-brand setup guides
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Exact menu paths, power-button tweaks &amp; battery fixes
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OEM_GUIDES.map((oem) => (
              <Link
                key={oem.slug}
                href={`/replace-google-assistant/${oem.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121214] p-6 transition-colors hover:border-[#FF5C6C]/60 hover:bg-[#161618]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                      <Smartphone className="h-3 w-3 text-[#FF5C6C]" />
                      {oem.osLabel}
                    </span>
                    <ChevronRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5C6C]" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {oem.brandName}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">{oem.devices}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {oem.cardSummary}
                  </p>
                </div>
                <p className="mt-5 text-xs font-semibold text-[#FF5C6C]">
                  {oem.shortName} setup guide →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-white/10 bg-[#121214] p-8">
          <h2 className="text-2xl font-bold text-white">
            The quick version (works on most Android phones)
          </h2>
          <ol className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300">
            <li>
              <strong className="text-white">1. Install Strawberry:</strong>{" "}
              Download it from Google Play, open it once, and allow microphone
              permission.
            </li>
            <li>
              <strong className="text-white">
                2. Open Strawberry&apos;s settings:
              </strong>{" "}
              Tap the gear icon in the top-right corner and choose{" "}
              <em>Set as Default Assistant</em>.
            </li>
            <li>
              <strong className="text-white">3. Pick Strawberry:</strong> Tap{" "}
              <em>Default digital assistant app</em> and select{" "}
              <strong>Strawberry</strong>.
            </li>
            <li>
              <strong className="text-white">4. Test your shortcut:</strong>{" "}
              Hold your power button or swipe in from a bottom corner—Strawberry
              pops open listening right away.
            </li>
          </ol>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h3 className="text-lg font-semibold text-white">
              Follow-ups plus phone controls
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Have a normal back-and-forth conversation without repeating
              yourself, or just say &ldquo;Set a 10 minute timer for pasta&rdquo;
              or &ldquo;Navigate to the nearest coffee shop.&rdquo;
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h3 className="text-lg font-semibold text-white">
              Opens straight to the mic
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              No news feed, weather widgets, or popups to wait through. It opens
              to a quiet black screen and starts listening immediately.
            </p>
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Questions &amp; Answers
          </h2>
          {FAQS.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-white/10 bg-[#121214] p-6"
            >
              <h3 className="text-base font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm text-zinc-400">{f.a}</p>
            </div>
          ))}
        </section>

        <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8 text-sm text-zinc-400">
          <span>Related guides:</span>
          <Link href="/voices" className="text-[#FF5C6C] hover:underline">
            Listen to voice samples →
          </Link>
          <Link
            href="/car-mode-voice-ai"
            className="text-[#FF5C6C] hover:underline"
          >
            Bluetooth Car Mode →
          </Link>
          <Link
            href="/voice-assistant-without-login"
            className="text-[#FF5C6C] hover:underline"
          >
            Try without signing in →
          </Link>
          <Link href="/pro" className="text-[#FF5C6C] hover:underline">
            Strawberry Pro →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
