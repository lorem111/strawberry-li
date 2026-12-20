import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Free AI Voice Assistant for Android — No Login Required",
  description:
    "Try an AI voice assistant on Android immediately without signing up. Strawberry Free Guest Mode lets you speak, chat, and run device actions with local-only chat history.",
  alternates: { canonical: "/voice-assistant-without-login" },
};

const FAQS = [
  {
    q: "Can I really use Strawberry without creating an account?",
    a: "Yes. Open Strawberry after installing and you are immediately in Free Guest Mode. You can ask questions by voice or text, attach photos, and run device actions with zero email or login required.",
  },
  {
    q: "What do I unlock if I choose to sign in later?",
    a: "Signing in with Google is completely optional and unlocks 46 natural HD streaming voices, faster flagship responses, and easy account switching on the same device.",
  },
  {
    q: "Where is my chat history stored?",
    a: "All conversations and attached photos stay stored locally on your Android device — never uploaded to our servers.",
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
          Instant Guest Mode
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Free AI voice assistant for Android — no sign-in required
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          You shouldn&apos;t have to hand over an email address or enter a credit card just to test a
          voice assistant. Strawberry launches directly into Free Guest Mode so you can start
          talking within two seconds of installing.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl("seo_no_login")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black hover:scale-105 transition-transform"
          >
            Try Free on Google Play
          </a>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Scan QR Code
          </Link>
        </div>

        <section className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Included in Free Guest Mode</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>• Instant voice &amp; text AI conversations</li>
              <li>• On-device timers, alarms, maps &amp; media actions</li>
              <li>• Local-only chat history &amp; instant search</li>
              <li>• Device voice playback with speed control</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Optional Google Sign-In</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>• 46 natural HD streaming voices with previews</li>
              <li>• Faster, smarter flagship AI responses</li>
              <li>• Seamless fallback to device voice when offline</li>
              <li>• Sign out back to Guest Mode anytime</li>
            </ul>
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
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
            Car Mode Voice AI →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
