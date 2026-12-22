import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Hands-Free AI Voice Assistant for Driving & Car Mode",
  description:
    "Talk to AI hands-free over your car's Bluetooth on Android. Strawberry Car Mode pairs Bluetooth HFP audio routing, continuous voice loops, pure black OLED UI, and navigation actions.",
  path: "/car-mode-voice-ai",
});

const FAQS = [
  {
    q: "How does Strawberry Car Mode work with car Bluetooth?",
    a: "Car Mode routes speech input and spoken replies through your car's Bluetooth hands-free profile (HFP/SCO) and automatically resumes listening after each reply to reduce screen interaction. Set up and test Car Mode while parked.",
  },
  {
    q: "What happens if my cell signal drops in a tunnel or rural area?",
    a: "Offline voice fallback can speak available text using your device's built-in voice engine, and on-device actions like timers, alarms, and media controls run locally. New AI answers and live web searches still require mobile connectivity.",
  },
  {
    q: "Can I control music and start navigation by voice?",
    a: "Yes. Say things like 'Navigate to downtown', 'Skip to next track', 'Pause music', or 'Set a timer for 15 minutes' without tapping through menus.",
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

export default function CarModeVoiceAiPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Bluetooth Commute AI
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Hands-free AI voice assistant built for your car&apos;s Bluetooth
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Most AI chat apps are designed for thumbs and eyes. Strawberry Car Mode is designed to
          reduce screen interaction: Bluetooth HFP voice routing, continuous back-and-forth voice
          turns, pure black OLED night readability, and natural streaming voices. Set up Car Mode
          while parked and use it only when road conditions and local laws permit.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "seo_car_mode",
              campaign: "car_mode",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Get Strawberry for Android
          </a>
          <Link
            href="/pro"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            15× HD Voice with Pro
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Bluetooth HFP Routing</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Clean hands-free mic capture and spoken playback over your car stereo or earbuds.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Continuous Voice Loop</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Strawberry listens again automatically after finishing its reply — brainstorm, learn,
              or prep for a meeting hands-free.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Low-Glare OLED Canvas</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Pure #000000 OLED canvas with high-contrast coral waveform indicators designed to
              reduce glare on nighttime dashboards.
            </p>
          </div>
        </div>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Car Mode FAQ</h2>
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
          <Link href="/voice-assistant-without-login" className="text-[#FF5C6C] hover:underline">
            Try Without Login →
          </Link>
          <Link href="/pro" className="text-[#FF5C6C] hover:underline">
            Strawberry Pro →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
