import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";
import { PRIVACY_DISCLOSURE, PRO_PLAN } from "@/lib/plans";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "AI Voice Assistant for Android — No Account Required",
  description:
    "Try Strawberry on Android right after installing—no email or signup wall. Talk by voice, run phone actions, and keep your chat history locally on your device.",
  path: "/voice-assistant-without-login",
});

const FAQS = [
  {
    q: "Can I really use Strawberry without making an account?",
    a: "Yes. Install the app, allow mic access, and you're straight into Guest Mode. You can talk, type, attach photos, and run everyday phone actions using your device's built-in voice—no email or sign-in needed.",
  },
  {
    q: "What changes if I sign in or upgrade to Pro?",
    a: `Signing in with Google is optional and unlocks 46 cloud voices with a free monthly playback allowance. Upgrading to ${PRO_PLAN.name} (${PRO_PLAN.priceLabel}) gives you ${PRO_PLAN.hdVoiceMultiplier}× that monthly voice allowance, a stronger AI model for harder questions, and live web search.`,
  },
  {
    q: "Where do my chats and voice requests go?",
    a: `${PRIVACY_DISCLOSURE} You can clear your local conversations and memories inside the app whenever you want.`,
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

export default function VoiceAssistantWithoutLoginPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Guest Mode
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Try an AI voice assistant on Android without signing up
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          You shouldn&apos;t have to hand over an email address or punch in a card just to see if a
          voice assistant is any good. Open Strawberry after installing and you land straight in
          Guest Mode—no login wall, no onboarding quiz. Just tap the mic and start talking.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "seo_no_login",
              campaign: "no_login",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Download on Google Play
          </a>
          <Link
            href="/pro"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Compare Free &amp; Pro
          </Link>
        </div>

        <section className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Guest Mode (no sign-in)</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>• Voice and text chats right out of the box</li>
              <li>• On-device timers, alarms, Maps &amp; media controls</li>
              <li>• Chat history and memories stay locally on your phone</li>
              <li>• Uses your phone&apos;s built-in voice with speed control</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Optional Google Sign-In</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>• Unlocks 46 cloud voices you can preview and pick from</li>
              <li>• Includes a free monthly allowance for cloud voices</li>
              <li>• Falls back to your phone&apos;s voice when offline</li>
              <li>• Sign out back to Guest Mode anytime</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#FF5C6C]/40 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">
              {PRO_PLAN.name} ({PRO_PLAN.priceLabel})
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li>• {PRO_PLAN.hdVoiceMultiplier}× the Free monthly cloud voice allowance</li>
              <li>• Stronger AI model for deeper answers</li>
              <li>• Live web search for up-to-date info</li>
              <li>• 1 month free for new signups (2026 promo)</li>
            </ul>
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Questions &amp; Answers</h2>
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-2xl border border-white/10 bg-[#121214] p-6">
              <h3 className="text-base font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm text-zinc-400">{f.a}</p>
            </div>
          ))}
        </section>

        <div className="mt-12 flex flex-wrap gap-4 text-sm text-zinc-400">
          <span>Related guides:</span>
          <Link href="/replace-google-assistant" className="text-[#FF5C6C] hover:underline">
            Replace Google Assistant →
          </Link>
          <Link href="/car-mode-voice-ai" className="text-[#FF5C6C] hover:underline">
            Car Mode for driving →
          </Link>
          <Link href="/privacy" className="text-[#FF5C6C] hover:underline">
            Privacy Policy →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
