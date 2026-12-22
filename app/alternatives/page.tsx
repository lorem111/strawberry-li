import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { ALTERNATIVES } from "@/lib/alternatives";
import { SITE_URL } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "How Strawberry Compares to Other Android Voice Assistants",
  description:
    "A straightforward look at Strawberry vs Google Assistant, Gemini Live, ChatGPT Voice, and Perplexity on Android — what each one does well and where Strawberry fits.",
  path: "/alternatives",
});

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
          Comparisons
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          How Strawberry compares to other Android voice assistants
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Every voice assistant on Android is built around different priorities. Google, OpenAI, and
          Perplexity each do things Strawberry doesn&apos;t try to do — and vice versa. Here&apos;s
          a plain look at the tradeoffs so you can pick whatever fits how you actually use your
          phone.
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
              <h2 className="mt-2 text-2xl font-bold text-white transition-colors group-hover:text-[#FF5C6C]">
                {item.h1}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.verdict}</p>
              <p className="mt-5 text-sm font-semibold text-white">Read comparison →</p>
            </Link>
          ))}
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
