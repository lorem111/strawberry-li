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

const PAGE_TITLE = "Find Your AI Voice — Preview Studio HD Voices for Android";
const PAGE_DESCRIPTION =
  "Listen to Strawberry's natural studio HD voices, adjust playback speed live from 0.75x to 1.5x, and take our 15-second voice matcher to pick your ideal Android AI voice assistant.";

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
      q: "How many studio HD voices are included in Strawberry for Android?",
      a: `Strawberry includes ${TOTAL_STUDIO_VOICES} studio HD streaming voices across American, British, Australian, and global accents — plus automatic offline device-voice failover whenever mobile signal drops.`,
    },
    {
      q: "Can I adjust voice playback speed while listening?",
      a: "Yes. You can tune speaking pace from 0.75x up to 1.5x inside Strawberry Settings so briefings stay fast and long-drive answers stay relaxed.",
    },
    {
      q: "Do I need to pay to try Strawberry's studio voices?",
      a: christmasActive
        ? `No. You can download Strawberry free on Google Play and start immediately in Free Guest Mode with zero login. Signing in unlocks all 46 studio HD voices — plus eligible new Google signups before Jan 1, 2027 (00:00 UTC) get 30 days of Strawberry Pro free (${CHRISTMAS_2026_NO_CARD_SHORT}).`
        : "No. You can download Strawberry free on Google Play and start immediately in Free Guest Mode with zero login. Signing in with Google unlocks all 46 studio HD voices with a free allowance, or upgrade to Strawberry Pro (€4.99/month) for 15× HD streaming voice.",
    },
  ];
}

function VoiceExplorerFallback() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#121214] p-8 text-sm text-zinc-400">
      Loading interactive voice studio…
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
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            No-Install Voice Discovery Studio
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Find your AI voice before you install.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Audition flagship Strawberry voices right in your browser, dial
            playback speed live from 0.75x to 1.5x, and take our 15-second
            matcher to pick the co-pilot that sounds right for your drive or
            daily routine.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={playStoreUrl("voice_matcher")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Get All {TOTAL_STUDIO_VOICES} Voices on Google Play
            </a>
            <Link
              href="/replace-google-assistant"
              className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/30"
            >
              Replace Google Assistant Guide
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
            Voice Quality &amp; Speed FAQ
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
          <span>Explore more:</span>
          <Link
            href="/replace-google-assistant"
            className="text-[#FF5C6C] hover:underline"
          >
            Replace Google Assistant by Phone Brand →
          </Link>
          <Link
            href="/car-mode-voice-ai"
            className="text-[#FF5C6C] hover:underline"
          >
            Bluetooth Car Mode AI →
          </Link>
          <Link href="/pro" className="text-[#FF5C6C] hover:underline">
            {christmasActive
              ? "Strawberry Pro (30 Days Free Before Jan 1, 2027) →"
              : "Strawberry Pro (€4.99/mo) →"}
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
