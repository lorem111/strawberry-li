import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { MarkdownContent } from "@/lib/markdown";
import { createSeo } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return createSeo({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image ?? "/opengraph-image",
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const articleImage = new URL(post.image ?? "/opengraph-image", SITE_URL).toString();
  const modifiedDate = post.updated ?? post.date;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: modifiedDate,
        image: [articleImage],
        url: canonical,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
        author: {
          "@type": "Organization",
          name: "Strawberry",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Strawberry",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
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

      <article className="mx-auto max-w-3xl px-6 py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-zinc-400">
          <Link href="/" className="hover:text-white">
            Strawberry
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>
          <span>/</span>
          <span className="truncate text-[#FF5C6C]">{post.title}</span>
        </nav>

        <header className="mb-10 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#FF5C6C]">
            <time dateTime={post.date}>Published {post.date}</time>
            {post.updated && post.updated !== post.date && (
              <time dateTime={post.updated} className="text-zinc-400">
                &middot; Updated {post.updated}
              </time>
            )}
          </div>
          <h1 className="mt-3 mb-4 text-3xl leading-tight font-bold text-white sm:text-4xl">
            {post.title}
          </h1>
          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">{post.description}</p>
        </header>

        <MarkdownContent content={post.content} />

        <section className="mt-14 rounded-3xl border border-white/10 bg-[#121214] p-7">
          <h2 className="text-xl font-bold text-white">Give Strawberry a try</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            You can install Strawberry on Android and start talking without creating an account. If
            you use it every day and want higher streaming voice limits, stronger models, and live
            web search,{" "}
            <Link href="/pro" className="text-[#FF5C6C] hover:underline">
              Strawberry Pro is €4.99/mo
            </Link>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={playStoreUrl({
                source: "strawberry_li",
                medium: `blog_${post.slug}`,
                campaign: "blog",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Get Strawberry on Google Play
            </a>
            <Link
              href="/christmas-2026"
              className="rounded-full border border-[#FF5C6C]/40 bg-[#FF5C6C]/10 px-5 py-3 text-sm font-semibold text-[#FF5C6C] hover:bg-[#FF5C6C] hover:text-black"
            >
              Christmas 2026 Offer
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-xs text-zinc-400">
            <Link href="/replace-google-assistant" className="text-[#FF5C6C] hover:underline">
              Replace Google Assistant →
            </Link>
            <Link href="/car-mode-voice-ai" className="text-[#FF5C6C] hover:underline">
              Car Mode on Android →
            </Link>
            <Link href="/alternatives" className="text-[#FF5C6C] hover:underline">
              Compare with Gemini &amp; ChatGPT →
            </Link>
          </div>
        </section>
      </article>

      <Footer />
    </div>
  );
}
