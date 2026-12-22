import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Hands-Free Voice AI for Driving & Car Bluetooth",
  description:
    "Talk to Strawberry over your car's Bluetooth without tapping your screen. Routes audio through Bluetooth hands-free, listens again automatically between turns, and keeps the screen dark at night.",
  path: "/car-mode-voice-ai",
});

const FAQS = [
  {
    q: "How does Car Mode work with my car's Bluetooth?",
    a: "Once your phone is paired to your car stereo, Car Mode routes both the mic and spoken replies over Bluetooth hands-free (HFP/SCO) and starts listening again after each answer so you don't have to keep tapping the screen. Pair your phone and run a quick test while parked.",
  },
  {
    q: "What happens if my signal drops in a tunnel or rural area?",
    a: "If your connection cuts out, Strawberry can fall back to your phone's built-in voice engine, and on-device commands like timers, alarms, and play/pause still work offline. New AI answers and live web searches still need mobile data.",
  },
  {
    q: "Can I control music and start navigation by voice?",
    a: "Yep. You can say things like 'Navigate to downtown', 'Skip to next track', 'Pause music', or 'Set a timer for 15 minutes' without poking through menus.",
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
          Car Mode
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          A voice assistant that actually works over car Bluetooth
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Most AI chat apps expect you to tap a mic button, wait, read a wall of text, and tap
          again. That&apos;s pretty much useless once you&apos;re driving. Strawberry&apos;s Car
          Mode routes voice through your car&apos;s Bluetooth hands-free mic and speakers, starts
          listening again on its own after replying, and keeps the screen dark so it won&apos;t
          glare on your dash at night. Get it paired and set up while you&apos;re parked, then keep
          your eyes on the road.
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
            Get Strawberry on Google Play
          </a>
          <Link
            href="/pro"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            See Strawberry Pro
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Uses your car&apos;s mic &amp; speakers</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Routes speech input and spoken replies over Bluetooth hands-free (HFP/SCO), whether
              you&apos;re using a car head unit, a Bluetooth AUX adapter, or earbuds.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Keeps the conversation going</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Once Strawberry finishes answering, it listens again automatically—handy for asking
              follow-ups, talking through an idea, or prepping for a meeting without reaching for
              your phone.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-base font-semibold text-white">Easy on your eyes at night</h2>
            <p className="mt-2 text-sm text-zinc-400">
              A plain black screen with a simple waveform so you can tell when it&apos;s listening
              at a glance, without lighting up the cabin on night drives.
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
            Try without signing in →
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
