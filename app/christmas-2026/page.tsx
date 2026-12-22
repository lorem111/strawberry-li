import Link from "next/link";
import { Check, Gift, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";
import { CHRISTMAS_2026, PRO_PLAN } from "@/lib/plans";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Christmas 2026 Offer — Free Strawberry Pro on Android",
  description:
    "Celebrate Christmas 2026 with Strawberry Pro free: eligible new 2026 signups get 1 month free, and founding early users receive 3 months of Strawberry Pro free.",
  path: "/christmas-2026",
});

const OFFER_FAQS = [
  {
    q: "Who gets 1 month of Strawberry Pro free?",
    a: "Eligible new users who install Strawberry and sign in with Google during the Christmas 2026 promotion receive their first month of Strawberry Pro (€4.99/month value) free.",
  },
  {
    q: "Who gets 3 months of Strawberry Pro free?",
    a: "Founding early users who joined Strawberry prior to the 2.0 launch receive 3 months of Strawberry Pro free as a thank-you for testing and supporting Strawberry early. Just update to Strawberry 2.0 and sign in with the same Google account.",
  },
  {
    q: "What do I unlock with Strawberry Pro?",
    a: "You get 15× the Free plan's HD streaming voice allowance across 46 natural voices, flagship Pro AI, and live web search for real-time answers.",
  },
  {
    q: "Do I have to keep paying after the free promotional period?",
    a: "No. If you subscribe through Google Play, you can manage or cancel anytime before renewal. Even without Pro, Strawberry remains free to use with Guest Mode and Free Account access.",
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
          {CHRISTMAS_2026.summary} Experience {PRO_PLAN.hdVoiceMultiplier}× HD streaming voice,
          flagship Pro AI, and live web search right from your Android power button or car
          Bluetooth.
        </p>

        {/* Two Offer Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121214] p-7">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                New 2026 Signups
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white">
                {CHRISTMAS_2026.newSignupMonths} Month Free
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Install Strawberry on Android and sign in with Google to activate your first month
                of Strawberry Pro (€4.99 value) free.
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
                  <span>Then {PRO_PLAN.priceLabel}, cancel anytime</span>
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
                Install &amp; Claim 1 Month Free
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
              <p className="mt-2 text-sm text-zinc-300">
                Joined Strawberry early before v2.0? Update on Google Play and sign in with your
                existing Google account to enjoy 3 months of Strawberry Pro on us.
              </p>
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
                  <span>Automatic eligibility for verified early accounts</span>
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
                Your eligible Christmas 2026 Strawberry Pro offer appears directly inside the app —
                unlocking 15× HD streaming voice, flagship Pro AI, and live web search.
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
