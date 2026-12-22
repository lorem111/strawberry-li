import Link from "next/link";
import { CalendarOff, Check, Gift, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";
import { CHRISTMAS_2026, PRO_PLAN } from "@/lib/plans";
import {
  CHRISTMAS_2026_NO_CARD_SHORT,
  CHRISTMAS_2026_OFFER_COPY,
  FOUNDING_USER_OFFER_COPY,
  isChristmasOfferActive,
} from "@/lib/promo";
import { createSeo } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = createSeo({
  title: "Christmas 2026 Offer — Free Strawberry Pro on Android",
  description:
    "30 days of Strawberry Pro free for eligible new Google signups before Jan 1, 2027 (00:00 UTC) and 3 months free for founding early users. No payment method required. No automatic charge.",
  path: "/christmas-2026",
});

const OFFER_FAQS = [
  {
    q: "Who gets 30 days of Strawberry Pro free?",
    a: CHRISTMAS_2026_OFFER_COPY,
  },
  {
    q: "Who gets 3 months free?",
    a: `${FOUNDING_USER_OFFER_COPY} Just update to Strawberry 2.0 and sign in with the same Google account you used before.`,
  },
  {
    q: "What's included in Strawberry Pro?",
    a: "15× the Free plan's HD voice allowance across 46 voices, our stronger Pro AI model, and live web search for current answers.",
  },
  {
    q: "Will I get charged when the free period ends?",
    a: "No. We don't ask for a payment method and there's no automatic charge. When the offer ends, you stay on Strawberry Free unless you choose to subscribe through Google Play for €4.99/month.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: OFFER_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Christmas2026Page() {
  const christmasActive = isChristmasOfferActive();

  if (!christmasActive) {
    return (
      <div className="min-h-screen bg-black text-[#FAFAFA]">
        <Navbar />
        <main className="mx-auto max-w-4xl px-6 py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121214] px-4 py-1.5 text-xs font-medium text-zinc-400">
            <CalendarOff className="h-3.5 w-3.5 text-[#FF5C6C]" aria-hidden="true" />
            Ended · Jan 1, 2027 UTC
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            The Christmas 2026 offer has ended.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            The free Pro signup window closed on Jan 1, 2027 (00:00 UTC). You can still use
            Strawberry free — with or without an account — or upgrade to Pro anytime for{" "}
            {PRO_PLAN.priceLabel}.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121214] p-7">
              <div>
                <p className="text-sm font-medium text-zinc-400">Strawberry Free</p>
                <h2 className="mt-3 text-2xl font-bold text-white">Start free on Android</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Talk right away without signing in, use Car Mode and power-button launch, or sign
                  in with Google for 46 HD voices.
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={playStoreUrl({
                    source: "strawberry_li",
                    medium: "christmas_expired_free",
                    campaign: "christmas_2026_expired",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  Get Strawberry Free on Google Play
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#FF5C6C]/50 bg-[#121214] p-7">
              <div>
                <p className="text-sm font-semibold text-[#FF5C6C]">{PRO_PLAN.name}</p>
                <h2 className="mt-3 text-2xl font-bold text-white">{PRO_PLAN.priceLabel}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {PRO_PLAN.hdVoiceMultiplier}× the free HD voice allowance, our stronger Pro AI
                  model, and live web search — billed via Google Play, cancel anytime.
                </p>
              </div>
              <div className="mt-7">
                <Link
                  href="/pro"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#FF5C6C] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  See Strawberry Pro ({PRO_PLAN.priceLabel})
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-zinc-500">
            Already claimed the offer before Jan 1, 2027? Your free Pro access keeps running until
            its end date, with no automatic charge.
          </p>
        </main>
        <CTA />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5C6C]/40 bg-[#121214] px-4 py-1.5 text-xs font-medium text-[#FF5C6C]">
          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
          {CHRISTMAS_2026.title}
        </div>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Try <span className="text-[#FF5C6C]">Strawberry Pro</span> free for Christmas 2026.
        </h1>

        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {CHRISTMAS_2026_OFFER_COPY}
        </p>

        {/* Two Offer Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121214] p-7">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                New 2026 Signups
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                {CHRISTMAS_2026.newSignupDays} days free
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Install Strawberry on Android and sign in with Google before Jan 1, 2027 (00:00
                UTC). {CHRISTMAS_2026_NO_CARD_SHORT}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>15× the free HD voice allowance</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Stronger Pro AI model and live web search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>
                    When the 30 days end, you drop back to Free unless you choose to subscribe via
                    Google Play ({PRO_PLAN.priceLabel})
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-7">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "christmas_new_signup",
                  campaign: CHRISTMAS_2026.campaign,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Install &amp; claim 30 days free
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#FF5C6C]/55 bg-[#121214] p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5C6C]/15 px-3 py-1 text-xs font-semibold text-[#FF5C6C]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Early Users (Pre-2.0)
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                {CHRISTMAS_2026.earlyUserMonths} months free
              </h2>
              <p className="mt-2 text-sm text-zinc-300">{FOUNDING_USER_OFFER_COPY}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Full Strawberry Pro access for 3 months</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>All 46 HD voices, Pro AI, and live web search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>
                    No card required — applied automatically with your original Google account
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-7">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "christmas_early_user",
                  campaign: CHRISTMAS_2026.foundingCampaign,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#FF5C6C] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Update &amp; claim 3 months free
              </a>
            </div>
          </div>
        </div>

        {/* How to Claim */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-[#121214] p-7">
          <h2 className="text-xl font-bold text-white">How to claim it</h2>
          <ol className="mt-5 space-y-3 text-sm text-zinc-300">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                1
              </span>
              <span>Install or update to Strawberry 2.0 on Google Play.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                2
              </span>
              <span>
                Open Settings and sign in with Google (use the same email if you joined before
                v2.0).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                3
              </span>
              <span>
                Your free Pro access turns on directly in the app. No card needed, and you
                won&apos;t be charged when it ends.
              </span>
            </li>
          </ol>
          <p className="mt-5 text-xs text-zinc-400">
            Want to see what&apos;s different between Free and Pro?{" "}
            <Link href="/pro" className="text-[#FF5C6C] hover:underline">
              Compare plans →
            </Link>
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Common questions</h2>
          {OFFER_FAQS.map((item) => (
            <div key={item.q} className="rounded-2xl border border-white/10 bg-[#121214] p-6">
              <h3 className="text-base font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
            </div>
          ))}
        </section>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
