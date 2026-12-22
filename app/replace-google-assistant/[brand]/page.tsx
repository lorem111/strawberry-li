import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BatteryCharging,
  Bluetooth,
  ChevronRight,
  Lock,
  Smartphone,
  Sliders,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import {
  OEM_GUIDES,
  OEM_GUIDE_BY_SLUG,
  type OemGotcha,
} from "@/lib/oem-guides";
import { SITE_URL, playStoreUrl } from "@/lib/links";

interface PageProps {
  params: Promise<{ brand: string }>;
}

export function generateStaticParams() {
  return OEM_GUIDES.map((guide) => ({ brand: guide.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { brand } = await params;
  const guide = OEM_GUIDE_BY_SLUG.get(brand);
  if (!guide) {
    return { title: "Device Setup Guide Not Found" };
  }

  const canonicalPath = `/replace-google-assistant/${guide.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: "Strawberry",
      title: guide.title,
      description: guide.description,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

function GotchaIcon({ category }: { category: OemGotcha["category"] }) {
  switch (category) {
    case "Battery":
      return <BatteryCharging className="h-4 w-4 text-[#FF5C6C]" />;
    case "Bluetooth Car Mode":
      return <Bluetooth className="h-4 w-4 text-[#FF5C6C]" />;
    case "Lockscreen":
      return <Lock className="h-4 w-4 text-[#FF5C6C]" />;
    default:
      return <Sliders className="h-4 w-4 text-[#FF5C6C]" />;
  }
}

export default async function OemBrandGuidePage({ params }: PageProps) {
  const { brand } = await params;
  const guide = OEM_GUIDE_BY_SLUG.get(brand);
  if (!guide) notFound();

  const otherBrands = OEM_GUIDES.filter((g) => g.slug !== guide.slug);
  const canonicalUrl = `${SITE_URL}/replace-google-assistant/${guide.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: guide.h1,
        description: guide.description,
        totalTime: "PT1M",
        tool: [
          { "@type": "HowToTool", name: `${guide.brandName} Android phone` },
          { "@type": "HowToTool", name: "Strawberry AI Voice Assistant app" },
        ],
        step: guide.steps.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.title,
          text: s.menuPath ? `${s.detail} Menu path: ${s.menuPath}.` : s.detail,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Replace Google Assistant",
            item: `${SITE_URL}/replace-google-assistant`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.brandName,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500"
        >
          <Link href="/" className="hover:text-white">
            Strawberry
          </Link>
          <span>/</span>
          <Link href="/replace-google-assistant" className="hover:text-white">
            Replace Google Assistant
          </Link>
          <span>/</span>
          <span className="text-[#FF5C6C]">{guide.brandName}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121214] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
          <Smartphone className="h-3.5 w-3.5 text-[#FF5C6C]" />
          <span>{guide.osLabel}</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400">{guide.devices}</span>
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {guide.h1}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {guide.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStoreUrl(`oem_${guide.slug}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Install Strawberry for {guide.shortName}
          </a>
          <Link
            href="/voices"
            className="rounded-full border border-white/15 bg-[#161618] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF5C6C]/50"
          >
            Preview Studio Voices →
          </Link>
        </div>

        {/* Exact Quick Menu Path */}
        <section className="mt-10 rounded-2xl border border-[#FF5C6C]/35 bg-[#121214] p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            Fastest {guide.shortName} Settings Path
          </p>
          <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
            {guide.quickMenuPath}
          </p>
        </section>

        {/* Step-by-Step HowTo */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-[#121214] p-7 sm:p-8">
          <h2 className="text-2xl font-bold text-white">
            Step-by-step setup on {guide.brandName}
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Takes under 30 seconds — and you can switch back anytime.
          </p>
          <ol className="mt-6 space-y-6">
            {guide.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {step.detail}
                  </p>
                  {step.menuPath && (
                    <p className="mt-2.5 inline-block rounded-lg border border-white/10 bg-black px-3 py-1.5 font-mono text-xs text-zinc-200">
                      {step.menuPath}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Brand-Specific Troubleshooting Gotchas */}
        <section className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            {guide.osLabel} Optimization Checklist
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            {guide.shortName}-specific tips &amp; troubleshooting
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.gotchas.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-white/10 bg-[#121214] p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5C6C]">
                  <GotchaIcon category={g.category} />
                  <span>{g.category}</span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-white">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {g.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Brand FAQs */}
        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            {guide.brandName} FAQ
          </h2>
          {guide.faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-white/10 bg-[#121214] p-6"
            >
              <h3 className="text-base font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {f.a}
              </p>
            </div>
          ))}
        </section>

        {/* Other 5 Android Brands Directory */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <h2 className="text-xl font-bold text-white">
            Setup guides for other Android brands
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherBrands.map((other) => (
              <Link
                key={other.slug}
                href={`/replace-google-assistant/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#121214] px-4 py-3.5 transition-colors hover:border-[#FF5C6C]/50"
              >
                <div>
                  <p className="text-sm font-semibold text-white">
                    {other.brandName}
                  </p>
                  <p className="text-xs text-zinc-400">{other.osLabel}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5C6C]" />
              </Link>
            ))}
          </div>
        </section>

        {/* Related Strawberry Features */}
        <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-8 text-sm text-zinc-400">
          <span>Explore Strawberry:</span>
          <Link href="/voices" className="text-[#FF5C6C] hover:underline">
            Find Your AI Voice (46 HD Voices) →
          </Link>
          <Link
            href="/car-mode-voice-ai"
            className="text-[#FF5C6C] hover:underline"
          >
            Bluetooth Car Mode AI →
          </Link>
          <Link href="/pro" className="text-[#FF5C6C] hover:underline">
            Strawberry Pro (1 Month Free in 2026) →
          </Link>
        </div>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
