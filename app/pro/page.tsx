import Link from "next/link";
import { Check, Gift, Globe, Sparkles, Volume2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { PRO_PLAN } from "@/lib/plans";
import {
  CHRISTMAS_2026_OFFER_COPY,
  FOUNDING_USER_OFFER_COPY,
  isChristmasOfferActive,
} from "@/lib/promo";
import { createSeo } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = createSeo({
  title: "Strawberry Pro — 15× HD Voice, Pro AI & Live Web Search",
  description:
    "Strawberry Pro (€4.99/month) gives you 15× more HD voice usage, a stronger AI model, and live web search on Android.",
  path: "/pro",
});

function buildProFaqs(christmasActive: boolean) {
  return [
    {
      q: "What's included in Strawberry Pro?",
      a: "For €4.99/month, you get 15× the Free plan's HD voice allowance across all 46 voices, our stronger Pro AI model, and live web search for current news, scores, and weather.",
    },
    {
      q: "Can I try Strawberry before paying?",
      a: christmasActive
        ? `Yes. Open the app and talk right away in Guest Mode, or sign in with Google to try the HD voices for free. ${CHRISTMAS_2026_OFFER_COPY} ${FOUNDING_USER_OFFER_COPY}`
        : "Yes. You can use Guest Mode without signing in, or sign in with Google to try all 46 HD voices on the free plan before deciding whether Pro (€4.99/month) is worth it for you.",
    },
    {
      q: "How does billing work, and can I cancel?",
      a: "Pro is billed monthly through Google Play (€4.99/month). You can manage or cancel anytime from your Google Play subscription settings.",
    },
    {
      q: "Does Pro change how my chats are stored?",
      a: "No. Your chat history and memories stay locally on your phone. Voice, AI, and web search requests are sent over encrypted connections and aren't used for ad targeting.",
    },
  ];
}

export default function ProPage() {
  const christmasActive = isChristmasOfferActive();
  const proFaqs = buildProFaqs(christmasActive);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: PRO_PLAN.name,
        description:
          "15× the Free HD voice allowance, Pro AI model, and live web search on Android.",
        url: `${SITE_URL}/pro`,
        brand: { "@type": "Brand", name: "Strawberry" },
        offers: {
          "@type": "Offer",
          price: PRO_PLAN.price,
          priceCurrency: PRO_PLAN.currency,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pro`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: PRO_PLAN.price,
            priceCurrency: PRO_PLAN.currency,
            billingDuration: "P1M",
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: proFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-black px-6 pt-20 pb-16">
          <div className="pointer-events-none absolute top-[-140px] left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[#FF5C6C]/15 blur-[140px]" />
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            {christmasActive && (
              <Link
                href="/christmas-2026"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF5C6C]/40 bg-[#121214] px-4 py-1.5 text-xs font-semibold text-[#FF5C6C] transition-colors hover:border-[#FF5C6C]"
              >
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                Christmas 2026: 30 days free for new signups &middot; 3 months free for early users
                (no card required) →
              </Link>
            )}

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {PRO_PLAN.name} — <span className="text-[#FF5C6C]">{PRO_PLAN.priceLabel}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              For people who use Strawberry every day — in the car, around the house, or from the
              power button. You get {PRO_PLAN.hdVoiceMultiplier}× the free HD voice allowance, our
              stronger AI model, and live web search.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "pro_hero",
                  campaign: "pro_upgrade",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FF5C6C] px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
              >
                Get Strawberry on Google Play
              </a>
              {christmasActive ? (
                <Link
                  href="/christmas-2026"
                  className="rounded-full border border-white/15 bg-[#121214] px-6 py-3.5 text-sm font-medium text-white hover:border-white/35"
                >
                  Christmas 2026 offer
                </Link>
              ) : (
                <Link
                  href="/voices"
                  className="rounded-full border border-white/15 bg-[#121214] px-6 py-3.5 text-sm font-medium text-white hover:border-white/35"
                >
                  Hear the voices
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Three Pro Pillars */}
        <section className="border-t border-white/10 bg-black px-6 py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-[#121214] p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C20] text-[#FF5C6C]">
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">
                {PRO_PLAN.hdVoiceMultiplier}× HD Voice Allowance
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Enough streaming voice time for daily commutes and longer hands-free chats across
                all 46 voices.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121214] p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C20] text-[#FF5C6C]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">Stronger Pro AI</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Better reasoning, tighter follow-up context, and clearer spoken answers when
                you&apos;re asking something tricky or sharing a photo.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121214] p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C20] text-[#FF5C6C]">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">Live Web Search</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Ask about today&apos;s news, store hours, sports scores, or current prices and hear
                the answer read back without opening a browser.
              </p>
            </div>
          </div>
        </section>

        {/* Full Plan Comparison */}
        <Pricing compact />

        {/* What You Get Checklist */}
        <section className="border-t border-white/10 bg-black px-6 py-16">
          <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-[#121214] p-8">
            <h2 className="text-2xl font-bold text-white">
              What&apos;s included in {PRO_PLAN.name}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 text-sm text-zinc-300 sm:grid-cols-2">
              {PRO_PLAN.features.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                <span>Manage or cancel anytime in Google Play</span>
              </li>
            </ul>
            {christmasActive && (
              <p className="mt-6 text-xs leading-relaxed text-zinc-400">
                {CHRISTMAS_2026_OFFER_COPY}{" "}
                <Link href="/christmas-2026" className="text-[#FF5C6C] hover:underline">
                  See Christmas 2026 details →
                </Link>
              </p>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/10 bg-black px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Common questions
            </h2>
            <div className="mt-8 space-y-4">
              {proFaqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-[#121214] p-6"
                >
                  <h3 className="text-base font-semibold text-white">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
