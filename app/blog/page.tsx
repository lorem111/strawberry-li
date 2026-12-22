import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Blog — Android Voice Assistant Notes & Guides",
  description:
    "Engineering notes, Android setup guides, and thoughts on building a fast, local-first voice assistant.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Strawberry Blog",
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
          Notes &amp; Guides
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Notes from building Strawberry — low-latency voice on Android, Bluetooth car audio quirks,
          local-first privacy, and practical guides for hands-free use.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "blog_index",
              campaign: "blog",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Get Strawberry on Google Play
          </a>
          <Link
            href="/pro"
            className="rounded-full border border-white/15 bg-[#121214] px-5 py-2.5 text-sm font-medium text-white hover:border-white/35"
          >
            Strawberry Pro (€4.99/mo)
          </Link>
        </div>

        <div className="mt-12 space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl border border-white/10 bg-[#121214] p-7 transition-colors hover:border-[#FF5C6C]/45"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <time className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  {post.date}
                </time>
                <h2 className="mt-2 mb-3 text-xl font-semibold text-white transition-colors group-hover:text-[#FF5C6C]">
                  {post.title}
                </h2>
                <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {post.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-[#FF5C6C]">
                  Read post →
                </span>
              </Link>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="py-12 text-center text-zinc-400">No posts yet. Check back soon!</p>
        )}
      </main>

      <CTA />
      <Footer />
    </div>
  );
}
