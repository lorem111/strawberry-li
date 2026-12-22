import Link from "next/link";
import { Check, Gift, Sparkles } from "lucide-react";
import { playStoreUrl } from "@/lib/links";
import { CHRISTMAS_2026, PLAN_COMPARISON_ROWS, PRO_PLAN } from "@/lib/plans";
import { CHRISTMAS_2026_NO_CARD_SHORT, isChristmasOfferActive } from "@/lib/promo";

interface PricingProps {
  compact?: boolean;
}

export default function Pricing({ compact = false }: PricingProps) {
  const christmasActive = isChristmasOfferActive();

  return (
    <section id="pricing" className="border-t border-white/10 bg-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {!compact && (
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
              Simple Pricing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Try Strawberry free. Make it your everyday assistant.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Start instantly without an account. Sign in with Google for 46 HD voices, or upgrade
              to Strawberry Pro for {PRO_PLAN.hdVoiceMultiplier}× more HD streaming voice, flagship
              Pro AI, and live web search.
            </p>
          </div>
        )}

        {/* Christmas 2026 Callout Banner */}
        {christmasActive && (
          <div
            className={`${compact ? "" : "mt-10"} flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#FF5C6C]/35 bg-[#121214] p-6 sm:flex-row sm:items-center sm:p-7`}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF5C6C]/15 text-[#FF5C6C]">
                <Gift className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
                  {CHRISTMAS_2026.title}
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  {CHRISTMAS_2026.newSignupHeadline} for new 2026 signups &middot;{" "}
                  <span className="text-[#FF5C6C]">
                    {CHRISTMAS_2026.earlyUserMonths} months free
                  </span>{" "}
                  for early users
                </p>
                <p className="mt-1 text-sm text-zinc-400">
                  {CHRISTMAS_2026_NO_CARD_SHORT} Try {PRO_PLAN.name} ({PRO_PLAN.priceLabel}) at no
                  cost inside the Android app.
                </p>
              </div>
            </div>
            <Link
              href="/christmas-2026"
              className="shrink-0 rounded-full border border-[#FF5C6C]/40 bg-[#FF5C6C]/10 px-5 py-2.5 text-sm font-semibold text-[#FF5C6C] transition-colors hover:bg-[#FF5C6C] hover:text-black"
            >
              See offer details →
            </Link>
          </div>
        )}

        {/* 3-Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Guest */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121214] p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Guest Mode
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-white">Free</span>
                <span className="text-sm text-zinc-400">no account required</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Install and start speaking immediately with zero sign-in wall.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Voice &amp; text AI conversations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>On-device timers, alarms, Maps &amp; media</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Bluetooth Car Mode &amp; Default Assistant</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Device voice playback with speed control</span>
                </li>
              </ul>
            </div>
            <div className="mt-8">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "pricing_guest",
                  campaign: "pricing",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/35"
              >
                Get Strawberry Free
              </a>
            </div>
          </div>

          {/* Free Account */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121214] p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Free Account
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-white">Free</span>
                <span className="text-sm text-zinc-400">with Google Sign-In</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Everything in Guest Mode plus Strawberry&apos;s natural HD voice library.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Everything in Free Guest Mode</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>46 natural HD streaming voices (Free allowance)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Adjustable 0.75×–1.50× playback speed</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                  <span>Automatic offline device voice fallback</span>
                </li>
              </ul>
            </div>
            <div className="mt-8">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "pricing_free_account",
                  campaign: "pricing",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Install &amp; Try HD Voices
              </a>
            </div>
          </div>

          {/* Strawberry Pro */}
          <div className="relative flex flex-col justify-between rounded-3xl border border-[#FF5C6C]/60 bg-[#121214] p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
                  {PRO_PLAN.name}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5C6C]/15 px-3 py-1 text-[11px] font-semibold text-[#FF5C6C]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  For daily users
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-4xl font-bold tracking-tight text-white">
                  €{PRO_PLAN.price}
                </span>
                <span className="text-sm text-zinc-400">/month</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Built for daily commuters and power users who rely on Strawberry all day.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                {PRO_PLAN.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C6C]" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 space-y-2.5">
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "pricing_pro",
                  campaign: "pro_upgrade",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#FF5C6C] px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Get Strawberry &amp; Try Pro
              </a>
              <Link
                href="/pro"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35"
              >
                Explore Pro Details
              </Link>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 overflow-x-auto rounded-3xl border border-white/10 bg-[#121214]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="border-b border-white/10 px-5 py-4 font-semibold text-white">
                  Feature
                </th>
                <th className="border-b border-white/10 px-5 py-4 font-semibold text-zinc-300">
                  Guest
                </th>
                <th className="border-b border-white/10 px-5 py-4 font-semibold text-zinc-300">
                  Free Account
                </th>
                <th className="border-b border-white/10 px-5 py-4 font-semibold text-[#FF5C6C]">
                  {PRO_PLAN.name}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {PLAN_COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-5 py-4 font-medium text-white">{row.feature}</td>
                  <td className="px-5 py-4 text-zinc-400">{row.guest}</td>
                  <td className="px-5 py-4 text-zinc-300">{row.freeAccount}</td>
                  <td className="px-5 py-4 font-medium text-white">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
