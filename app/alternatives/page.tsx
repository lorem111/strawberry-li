import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { ALTERNATIVES } from "@/lib/alternatives";
import { SITE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Strawberry Alternatives & Comparisons (Android Voice AI)",
  description:
    "Side-by-side comparisons of Strawberry 2.0 vs Google Assistant, Gemini Live, ChatGPT Voice, and Perplexity Assistant on Android — hands-free Car Mode, privacy, and default assistant support.",
  alternates: { canonical: "/alternatives" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Strawberry Voice Assistant Comparisons",
      url: `${SITE_URL}/alternatives`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: ALTERNATIVES.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.h1,
          description: item.verdict,
          url: `${SITE_URL}/alternatives/${item.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Comparisons", item: `${SITE_URL}/alternatives` },
      ],
    },
  ],
};

export default function AlternativesIndexPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Honest Android Voice AI Comparisons
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          How Strawberry compares to other Android voice assistants
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Every assistant makes different tradeoffs between cloud ecosystem lock-in, hands-free driving,
          local privacy, and OS-level device actions. Here is where Strawberry wins — and when you
          should stick with the alternative.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ALTERNATIVES.map((item) => (
            <Link
              key={item.slug}
              href={`/alternatives/${item.slug}`}
              className="group rounded-3xl border border-white/10 bg-[#121214] p-7 transition-colors hover:border-[#FF5C6C]/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5C6C]">
                vs {item.competitor}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white group-hover:text-[#FF5C6C] transition-colors">
                {item.h1}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.verdict}</p>
              <p className="mt-5 text-sm font-semibold text-white">Read full comparison →</p>
            </Link>
          ))}
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
