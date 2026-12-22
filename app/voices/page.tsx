import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { VoiceExplorer } from "@/components/VoiceShowcase";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { TOTAL_STUDIO_VOICES } from "@/lib/voices";
import { CHRISTMAS_2026_NO_CARD_SHORT, isChristmasOfferActive } from "@/lib/promo";

export const revalidate = 3600;

const PAGE_TITLE = "Voice Previews — Hear Strawberry's Android Voices";
const PAGE_DESCRIPTION =
  "Listen to Strawberry's voices in your browser, test playback speed from 0.75x to 1.5x, and pick one that fits how you listen.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/voices" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/voices`,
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

function buildFaqs(christmasActive: boolean) {
  return [
    {
      q: "How many voices come with Strawberry?",
      a: `Strawberry has ${TOTAL_STUDIO_VOICES} HD voices across American, British, Australian, and other accents. If your signal drops, it automatically falls back to your phone's built-in offline voice.`,
    },
    {
      q: "Can I change how fast it speaks?",
      a: "Yes. You can set playback speed anywhere from 0.75× to 1.5× in Settings — faster for quick answers, slower when you're driving.",
    },
    {
      q: "Do I have to pay to use these voices?",
      a: christmasActive
        ? `No. Download Strawberry free on Google Play and start talking without signing in. Sign in with Google to use all 46 HD voices on the free plan. New Google signups before Jan 1, 2027 (00:00 UTC) also get 30 days of Strawberry Pro free (${CHRISTMAS_2026_NO_CARD_SHORT}).`
        : "No. Download Strawberry free on Google Play and start talking without an account. Sign in with Google for a free allowance across all 46 HD voices, or upgrade to Strawberry Pro (€4.99/month) for 15× more HD voice time.",
    },
  ];
}

function VoiceExplorerFallback() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#121214] p-8 text-sm text-zinc-400">
      Loading voice previews…
    </div>
  );
}

export default function VoicesPage() {
  const christmasActive = isChristmasOfferActive();
  const faqs = buildFaqs(christmasActive);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        url: `${SITE_URL}/voices`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Voices",
            item: `${SITE_URL}/voices`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-zinc-500"
        >
          <Link href="/" className="hover:text-white">
            Strawberry
          </Link>
          <span>/</span>
          <span className="text-[#FF5C6C]">Voices</span>
        </nav>

        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Hear the voices before you install.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Play a few samples right in your browser, test speeds from 0.75× to
            1.5×, or answer three quick questions to find one you like.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={playStoreUrl("voice_matcher")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Get all {TOTAL_STUDIO_VOICES} voices on Google Play
            </a>
            <Link
              href="/replace-google-assistant"
              className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30"
            >
              Replace Google Assistant guide
            </Link>
          </div>
        </header>

        <div className="mt-14">
          <Suspense fallback={<VoiceExplorerFallback />}>
            <VoiceExplorer />
          </Suspense>
        </div>

        {/* FAQ */}
        <section className="mt-16 max-w-4xl space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Voice &amp; speed FAQ
          </h2>
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-white/10 bg-[#121214] p-6"
            >
              <h3 className="text-base font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {f.a}
              </p>
            </div>
          ))}
        </section>

        <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8 text-sm text-zinc-400">
          <span>More:</span>
          <Link
            href="/replace-google-assistant"
            className="text-[#FF5C6C] hover:underline"
          >
            Replace Google Assistant →
          </Link>
          <Link
            href="/car-mode-voice-ai"
            className="text-[#FF5C6C] hover:underline"
          >
            Car Mode →
          </Link>
          <Link href="/pro" className="text-[#FF5C6C] hover:underline">
            {christmasActive
              ? "Strawberry Pro (30 days free before Jan 1, 2027) →"
              : "Strawberry Pro (€4.99/mo) →"}
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
