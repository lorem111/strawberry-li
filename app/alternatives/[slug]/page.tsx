import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { ALTERNATIVES, ALTERNATIVE_BY_SLUG } from "@/lib/alternatives";
import { SITE_URL, playStoreUrl } from "@/lib/links";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALTERNATIVES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const spec = ALTERNATIVE_BY_SLUG.get(slug);
  if (!spec) return { title: "Comparison Not Found" };

  return {
    title: spec.title,
    description: spec.description,
    alternates: { canonical: `/alternatives/${spec.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/alternatives/${spec.slug}`,
      title: spec.title,
      description: spec.description,
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: spec.title }],
    },
  };
}

export default async function AlternativeComparisonPage({ params }: PageProps) {
  const { slug } = await params;
  const spec = ALTERNATIVE_BY_SLUG.get(slug);
  if (!spec) notFound();

  const others = ALTERNATIVES.filter((a) => a.slug !== spec.slug);
  const canonical = `${SITE_URL}/alternatives/${spec.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: spec.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Comparisons", item: `${SITE_URL}/alternatives` },
          { "@type": "ListItem", position: 3, name: spec.h1, item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-white">Strawberry</Link>
          <span>/</span>
          <Link href="/alternatives" className="hover:text-white">Comparisons</Link>
          <span>/</span>
          <span className="text-[#FF5C6C]">vs {spec.competitor}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          2026 Android Voice AI Comparison
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {spec.h1}
        </h1>

        {/* Quick Verdict Box */}
        <section className="mt-8 rounded-3xl border border-[#FF5C6C]/30 bg-[#121214] p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            Short Verdict
          </p>
          <p className="mt-2 text-base leading-relaxed text-zinc-200">{spec.verdict}</p>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl(spec.utmMedium)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black hover:scale-105 transition-transform"
          >
            Try Strawberry Free on Google Play
          </a>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white"
          >
            Desktop QR Code
          </Link>
        </div>

        {/* Feature Comparison Table */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white mb-5">Feature-by-Feature Breakdown</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121214]">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-4 border-b border-white/10">Capability</th>
                  <th className="px-5 py-4 border-b border-white/10 text-[#FF5C6C]">Strawberry 2.0</th>
                  <th className="px-5 py-4 border-b border-white/10">{spec.competitor}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {spec.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-5 py-4 font-medium text-white">{row.feature}</td>
                    <td className="px-5 py-4 text-zinc-200">{row.strawberry}</td>
                    <td className="px-5 py-4 text-zinc-400">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Decision Split */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#FF5C6C]/30 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Choose Strawberry when…</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              {spec.chooseStrawberry.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-6">
            <h2 className="text-lg font-semibold text-white">Choose {spec.competitor} when…</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400">
              {spec.chooseCompetitor.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
          {spec.faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-white/10 bg-[#121214] p-6">
              <h3 className="text-base font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </div>
          ))}
        </section>

        {/* Cross-links */}
        <div className="mt-12 flex flex-wrap gap-4 text-sm text-zinc-400 border-t border-white/10 pt-8">
          <span>More comparisons:</span>
          {others.map((o) => (
            <Link key={o.slug} href={`/alternatives/${o.slug}`} className="text-[#FF5C6C] hover:underline">
              vs {o.competitor} →
            </Link>
          ))}
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
