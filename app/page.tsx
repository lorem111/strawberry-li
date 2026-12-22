import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import VoiceShowcase from "@/components/VoiceShowcase";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { PRIVACY_DISCLOSURE } from "@/lib/plans";
import Link from "next/link";

export const revalidate = 3600;

const FAQS = [
  {
    q: "Do I need an account to try Strawberry?",
    a: "No. Strawberry includes instant Free Guest Mode so you can speak, type, and run on-device actions right away using your device's voice. Sign in with Google anytime for 46 HD streaming voices, or upgrade to Strawberry Pro (€4.99/month) for 15× HD voice usage, flagship Pro AI, and live web search.",
  },
  {
    q: "Can Strawberry replace Google Assistant on Android?",
    a: "Yes. Open Strawberry Settings → Set as Default Assistant (or Android Settings → Default apps → Digital assistant app) to launch Strawberry from your power button or home corner swipe on supported Android phones.",
  },
  {
    q: "Does Strawberry work hands-free in my car over Bluetooth?",
    a: "Yes. Car Mode is designed to reduce screen interaction over Bluetooth hands-free audio, with continuous voice loops and pure black OLED readability. Set up Car Mode while parked and use it only when road conditions and local laws permit.",
  },
  {
    q: "How does Strawberry handle my privacy and chat history?",
    a: `${PRIVACY_DISCLOSURE} You can delete your local chat history and memories inside the app at any time.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <VoiceShowcase />
        <Features />
        <Pricing />

        {/* Use-Case Guide Links (Internal SEO Hub) */}
        <section className="border-t border-white/10 bg-black px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore how people use Strawberry every day
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/replace-google-assistant"
                className="rounded-2xl border border-white/10 bg-[#121214] p-6 transition-colors hover:border-[#FF5C6C]/50"
              >
                <h3 className="text-base font-semibold text-white">Replace Google Assistant</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Bind Strawberry to your Samsung, Pixel, or Xiaomi power button in 30 seconds.
                </p>
              </Link>
              <Link
                href="/car-mode-voice-ai"
                className="rounded-2xl border border-white/10 bg-[#121214] p-6 transition-colors hover:border-[#FF5C6C]/50"
              >
                <h3 className="text-base font-semibold text-white">Hands-Free Car Mode AI</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Bluetooth voice loops, dark OLED UI, and hands-free voice navigation triggers.
                </p>
              </Link>
              <Link
                href="/voice-assistant-without-login"
                className="rounded-2xl border border-white/10 bg-[#121214] p-6 transition-colors hover:border-[#FF5C6C]/50"
              >
                <h3 className="text-base font-semibold text-white">Try Without Sign-In</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Instant Free Guest Mode with local chat history — zero account friction.
                </p>
              </Link>
              <Link
                href="/alternatives"
                className="rounded-2xl border border-white/10 bg-[#121214] p-6 transition-colors hover:border-[#FF5C6C]/50"
              >
                <h3 className="text-base font-semibold text-white">Compare Voice Assistants</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Side-by-side vs Google Assistant, Gemini Live, ChatGPT Voice &amp; Perplexity.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/10 bg-black px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              {FAQS.map((item) => (
                <div key={item.q} className="rounded-2xl border border-white/10 bg-[#121214] p-6">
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
