import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Replace Google Assistant on Android with Strawberry AI",
  description:
    "How to replace Google Assistant on Samsung, Pixel, Xiaomi, and Android 16 with Strawberry — fast hands-free AI voice replies, natural HD voices, and on-device actions.",
  alternates: { canonical: "/replace-google-assistant" },
};

const FAQS = [
  {
    q: "Does replacing Google Assistant work on Samsung Galaxy, Pixel, and Xiaomi?",
    a: "Yes. Strawberry registers as a standard Android Digital Assistant (VoiceInteractionService & ACTION_ASSIST), so you can select it in Android Settings → Apps → Default apps → Digital assistant app on Samsung One UI, Pixel, Xiaomi HyperOS/LineageOS, and OnePlus.",
  },
  {
    q: "Can Strawberry still set timers, alarms, and start Google Maps navigation?",
    a: "Yes. Strawberry runs on-device Android voice actions for timers, alarms, turn-by-turn navigation, media controls (play/pause/next/previous), and opening installed apps.",
  },
  {
    q: "Can I launch Strawberry without changing my default assistant?",
    a: "Yes. You can drop the 1-tap Strawberry Home Screen widget on your launcher or add the Strawberry Quick Settings tile to your Android notification shade.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Android Default Assistant Guide
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Replace Google Assistant on Android in 30 seconds
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Tired of slow, bloated stock voice assistants that stumble on simple follow-up questions?
          Strawberry is built natively for Android so your power button or home swipe opens a fast,
          focused AI voice assistant that listens immediately and executes real device actions.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl("seo_replace_assistant")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black hover:scale-105 transition-transform"
          >
            Install Strawberry on Google Play
          </a>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Desktop QR Code
          </Link>
        </div>

        <section className="mt-16 rounded-3xl border border-white/10 bg-[#121214] p-8">
          <h2 className="text-2xl font-bold text-white">How to set Strawberry as your default assistant</h2>
          <ol className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300">
            <li>
              <strong className="text-white">1. Install Strawberry:</strong> Download Strawberry from
              Google Play and grant microphone permission.
            </li>
            <li>
              <strong className="text-white">2. Open Settings inside Strawberry:</strong> Tap the gear
              icon in the top-right pill bar and select <em>Set as Default Assistant</em>.
            </li>
            <li>
              <strong className="text-white">3. Choose Strawberry:</strong> Tap{" "}
              <em>Default digital assistant app</em> and pick <strong>Strawberry</strong>.
            </li>
            <li>
              <strong className="text-white">4. Trigger from anywhere:</strong> Long-press your power
              button or swipe up from the bottom corner — Strawberry opens straight into live listening.
            </li>
          </ol>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h3 className="text-lg font-semibold text-white">Real conversation + real actions</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Ask follow-up questions naturally, brainstorm ideas, or say &ldquo;Set a 10 minute timer
              for pasta&rdquo; and &ldquo;Navigate to the nearest coffee shop.&rdquo;
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h3 className="text-lg font-semibold text-white">Pure OLED speed, zero clutter</h3>
            <p className="mt-2 text-sm text-zinc-400">
              True #000000 black background, instant voice waveform, and zero bloated news feeds
              slowing down your launch.
            </p>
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
          <Link href="/car-mode-voice-ai" className="text-[#FF5C6C] hover:underline">
            Bluetooth Car Mode AI →
          </Link>
          <Link href="/voice-assistant-without-login" className="text-[#FF5C6C] hover:underline">
            Free Guest Mode (No Login) →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
