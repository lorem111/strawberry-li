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
    q: "Who gets 3 months of Strawberry Pro free?",
    a: `${FOUNDING_USER_OFFER_COPY} Just update to Strawberry 2.0 and sign in with the same Google account you used before v2.0.`,
  },
  {
    q: "What do I unlock with Strawberry Pro?",
    a: "You get 15× the Free plan's HD streaming voice allowance across 46 natural voices, flagship Pro AI, and live web search for real-time answers.",
  },
  {
    q: "Will I be charged automatically when the free period ends?",
    a: "No. No payment method is required to claim the promotional access and there is no automatic charge. After your offer ends, you can keep using Strawberry Free or choose to subscribe through Google Play for €4.99/month.",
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
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121214] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            <CalendarOff className="h-3.5 w-3.5 text-[#FF5C6C]" aria-hidden="true" />
            Promotion Ended · Jan 1, 2027 UTC
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            The Christmas 2026 promotion has ended.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            New signups for the Christmas 2026 free Pro window closed on Jan 1, 2027 (00:00 UTC).
            You can still use Strawberry Free right away — including instant no-login Guest Mode
            and 46 HD voices with Google Sign-In — or upgrade to Strawberry Pro anytime for{" "}
            {PRO_PLAN.priceLabel}.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121214] p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Strawberry Free
                </p>
                <h2 className="mt-3 text-2xl font-bold text-white">Start Free on Android</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Instant Guest Mode with zero sign-in wall, Bluetooth Car Mode, power-button
                  Default Assistant, offline voice actions, and 46 HD voices when you sign in.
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
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
                  {PRO_PLAN.name}
                </p>
                <h2 className="mt-3 text-2xl font-bold text-white">{PRO_PLAN.priceLabel}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Get {PRO_PLAN.hdVoiceMultiplier}× HD streaming voice across all 46 voices,
                  flagship Pro AI, and live web search — billed via Google Play, cancel anytime.
                </p>
              </div>
              <div className="mt-7">
                <Link
                  href="/pro"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#FF5C6C] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  Explore Strawberry Pro ({PRO_PLAN.priceLabel})
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-zinc-500">
            Already claimed your promotional Pro window before Jan 1, 2027? Your active access
            continues automatically until its end date with no automatic charge.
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
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5C6C]/40 bg-[#121214] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
          {CHRISTMAS_2026.title}
        </div>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Try <span className="text-[#FF5C6C]">Strawberry Pro</span> free this Christmas.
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
                {CHRISTMAS_2026.newSignupDays} Days Free
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Install Strawberry on Android and sign in with Google before Jan 1, 2027 (00:00
                UTC) to get 30 days of Strawberry Pro free. {CHRISTMAS_2026_NO_CARD_SHORT}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>15× Free HD streaming voice allowance</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Flagship Pro AI &amp; live web search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>
                    No payment method required — no automatic charge. Keep Strawberry Free or
                    subscribe via Google Play for {PRO_PLAN.priceLabel} after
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
                Install &amp; Claim 30 Days Free
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#FF5C6C]/55 bg-[#121214] p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5C6C]/15 px-3 py-1 text-xs font-semibold text-[#FF5C6C]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Founding Early Users
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                {CHRISTMAS_2026.earlyUserMonths} Months Free
              </h2>
              <p className="mt-2 text-sm text-zinc-300">{FOUNDING_USER_OFFER_COPY}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Full Strawberry Pro access for 3 months</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>All 46 natural HD voices &amp; live web search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>No card required &amp; automatic eligibility for verified early accounts</span>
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
                Update &amp; Claim 3 Months Free
              </a>
            </div>
          </div>
        </div>

        {/* How to Claim */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-[#121214] p-7">
          <h2 className="text-xl font-bold text-white">How to activate your Christmas 2026 gift</h2>
          <ol className="mt-5 space-y-3 text-sm text-zinc-300">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                1
              </span>
              <span>Install or update Strawberry 2.0 on Android from Google Play.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                2
              </span>
              <span>
                Open Settings and sign in with Google (use your original email if you are a
                founding early user).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                3
              </span>
              <span>
                Your eligible Christmas 2026 Strawberry Pro access activates directly inside the
                app with no payment method required and no automatic charge.
              </span>
            </li>
          </ol>
          <p className="mt-5 text-xs text-zinc-400">
            Want to compare Free Guest Mode, Free Account, and Pro side by side?{" "}
            <Link href="/pro" className="text-[#FF5C6C] hover:underline">
              Explore Strawberry Pro plans →
            </Link>
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Offer FAQ</h2>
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
